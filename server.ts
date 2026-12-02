import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { INITIAL_SEED_DATA, DEFAULT_TENANT_ID } from './src/data/seedData.ts';
import type { AppStoreData, Lead, AuditLog, AnalyticsEvent } from './src/types/domain.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, '.data');
const STORE_PATH = path.resolve(DATA_DIR, 'upseven-store.json');
const UPLOADS_DIR = path.resolve(ROOT_DIR, 'public', 'uploads');

// Salted scrypt verification for initial admin credential (no plaintext secret in source)
const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@x.com').trim().toLowerCase();
const DEFAULT_ADMIN_SALT = 'up7_rj_admin_salt_2026';
const DEFAULT_ADMIN_HASH_HEX =
  'd04b6cff734659c52079e678a62d2ebaf7e11e31ce74044105a7f4df54cb60c1abec4eb946a7f9f5bb66b78463ade4d60b2a70f8cc8d85668551f62d06779ae2';
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const ALLOWED_COLLECTIONS = new Set([
  'properties',
  'developments',
  'regions',
  'articles',
  'marketReports',
  'videos',
  'instagramPosts',
  'leads',
  'testimonials',
  'faqs',
  'profiles',
  'landingPages',
]);

// --- Store Persistence Helpers ---
function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function loadStore(): AppStoreData {
  ensureDirs();
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_SEED_DATA, null, 2), 'utf8');
    return structuredClone(INITIAL_SEED_DATA);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AppStoreData>;
    return {
      ...structuredClone(INITIAL_SEED_DATA),
      ...parsed,
      settings: {
        ...INITIAL_SEED_DATA.settings,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return structuredClone(INITIAL_SEED_DATA);
  }
}

function saveStore(data: AppStoreData) {
  ensureDirs();
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function appendAuditLog(store: AppStoreData, actor: string, action: string, resource: string) {
  const entry: AuditLog = {
    id: `audit-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    tenantId: DEFAULT_TENANT_ID,
    actor: actor.slice(0, 180),
    action: action.slice(0, 120),
    resource: resource.slice(0, 160),
    createdAt: new Date().toISOString(),
  };
  store.auditLogs = [entry, ...store.auditLogs].slice(0, 200);
}

// --- Auth & Token Helpers ---
function verifyAdminPassword(password: string): boolean {
  if (typeof password !== 'string' || password.length === 0 || password.length > 128) {
    return false;
  }
  const envPass = process.env.ADMIN_PASSWORD;
  if (envPass && envPass.length > 0) {
    const a = Buffer.from(password, 'utf8');
    const b = Buffer.from(envPass, 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const derived = crypto.scryptSync(password, DEFAULT_ADMIN_SALT, 64);
  const expected = Buffer.from(DEFAULT_ADMIN_HASH_HEX, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

function signSessionToken(email: string): string {
  const payload = {
    email,
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 12,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): { email: string; role: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
    const sigBuf = Buffer.from(sig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      email?: string;
      role?: string;
      exp?: number;
    };
    if (!payload.email || payload.role !== 'admin' || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return { email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}

// --- Simple In-Memory Rate Limiter for Public Lead Forms ---
const leadRateMap = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string, maxRequests = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const cur = leadRateMap.get(ip);
  if (!cur || now > cur.resetAt) {
    leadRateMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (cur.count >= maxRequests) return false;
  cur.count += 1;
  return true;
}

// --- Safe URL & String Helpers ---
function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 128);
}

function getGenAIClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '15mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Admin authentication middleware
  const requireAdmin: express.RequestHandler = (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const verified = token ? verifySessionToken(token) : null;
    if (!verified) {
      res.status(401).json({ error: 'Sessão administrativa ausente ou expirada.' });
      return;
    }
    (req as express.Request & { adminUser?: { email: string } }).adminUser = { email: verified.email };
    next();
  };

  // --- Auth Endpoints ---
  app.post('/api/auth/admin-login', (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!email || !password) {
      res.status(400).json({ error: 'Informe e-mail e senha.' });
      return;
    }

    if (email !== DEFAULT_ADMIN_EMAIL || !verifyAdminPassword(password)) {
      res.status(401).json({ error: 'Credenciais inválidas.' });
      return;
    }

    const token = signSessionToken(email);
    const store = loadStore();
    appendAuditLog(store, email, 'ADMIN_LOGIN', 'Painel Administrativo');
    saveStore(store);

    res.json({
      token,
      user: {
        email,
        displayName: 'Administrador UP Seven',
        role: 'admin',
      },
    });
  });

  app.get('/api/auth/session', requireAdmin, (req, res) => {
    const adminUser = (req as express.Request & { adminUser?: { email: string } }).adminUser;
    res.json({
      authenticated: true,
      user: {
        email: adminUser?.email || DEFAULT_ADMIN_EMAIL,
        displayName: 'Administrador UP Seven',
        role: 'admin',
      },
    });
  });

  // --- Public Bootstrap (Never returns PII like leads or auditLogs) ---
  app.get('/api/public/bootstrap', (_req, res) => {
    const store = loadStore();
    res.json({
      settings: store.settings,
      properties: store.properties.filter((p) => p.status === 'published'),
      developments: store.developments.filter((d) => d.published),
      regions: store.regions.filter((r) => r.published),
      articles: store.articles.filter((a) => a.published),
      marketReports: store.marketReports.filter((m) => m.published),
      videos: store.videos.filter((v) => v.published),
      instagramPosts: store.instagramPosts.filter((i) => i.published && i.approved),
      testimonials: store.testimonials.filter((t) => t.published),
      faqs: store.faqs.filter((f) => f.published).sort((a, b) => a.order - b.order),
      profiles: store.profiles.filter((p) => p.published),
      landingPages: store.landingPages.filter((l) => l.published),
    });
  });

  // --- Public Lead Submission (LGPD Enforced + Rate Limited) ---
  app.post('/api/public/leads', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Muitas solicitações. Aguarde um minuto e tente novamente.' });
      return;
    }

    const body = req.body || {};
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 140) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 180) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
    const interest = typeof body.interest === 'string' ? body.interest.trim().slice(0, 120) : 'Atendimento';
    const propertyTitle = typeof body.propertyTitle === 'string' ? body.propertyTitle.trim().slice(0, 200) : '';
    const region = typeof body.region === 'string' ? body.region.trim().slice(0, 120) : '';
    const source = typeof body.source === 'string' ? body.source.trim().slice(0, 80) : 'site';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 1000) : '';
    const lgpdConsent = body.lgpdConsent === true;

    if (name.length < 2 || !email.includes('@') || !lgpdConsent) {
      res.status(400).json({ error: 'Preencha nome, e-mail válido e confirme o consentimento LGPD.' });
      return;
    }

    const store = loadStore();
    const lead: Lead = {
      id: `lead-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      tenantId: DEFAULT_TENANT_ID,
      name,
      phone,
      email,
      interest,
      propertyTitle,
      region,
      source,
      status: 'Novo',
      notes,
      lgpdConsent: true,
      createdAt: new Date().toISOString(),
    };
    store.leads = [lead, ...store.leads];
    saveStore(store);
    res.status(201).json({ ok: true, id: lead.id });
  });

  // --- Public Analytics Tracking ---
  app.post('/api/public/analytics', (req, res) => {
    const eventType = req.body?.eventType;
    const targetId = typeof req.body?.targetId === 'string' ? req.body.targetId.trim().slice(0, 160) : 'home';
    if (!['page_view', 'property_view', 'whatsapp_click'].includes(eventType)) {
      res.status(400).json({ error: 'Evento inválido.' });
      return;
    }
    const store = loadStore();
    const evt: AnalyticsEvent = {
      id: `evt-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      tenantId: DEFAULT_TENANT_ID,
      eventType,
      targetId,
      createdAt: new Date().toISOString(),
    };
    store.analytics = [evt, ...store.analytics].slice(0, 1000);
    saveStore(store);
    res.status(201).json({ ok: true });
  });

  // --- Protected Admin Store & CRUD ---
  app.get('/api/admin/store', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json(store);
  });

  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const adminUser = (req as express.Request & { adminUser?: { email: string } }).adminUser;
    const store = loadStore();
    const incoming = req.body || {};
    store.settings = {
      ...store.settings,
      brandName: typeof incoming.brandName === 'string' ? incoming.brandName.slice(0, 120) : store.settings.brandName,
      tagline: typeof incoming.tagline === 'string' ? incoming.tagline.slice(0, 200) : store.settings.tagline,
      subTagline: typeof incoming.subTagline === 'string' ? incoming.subTagline.slice(0, 200) : store.settings.subTagline,
      instagramHandle: typeof incoming.instagramHandle === 'string' ? incoming.instagramHandle.slice(0, 100) : store.settings.instagramHandle,
      instagramUrl: typeof incoming.instagramUrl === 'string' ? incoming.instagramUrl.slice(0, 300) : store.settings.instagramUrl,
      whatsappNumber: typeof incoming.whatsappNumber === 'string' ? incoming.whatsappNumber.slice(0, 30) : store.settings.whatsappNumber,
      email: typeof incoming.email === 'string' ? incoming.email.slice(0, 180) : store.settings.email,
      creci: typeof incoming.creci === 'string' ? incoming.creci.slice(0, 60) : store.settings.creci,
      address: typeof incoming.address === 'string' ? incoming.address.slice(0, 240) : store.settings.address,
      primaryColor: typeof incoming.primaryColor === 'string' ? incoming.primaryColor.slice(0, 20) : store.settings.primaryColor,
      accentColor: typeof incoming.accentColor === 'string' ? incoming.accentColor.slice(0, 20) : store.settings.accentColor,
      heroTitle: typeof incoming.heroTitle === 'string' ? incoming.heroTitle.slice(0, 200) : store.settings.heroTitle,
      heroSubtitle: typeof incoming.heroSubtitle === 'string' ? incoming.heroSubtitle.slice(0, 400) : store.settings.heroSubtitle,
      verifiedClientsCount: typeof incoming.verifiedClientsCount === 'number' ? incoming.verifiedClientsCount : store.settings.verifiedClientsCount,
      verifiedDealsCount: typeof incoming.verifiedDealsCount === 'number' ? incoming.verifiedDealsCount : store.settings.verifiedDealsCount,
      updatedAt: new Date().toISOString(),
    };
    appendAuditLog(store, adminUser?.email || 'admin', 'UPDATE_SETTINGS', 'Configurações & Aparência');
    saveStore(store);
    res.json(store.settings);
  });

  app.post('/api/admin/collection/:name', requireAdmin, (req, res) => {
    const colName = req.params.name;
    if (!ALLOWED_COLLECTIONS.has(colName)) {
      res.status(400).json({ error: 'Coleção não permitida.' });
      return;
    }
    const adminUser = (req as express.Request & { adminUser?: { email: string } }).adminUser;
    const store = loadStore();
    const item = { ...(req.body || {}) };
    const id = sanitizeId(typeof item.id === 'string' && item.id ? item.id : `${colName.slice(0, 4)}-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`);
    item.id = id;
    item.tenantId = DEFAULT_TENANT_ID;
    item.updatedAt = new Date().toISOString();
    if (!item.createdAt) item.createdAt = new Date().toISOString();

    const list = store[colName as keyof AppStoreData] as unknown as Array<{ id: string }>;
    const idx = list.findIndex((x) => x.id === id);
    if (idx >= 0) {
      list[idx] = item;
      appendAuditLog(store, adminUser?.email || 'admin', `UPDATE_${colName.toUpperCase()}`, id);
    } else {
      list.unshift(item);
      appendAuditLog(store, adminUser?.email || 'admin', `CREATE_${colName.toUpperCase()}`, id);
    }
    saveStore(store);
    res.json(item);
  });

  app.delete('/api/admin/collection/:name/:id', requireAdmin, (req, res) => {
    const colName = req.params.name;
    const id = sanitizeId(req.params.id);
    if (!ALLOWED_COLLECTIONS.has(colName) || !id) {
      res.status(400).json({ error: 'Parâmetros inválidos.' });
      return;
    }
    const adminUser = (req as express.Request & { adminUser?: { email: string } }).adminUser;
    const store = loadStore();
    const list = store[colName as keyof AppStoreData] as unknown as Array<{ id: string }>;
    (store as unknown as Record<string, unknown>)[colName] = list.filter((x) => x.id !== id);
    appendAuditLog(store, adminUser?.email || 'admin', `DELETE_${colName.toUpperCase()}`, id);
    saveStore(store);
    res.json({ ok: true, id });
  });

  // --- Media Upload (Vercel Blob when configured, safe local /uploads fallback) ---
  app.post('/api/admin/upload', requireAdmin, async (req, res) => {
    const adminUser = (req as express.Request & { adminUser?: { email: string } }).adminUser;
    const { filename, mimeType, base64Data } = req.body || {};
    const allowedMimes: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'video/mp4': '.mp4',
    };
    const ext = allowedMimes[mimeType];
    if (!ext || typeof base64Data !== 'string') {
      res.status(400).json({ error: 'Formato inválido. Utilize JPEG, PNG, WEBP ou MP4.' });
      return;
    }

    const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
    const buffer = Buffer.from(cleanBase64, 'base64');
    if (buffer.length > 10 * 1024 * 1024) {
      res.status(413).json({ error: 'Arquivo excede o limite de 10MB.' });
      return;
    }

    const safeName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;

    // Real Vercel Blob support when BLOB_READ_WRITE_TOKEN is configured in production
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        const blobRes = await fetch(`https://blob.vercel-storage.com/${encodeURIComponent(safeName)}`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
            'x-content-type': mimeType,
          },
          body: buffer,
        });
        if (blobRes.ok) {
          const blobJson = (await blobRes.json()) as { url?: string };
          if (blobJson.url) {
            const store = loadStore();
            appendAuditLog(store, adminUser?.email || 'admin', 'UPLOAD_VERCEL_BLOB', safeName);
            saveStore(store);
            res.json({ url: blobJson.url, provider: 'vercel-blob', originalName: filename || safeName });
            return;
          }
        }
      } catch {
        // Fall through to local validated storage if Vercel Blob endpoint unreachable
      }
    }

    ensureDirs();
    const targetPath = path.resolve(UPLOADS_DIR, safeName);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Caminho de arquivo inválido.' });
      return;
    }
    fs.writeFileSync(targetPath, buffer);
    const store = loadStore();
    appendAuditLog(store, adminUser?.email || 'admin', 'UPLOAD_LOCAL_MEDIA', safeName);
    saveStore(store);
    res.json({ url: `/uploads/${safeName}`, provider: 'local-storage', originalName: filename || safeName });
  });

  // --- UP Seven Social Intelligence: Official Instagram Graph API Sync ---
  app.post('/api/admin/instagram/sync', requireAdmin, async (req, res) => {
    const adminUser = (req as express.Request & { adminUser?: { email: string } }).adminUser;
    const accessToken =
      typeof req.body?.accessToken === 'string' && req.body.accessToken.trim()
        ? req.body.accessToken.trim()
        : process.env.INSTAGRAM_ACCESS_TOKEN;

    if (!accessToken) {
      res.status(400).json({
        connected: false,
        error:
          'Token oficial da Instagram Graph API não configurado. Informe um token válido da conta profissional Meta ou utilize a importação manual estruturada.',
      });
      return;
    }

    try {
      const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
      const graphUrl = `https://graph.instagram.com/me/media?fields=${fields}&limit=25&access_token=${encodeURIComponent(accessToken)}`;
      const apiRes = await fetch(graphUrl);
      const json = (await apiRes.json()) as {
        data?: Array<{
          id: string;
          caption?: string;
          media_type?: string;
          media_url?: string;
          thumbnail_url?: string;
          permalink?: string;
          timestamp?: string;
        }>;
        error?: { message?: string };
      };

      if (!apiRes.ok || !json.data) {
        res.status(apiRes.status || 400).json({
          connected: false,
          error: json.error?.message || 'Não foi possível consultar a Instagram Graph API.',
        });
        return;
      }

      const store = loadStore();
      const existingPermalinks = new Set(store.instagramPosts.map((p) => p.permalink));
      let importedCount = 0;

      for (const item of json.data) {
        if (!item.permalink || existingPermalinks.has(item.permalink)) continue;
        const caption = item.caption || '';
        const lower = caption.toLowerCase();
        let category = 'INSTITUCIONAL';
        if (lower.includes('venda') || lower.includes('r$')) category = 'IMÓVEIS À VENDA';
        else if (lower.includes('locação') || lower.includes('aluguel')) category = 'IMÓVEIS PARA LOCAÇÃO';
        else if (lower.includes('lançamento')) category = 'LANÇAMENTOS';
        else if (lower.includes('tour')) category = 'TOURS IMOBILIÁRIOS';
        else if (lower.includes('dica') || lower.includes('m²')) category = 'DICAS IMOBILIÁRIAS';

        store.instagramPosts.unshift({
          id: `ig-${sanitizeId(item.id)}`,
          tenantId: DEFAULT_TENANT_ID,
          permalink: item.permalink,
          mediaType: (item.media_type as 'IMAGE' | 'CAROUSEL_ALBUM' | 'VIDEO' | 'REELS') || 'IMAGE',
          mediaUrl: item.thumbnail_url || item.media_url || '/src/assets/images/institutional_upseven_curadoria_1796229721554.jpg',
          caption: caption.slice(0, 2400),
          category,
          publishedDate: (item.timestamp || new Date().toISOString()).slice(0, 10),
          approved: false,
          published: false,
          updatedAt: new Date().toISOString(),
        });
        importedCount += 1;
      }

      appendAuditLog(
        store,
        adminUser?.email || 'admin',
        'INSTAGRAM_GRAPH_SYNC',
        `${importedCount} publicações processadas`
      );
      saveStore(store);

      res.json({
        connected: true,
        processedCount: json.data.length,
        importedCount,
      });
    } catch (err) {
      res.status(502).json({
        connected: false,
        error: err instanceof Error ? err.message : 'Falha ao conectar com a Graph API.',
      });
    }
  });

  // --- UP Seven AI Studio (Server-Side @google/genai) ---
  app.post('/api/ai/generate-copy', requireAdmin, async (req, res) => {
    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chave GEMINI_API_KEY não configurada no servidor. Configure em Settings > Secrets.',
      });
      return;
    }

    const { title, neighborhood, propertyType, transactionType, price, builtArea, bedrooms, suites, notes, tone } =
      req.body || {};

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Gere material editorial imobiliário em português brasileiro para a imobiliária UP Seven Imóveis RJ.
Dados confirmados do imóvel (NÃO invente informações além destes fatos):
- Título base: ${title || 'Imóvel selecionado'}
- Bairro: ${neighborhood || 'Rio de Janeiro'}
- Tipo: ${propertyType || 'Residencial'} (${transactionType || 'venda'})
- Valor: ${price ? `R$ ${Number(price).toLocaleString('pt-BR')}` : 'Sob consulta'}
- Área: ${builtArea ? `${builtArea} m²` : 'Não informada'}
- Quartos/Suítes: ${bedrooms || 0} quartos, ${suites || 0} suítes
- Notas adicionais: ${notes || 'Sem notas adicionais'}
- Tom solicitado: ${tone || 'Premium'}`,
        config: {
          systemInstruction:
            'Você é redator editorial da UP Seven Imóveis RJ. Escreva com elegância, clareza e precisão. Nunca invente características técnicas ou dados não informados.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              description: { type: Type.STRING },
              summary: { type: Type.STRING },
              instagramCaption: { type: Type.STRING },
              whatsappMessage: { type: Type.STRING },
              seoTitle: { type: Type.STRING },
              seoDescription: { type: Type.STRING },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Erro ao gerar textos com Gemini.',
      });
    }
  });

  app.post('/api/ai/analyze-photo', requireAdmin, async (req, res) => {
    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chave GEMINI_API_KEY não configurada no servidor. Configure em Settings > Secrets.',
      });
      return;
    }

    const { imageBase64, mimeType } = req.body || {};
    if (typeof imageBase64 !== 'string' || !imageBase64) {
      res.status(400).json({ error: 'Envie uma imagem válida para análise.' });
      return;
    }

    const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: typeof mimeType === 'string' ? mimeType : 'image/jpeg',
                data: cleanBase64,
              },
            },
            {
              text: 'Analise visualmente este ambiente imobiliário em português brasileiro. Identifique o tipo de ambiente, iluminação, acabamentos visíveis e sugira uma legenda editorial objetiva sem inventar metragem ou localização.',
            },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              roomType: { type: Type.STRING },
              lightingAssessment: { type: Type.STRING },
              visualHighlights: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestedCaption: { type: Type.STRING },
            },
          },
        },
      });
      res.json(JSON.parse((response.text ?? '{}').trim()));
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Erro ao analisar fotografia.',
      });
    }
  });

  app.post('/api/ai/generate-article', requireAdmin, async (req, res) => {
    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chave GEMINI_API_KEY não configurada no servidor. Configure em Settings > Secrets.',
      });
      return;
    }

    const { topic, category, verifiedFacts } = req.body || {};
    if (typeof topic !== 'string' || !topic.trim()) {
      res.status(400).json({ error: 'Informe o tema do artigo.' });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Redija um artigo editorial para o blog da UP Seven Imóveis RJ.
Tema: ${topic}
Categoria: ${category || 'Mercado imobiliário'}
Fatos/fontes fornecidos pelo administrador: ${verifiedFacts || 'Comunicação institucional UP Seven (Barra, Recreio, Freguesia, Barra Olímpica e Zona Sul)'}
Nunca invente estatísticas numéricas sem fonte informada.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              content: { type: Type.STRING },
            },
          },
        },
      });
      res.json(JSON.parse((response.text ?? '{}').trim()));
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Erro ao gerar artigo editorial.',
      });
    }
  });

  // --- SEO: robots.txt & dynamic sitemap.xml ---
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const store = loadStore();
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const staticRoutes = [
      '/',
      '/imoveis',
      '/empreendimentos',
      '/regioes',
      '/conteudos',
      '/relatorios',
      '/videos',
      '/sobre',
      '/equipe',
      '/compradores',
      '/vendedores',
      '/anuncie-seu-imovel',
      '/contato',
      '/privacidade',
      '/termos',
    ];
    const dynamicRoutes = [
      ...store.properties.filter((p) => p.status === 'published').map((p) => `/imovel/${p.slug}`),
      ...store.regions.filter((r) => r.published).map((r) => `/regioes/${r.slug}`),
      ...store.developments.filter((d) => d.published).map((d) => `/empreendimento/${d.slug}`),
      ...store.articles.filter((a) => a.published).map((a) => `/blog/${a.slug}`),
    ];

    const urls = [...staticRoutes, ...dynamicRoutes]
      .map((u) => `  <url><loc>${baseUrl}${u}</loc></url>`)
      .join('\n');

    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
  });

  // --- Vite Dev / Production Static Serving ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UP Seven Imóveis RJ server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
