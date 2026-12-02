import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building,
  Layers,
  MapPin,
  FileText,
  Video,
  Instagram,
  Users,
  MessageSquareQuote,
  HelpCircle,
  BarChart3,
  Settings,
  ShieldCheck,
  Sparkles,
  LogOut,
  Plus,
  Trash2,
  Copy,
  Check,
  Download,
  Upload,
  Eye,
  EyeOff,
  ExternalLink,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from '../components/BrandMark';
import { firebaseProjectInfo } from '../firebase/config';
import { formatBRL, slugify } from '../utils/formatters';
import type {
  Property,
  Development,
  Region,
  Article,
  VideoItem,
  InstagramPost,
  Lead,
  LeadStatus,
  Testimonial,
  FaqItem,
  MarketReport,
  LandingPageItem,
} from '../types/domain';

type AdminTab =
  | 'dashboard'
  | 'properties'
  | 'developments'
  | 'regions'
  | 'articles'
  | 'videos'
  | 'instagram'
  | 'leads'
  | 'testimonials'
  | 'faqs'
  | 'landingPages'
  | 'reports'
  | 'aiStudio'
  | 'settings'
  | 'security';

export function AdminPage() {
  const {
    store,
    adminUser,
    adminToken,
    firebaseUser,
    isAdminAuthenticated,
    loginAdmin,
    loginGoogleAdmin,
    logoutAdmin,
    saveSettings,
    saveCollectionItem,
    deleteCollectionItem,
    syncSeedToFirestore,
    navigate,
  } = usePlatform();

  // Login form state (clean inputs — user enters admin@x.com / admin4321)
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [toast, setToast] = useState('');

  // Property Editor state
  const [editingProp, setEditingProp] = useState<Partial<Property> | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Development Editor state
  const [editingDev, setEditingDev] = useState<Partial<Development> | null>(null);

  // Region Editor state
  const [editingRegion, setEditingRegion] = useState<Partial<Region> | null>(null);

  // Article Editor state
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [aiTopic, setAiTopic] = useState('');

  // Video Editor state
  const [editingVideo, setEditingVideo] = useState<Partial<VideoItem> | null>(null);

  // Instagram Social Intelligence state
  const [igToken, setIgToken] = useState('');
  const [igBusy, setIgBusy] = useState(false);
  const [manualIg, setManualIg] = useState<Partial<InstagramPost>>({
    mediaType: 'IMAGE',
    category: 'IMÓVEIS À VENDA',
    permalink: 'https://www.instagram.com/up_seven_imoveis_rj/',
    mediaUrl: '/src/assets/images/property_freguesia_cobertura_1796229719722.jpg',
    caption: '',
    publishedDate: new Date().toISOString().slice(0, 10),
    approved: true,
    published: true,
  });

  // Leads filter
  const [leadFilter, setLeadFilter] = useState<string>('Todos');

  // Testimonial / FAQ / Report / Landing state
  const [newTestimonial, setNewTestimonial] = useState<Partial<Testimonial>>({
    clientName: '',
    serviceType: 'Compra',
    propertyRef: '',
    quote: '',
    dateLabel: '2026',
    published: true,
  });
  const [newFaq, setNewFaq] = useState<Partial<FaqItem>>({
    category: 'Comprar',
    question: '',
    answer: '',
    order: 10,
    published: true,
  });
  const [newReport, setNewReport] = useState<Partial<MarketReport>>({
    title: '',
    region: '',
    source: '',
    referenceDate: '2026',
    headlineMetric: '',
    summary: '',
    published: true,
  });
  const [newLp, setNewLp] = useState<Partial<LandingPageItem>>({
    title: '',
    subtitle: '',
    ctaText: 'Solicitar Dossiê',
    published: true,
  });

  // AI Studio state
  const [aiCopyForm, setAiCopyForm] = useState({
    title: '',
    neighborhood: 'Barra da Tijuca',
    propertyType: 'Apartamento',
    transactionType: 'venda',
    price: '',
    builtArea: '',
    bedrooms: '3',
    suites: '3',
    notes: '',
    tone: 'Premium',
  });
  const [aiCopyResult, setAiCopyResult] = useState<Record<string, string> | null>(null);
  const [aiPhotoResult, setAiPhotoResult] = useState<{
    roomType?: string;
    lightingAssessment?: string;
    visualHighlights?: string[];
    suggestedCaption?: string;
  } | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState(store.settings);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginBusy(true);
    const res = await loginAdmin(loginEmail, loginPassword);
    setLoginBusy(false);
    if (!res.ok) {
      setLoginError(res.error || 'Falha ao autenticar.');
    } else {
      setSettingsDraft(store.settings);
    }
  };

  const handleGoogleLogin = async () => {
    setLoginError('');
    const res = await loginGoogleAdmin();
    if (!res.ok) setLoginError(res.error || 'Falha ao autenticar com Google.');
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B192C] flex flex-col items-center justify-center px-6 py-20 gap-7">
        <BrandLogo alt="UP Seven Imóveis RJ" priority className="h-20 sm:h-24 w-auto" />
        <div className="max-w-md w-full bg-white rounded-2xl p-8 md:p-10 space-y-6 shadow-2xl">
          <div className="space-y-1.5 border-b border-stone-200 pb-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">UP Seven Imóveis RJ</p>
            <h1 className="font-serif text-3xl text-[#0B192C]">Painel Administrativo</h1>
            <p className="text-xs text-stone-500">
              Acesso restrito para gerenciamento de imóveis, conteúdos, leads e integrações.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-600 mb-1.5">
                E-mail administrativo
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@x.com"
                className="w-full px-4 py-3 border border-stone-300 text-sm focus:outline-none focus:border-[#0B192C]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-600 mb-1.5">
                Senha
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-stone-300 text-sm focus:outline-none focus:border-[#0B192C]"
              />
            </div>

            {loginError && <p className="text-xs text-red-600 font-medium">{loginError}</p>}

            <button
              type="submit"
              disabled={loginBusy}
              className="w-full py-3.5 bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#132540] transition-colors disabled:opacity-60"
            >
              {loginBusy ? 'Entrando...' : 'Entrar no Painel'}
            </button>
          </form>

          <div className="pt-4 border-t border-stone-200 space-y-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3 border border-stone-300 text-xs font-medium uppercase tracking-wider text-[#0B192C] hover:bg-stone-50 transition-colors"
            >
              Entrar com Google Admin (Sincronizar Firestore)
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full text-center text-xs text-stone-500 hover:text-[#0B192C]"
            >
              Voltar ao portal público
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Upload file handler
  const handleFileUpload = async (file: File, onUploaded: (url: string) => void) => {
    if (!adminToken) {
      showToast('Faça login com suas credenciais administrativas para enviar arquivos ao servidor.');
      return;
    }
    setUploadingPhoto(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = String(reader.result || '');
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({
            filename: file.name,
            mimeType: file.type,
            base64Data,
          }),
        });
        const json = (await res.json()) as { url?: string; error?: string };
        setUploadingPhoto(false);
        if (res.ok && json.url) {
          onUploaded(json.url);
          showToast('Mídia enviada com sucesso.');
        } else {
          showToast(json.error || 'Erro ao enviar arquivo.');
        }
      };
      reader.readAsDataURL(file);
    } catch {
      setUploadingPhoto(false);
      showToast('Falha no upload.');
    }
  };

  // Export Leads CSV
  const exportLeadsCsv = () => {
    const header = ['Nome', 'Email', 'Telefone', 'Interesse', 'Imovel', 'Regiao', 'Origem', 'Status', 'Data'];
    const rows = store.leads.map((l) =>
      [l.name, l.email, l.phone, l.interest, l.propertyTitle, l.region, l.source, l.status, l.createdAt]
        .map((c) => `"${String(c || '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `upseven-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Real metrics calculations
  const totalViews = store.analytics.filter((a) => a.eventType === 'page_view').length;
  const propertyViews = store.analytics.filter((a) => a.eventType === 'property_view').length;
  const whatsappClicks = store.analytics.filter((a) => a.eventType === 'whatsapp_click').length;
  const publishedCount = store.properties.filter((p) => p.status === 'published').length;
  const draftCount = store.properties.filter((p) => p.status === 'draft').length;

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'properties', label: 'Imóveis', icon: Building },
    { id: 'developments', label: 'Empreendimentos', icon: Layers },
    { id: 'regions', label: 'Regiões', icon: MapPin },
    { id: 'articles', label: 'Conteúdos / Blog', icon: FileText },
    { id: 'videos', label: 'Vídeos', icon: Video },
    { id: 'instagram', label: 'Instagram', icon: Instagram },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'testimonials', label: 'Depoimentos', icon: MessageSquareQuote },
    { id: 'faqs', label: 'FAQ', icon: HelpCircle },
    { id: 'landingPages', label: 'Landing Pages', icon: ExternalLink },
    { id: 'reports', label: 'Relatórios', icon: BarChart3 },
    { id: 'aiStudio', label: 'UP Seven AI Studio', icon: Sparkles },
    { id: 'settings', label: 'Configurações & Aparência', icon: Settings },
    { id: 'security', label: 'Firebase & Segurança', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="lg:w-64 bg-[#0B192C] text-white shrink-0 border-r border-white/10 p-5 space-y-6">
        <div className="pb-4 border-b border-white/10 space-y-2.5">
          <BrandLogo alt="UP Seven Imóveis RJ" className="h-12 w-auto" />
          <p className="text-[11px] uppercase tracking-widest text-[#C89D46]">Administração</p>
          <p className="text-xs text-white/60 truncate">{adminUser?.email || firebaseUser?.email}</p>
        </div>

        <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-left transition-colors ${
                  tab === item.id
                    ? 'bg-[#C89D46] text-[#0B192C]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full py-2 px-3 border border-white/20 text-xs text-white/85 hover:bg-white/10"
          >
            Ver site público
          </button>
          <button
            type="button"
            onClick={() => logoutAdmin()}
            className="w-full py-2 px-3 flex items-center justify-center gap-2 bg-white/10 text-xs text-white hover:bg-red-500/80 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        {toast && (
          <div className="mb-6 px-4 py-3 bg-[#0B192C] text-white text-xs flex items-center justify-between border-l-4 border-[#C89D46]">
            <span>{toast}</span>
            <button type="button" onClick={() => setToast('')} className="text-[#C89D46]">OK</button>
          </div>
        )}

        {/* 1. DASHBOARD */}
        {tab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-4xl text-[#0B192C]">Dashboard Operacional</h1>
              <p className="text-sm text-stone-600 mt-1">
                Dados reais consolidados do portal e do banco de dados.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 tabular-nums">
              {[
                { label: 'Imóveis publicados', val: publishedCount },
                { label: 'Imóveis em rascunho', val: draftCount },
                { label: 'Leads captados', val: store.leads.length },
                { label: 'Visualizações (sessões)', val: totalViews + propertyViews },
                { label: 'Cliques WhatsApp / Direct', val: whatsappClicks },
                { label: 'Posts Instagram', val: store.instagramPosts.length },
                { label: 'Artigos editoriais', val: store.articles.length },
                { label: 'Empreendimentos', val: store.developments.length },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-stone-200 p-5">
                  <p className="text-xs uppercase tracking-wider text-stone-500">{stat.label}</p>
                  <p className="font-serif text-4xl text-[#0B192C] mt-2">{stat.val}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#0B192C]">Leads Recentes</h2>
                {store.leads.length === 0 ? (
                  <p className="text-sm text-stone-500">Nenhum lead captado até o momento.</p>
                ) : (
                  <div className="divide-y divide-stone-100">
                    {store.leads.slice(0, 5).map((l) => (
                      <div key={l.id} className="py-3 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-medium text-[#0B192C]">{l.name}</p>
                          <p className="text-xs text-stone-500">{l.interest} · {l.email}</p>
                        </div>
                        <span className="text-xs font-medium text-[#B08836]">{l.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#0B192C]">Histórico de Atividades</h2>
                <div className="divide-y divide-stone-100">
                  {store.auditLogs.slice(0, 6).map((log) => (
                    <div key={log.id} className="py-2.5 text-xs flex items-center justify-between gap-3">
                      <span className="font-mono text-[#0B192C]">{log.action}</span>
                      <span className="text-stone-500 truncate">{log.resource}</span>
                      <span className="text-stone-400 shrink-0 tabular-nums">{log.createdAt.slice(0, 10)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. IMÓVEIS */}
        {tab === 'properties' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl text-[#0B192C]">Gerenciamento de Imóveis</h1>
                <p className="text-xs text-stone-500">Alterações publicadas refletem imediatamente no catálogo.</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingProp({
                    title: '',
                    code: `UP7-${Math.floor(100 + Math.random() * 900)}`,
                    transactionType: 'venda',
                    propertyType: 'Apartamento',
                    price: 0,
                    city: 'Rio de Janeiro',
                    neighborhood: 'Barra da Tijuca',
                    regionSlug: 'barra-da-tijuca',
                    address: '',
                    builtArea: 0,
                    totalArea: 0,
                    bedrooms: 3,
                    suites: 1,
                    bathrooms: 2,
                    parkingSpaces: 1,
                    condoFee: 0,
                    iptu: 0,
                    description: '',
                    features: [],
                    differentials: [],
                    images: ['/src/assets/images/property_leblon_residence_1796229720144.jpg'],
                    videoUrl: '',
                    virtualTourUrl: '',
                    exclusive: false,
                    featured: true,
                    status: 'published',
                    seoTitle: '',
                    seoDescription: '',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
              >
                <Plus className="w-4 h-4 text-[#C89D46]" /> Novo Imóvel
              </button>
            </div>

            {editingProp && (
              <div className="bg-white border border-stone-300 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <h2 className="font-serif text-2xl text-[#0B192C]">
                    {editingProp.id ? 'Editar Imóvel' : 'Cadastrar Imóvel'}
                  </h2>
                  <button type="button" onClick={() => setEditingProp(null)} className="text-xs text-stone-500">
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <input
                    placeholder="Título do imóvel *"
                    value={editingProp.title || ''}
                    onChange={(e) => setEditingProp({ ...editingProp, title: e.target.value })}
                    className="md:col-span-2 px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Código (ex: UP7-01)"
                    value={editingProp.code || ''}
                    onChange={(e) => setEditingProp({ ...editingProp, code: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <select
                    value={editingProp.transactionType || 'venda'}
                    onChange={(e) => setEditingProp({ ...editingProp, transactionType: e.target.value as 'venda' | 'locacao' })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="venda">Venda</option>
                    <option value="locacao">Locação</option>
                  </select>
                  <select
                    value={editingProp.propertyType || 'Apartamento'}
                    onChange={(e) => setEditingProp({ ...editingProp, propertyType: e.target.value as Property['propertyType'] })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="Apartamento">Apartamento</option>
                    <option value="Cobertura">Cobertura</option>
                    <option value="Casa">Casa</option>
                    <option value="Terreno">Terreno</option>
                    <option value="Comercial">Comercial</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Preço (R$)"
                    value={editingProp.price || 0}
                    onChange={(e) => setEditingProp({ ...editingProp, price: Number(e.target.value) })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Bairro"
                    value={editingProp.neighborhood || ''}
                    onChange={(e) => setEditingProp({ ...editingProp, neighborhood: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Cidade"
                    value={editingProp.city || ''}
                    onChange={(e) => setEditingProp({ ...editingProp, city: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <select
                    value={editingProp.status || 'published'}
                    onChange={(e) => setEditingProp({ ...editingProp, status: e.target.value as Property['status'] })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="published">Publicado</option>
                    <option value="draft">Rascunho</option>
                    <option value="sold">Vendido / Negociado</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Área construída (m²)"
                    value={editingProp.builtArea || 0}
                    onChange={(e) => setEditingProp({ ...editingProp, builtArea: Number(e.target.value) })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    type="number"
                    placeholder="Quartos"
                    value={editingProp.bedrooms || 0}
                    onChange={(e) => setEditingProp({ ...editingProp, bedrooms: Number(e.target.value) })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    type="number"
                    placeholder="Suítes"
                    value={editingProp.suites || 0}
                    onChange={(e) => setEditingProp({ ...editingProp, suites: Number(e.target.value) })}
                    className="px-3 py-2 border border-stone-300"
                  />
                </div>

                <textarea
                  rows={4}
                  placeholder="Descrição comercial completa"
                  value={editingProp.description || ''}
                  onChange={(e) => setEditingProp({ ...editingProp, description: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />

                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-2 px-4 py-2 border border-stone-300 text-xs cursor-pointer hover:bg-stone-50">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingPhoto ? 'Enviando...' : 'Upload de Fotografia'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleFileUpload(file, (url) =>
                            setEditingProp((prev) => ({
                              ...prev,
                              images: [url, ...(prev?.images || [])],
                            }))
                          );
                        }
                      }}
                    />
                  </label>
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={Boolean(editingProp.exclusive)}
                      onChange={(e) => setEditingProp({ ...editingProp, exclusive: e.target.checked })}
                    />
                    Exclusivo
                  </label>
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={Boolean(editingProp.featured)}
                      onChange={(e) => setEditingProp({ ...editingProp, featured: e.target.checked })}
                    />
                    Destaque na Homepage
                  </label>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    if (!editingProp.title) return;
                    const payload: Partial<Property> = {
                      ...editingProp,
                      slug: editingProp.slug || slugify(`${editingProp.title}-${editingProp.code}`),
                      regionSlug: editingProp.regionSlug || slugify(editingProp.neighborhood || 'barra-da-tijuca'),
                    };
                    await saveCollectionItem('properties', payload);
                    setEditingProp(null);
                    showToast('Imóvel salvo com sucesso.');
                  }}
                  className="px-6 py-3 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-widest"
                >
                  Salvar Imóvel
                </button>
              </div>
            )}

            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.properties.map((p) => (
                <div key={p.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono">{p.code}</span>
                      <span>·</span>
                      <span>{p.neighborhood}</span>
                      <span>·</span>
                      <span className={p.status === 'published' ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'}>
                        {p.status === 'published' ? 'Publicado' : p.status === 'draft' ? 'Rascunho' : 'Vendido'}
                      </span>
                    </div>
                    <p className="font-serif text-xl text-[#0B192C]">{p.title}</p>
                    <p className="text-sm font-medium text-[#B08836] tabular-nums">{formatBRL(p.price)}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingProp(p)}
                      className="px-3 py-1.5 border border-stone-300 text-xs hover:border-[#0B192C]"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const nextStatus = p.status === 'published' ? 'draft' : 'published';
                        await saveCollectionItem('properties', { ...p, status: nextStatus });
                        showToast(`Status atualizado para ${nextStatus}.`);
                      }}
                      className="px-3 py-1.5 border border-stone-300 text-xs inline-flex items-center gap-1"
                    >
                      {p.status === 'published' ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{p.status === 'published' ? 'Despublicar' : 'Publicar'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const { id: _old, ...rest } = p;
                        await saveCollectionItem<Partial<Property>>('properties', {
                          ...rest,
                          code: `${p.code}-CP`,
                          slug: `${p.slug}-${Date.now()}`,
                          title: `${p.title} (Cópia)`,
                          status: 'draft',
                        });
                        showToast('Imóvel duplicado como rascunho.');
                      }}
                      className="p-1.5 border border-stone-300 text-stone-600"
                      title="Duplicar"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteCollectionItem('properties', p.id);
                        showToast('Imóvel removido.');
                      }}
                      className="p-1.5 border border-red-200 text-red-600 hover:bg-red-50"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. EMPREENDIMENTOS */}
        {tab === 'developments' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-serif text-3xl text-[#0B192C]">Empreendimentos</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingDev({
                    name: '',
                    neighborhood: 'Barra da Tijuca',
                    city: 'Rio de Janeiro',
                    developer: '',
                    stage: 'Lançamento',
                    description: '',
                    startingPrice: 0,
                    images: ['/src/assets/images/development_oceanfront_tower_1796229720646.jpg'],
                    typologies: [],
                    differentials: [],
                    floorPlanNotes: '',
                    published: true,
                  })
                }
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
              >
                Novo Empreendimento
              </button>
            </div>
            {editingDev && (
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <input
                    placeholder="Nome do empreendimento"
                    value={editingDev.name || ''}
                    onChange={(e) => setEditingDev({ ...editingDev, name: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Incorporadora (se confirmada)"
                    value={editingDev.developer || ''}
                    onChange={(e) => setEditingDev({ ...editingDev, developer: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Bairro"
                    value={editingDev.neighborhood || ''}
                    onChange={(e) => setEditingDev({ ...editingDev, neighborhood: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <select
                    value={editingDev.stage || 'Lançamento'}
                    onChange={(e) => setEditingDev({ ...editingDev, stage: e.target.value as Development['stage'] })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="Lançamento">Lançamento</option>
                    <option value="Em construção">Em construção</option>
                    <option value="Pronto para morar">Pronto para morar</option>
                    <option value="Projeto especial">Projeto especial</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  placeholder="Descrição"
                  value={editingDev.description || ''}
                  onChange={(e) => setEditingDev({ ...editingDev, description: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      if (!editingDev.name) return;
                      await saveCollectionItem('developments', {
                        ...editingDev,
                        slug: editingDev.slug || slugify(editingDev.name),
                      });
                      setEditingDev(null);
                      showToast('Empreendimento salvo.');
                    }}
                    className="px-5 py-2.5 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-widest"
                  >
                    Salvar
                  </button>
                  <button type="button" onClick={() => setEditingDev(null)} className="text-xs text-stone-500">
                    Cancelar
                  </button>
                </div>
              </div>
            )}
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.developments.map((d) => (
                <div key={d.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-serif text-xl text-[#0B192C]">{d.name}</p>
                    <p className="text-xs text-stone-500">{d.stage} · {d.neighborhood} · {d.developer}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setEditingDev(d)} className="px-3 py-1.5 border text-xs">
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('developments', d.id)}
                      className="p-1.5 border border-red-200 text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. REGIÕES */}
        {tab === 'regions' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-serif text-3xl text-[#0B192C]">Regiões Atendidas</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingRegion({
                    name: '',
                    city: 'Rio de Janeiro',
                    headline: '',
                    description: '',
                    highlights: [],
                    coverImage: '/src/assets/images/region_barra_coastline_1796229719789.jpg',
                    published: true,
                  })
                }
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
              >
                Nova Região
              </button>
            </div>
            {editingRegion && (
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <input
                    placeholder="Nome do bairro / região"
                    value={editingRegion.name || ''}
                    onChange={(e) => setEditingRegion({ ...editingRegion, name: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Subtítulo editorial"
                    value={editingRegion.headline || ''}
                    onChange={(e) => setEditingRegion({ ...editingRegion, headline: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Descrição local"
                  value={editingRegion.description || ''}
                  onChange={(e) => setEditingRegion({ ...editingRegion, description: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      if (!editingRegion.name) return;
                      await saveCollectionItem('regions', {
                        ...editingRegion,
                        slug: editingRegion.slug || slugify(editingRegion.name),
                      });
                      setEditingRegion(null);
                      showToast('Região salva.');
                    }}
                    className="px-5 py-2.5 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase"
                  >
                    Salvar Região
                  </button>
                  <button type="button" onClick={() => setEditingRegion(null)} className="text-xs text-stone-500">
                    Cancelar
                  </button>
                </div>
              </div>
            )}
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.regions.map((r) => (
                <div key={r.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-serif text-xl text-[#0B192C]">{r.name}</p>
                    <p className="text-xs text-stone-500">{r.headline}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setEditingRegion(r)} className="px-3 py-1.5 border text-xs">
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('regions', r.id)}
                      className="p-1.5 border border-red-200 text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. CONTEÚDOS / BLOG */}
        {tab === 'articles' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-serif text-3xl text-[#0B192C]">Artigos & Conteúdo Editorial</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingArticle({
                    title: '',
                    category: 'Mercado imobiliário',
                    summary: '',
                    content: '',
                    coverImage: '/src/assets/images/institutional_upseven_curadoria_1796229721554.jpg',
                    author: 'Fábio Soares & Paloma Brasil',
                    publishedAt: new Date().toISOString().slice(0, 10),
                    published: true,
                  })
                }
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
              >
                Novo Artigo
              </button>
            </div>

            {editingArticle && (
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <div className="flex flex-wrap gap-2 items-center pb-3 border-b border-stone-100">
                  <input
                    placeholder="Tema para sugestão de rascunho com Gemini..."
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    className="flex-1 px-3 py-2 border border-stone-300 text-sm"
                  />
                  <button
                    type="button"
                    disabled={aiBusy || !adminToken}
                    onClick={async () => {
                      if (!aiTopic.trim() || !adminToken) return;
                      setAiBusy(true);
                      const res = await fetch('/api/ai/generate-article', {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          Authorization: `Bearer ${adminToken}`,
                        },
                        body: JSON.stringify({ topic: aiTopic, category: editingArticle.category }),
                      });
                      const json = (await res.json()) as { title?: string; summary?: string; content?: string; error?: string };
                      setAiBusy(false);
                      if (res.ok) {
                        setEditingArticle((prev) => ({
                          ...prev,
                          title: json.title || prev?.title,
                          summary: json.summary || prev?.summary,
                          content: json.content || prev?.content,
                        }));
                        showToast('Rascunho gerado. Revise antes de publicar.');
                      } else {
                        showToast(json.error || 'Falha na IA.');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B192C] text-white text-xs uppercase tracking-wider"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C89D46]" />
                    <span>{aiBusy ? 'Gerando...' : 'Gerar Rascunho IA'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <input
                    placeholder="Título do artigo"
                    value={editingArticle.title || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Categoria"
                    value={editingArticle.category || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                </div>
                <input
                  placeholder="Resumo"
                  value={editingArticle.summary || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, summary: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <textarea
                  rows={6}
                  placeholder="Conteúdo completo"
                  value={editingArticle.content || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      if (!editingArticle.title) return;
                      await saveCollectionItem('articles', {
                        ...editingArticle,
                        slug: editingArticle.slug || slugify(editingArticle.title),
                      });
                      setEditingArticle(null);
                      showToast('Artigo publicado.');
                    }}
                    className="px-5 py-2.5 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase"
                  >
                    Salvar Artigo
                  </button>
                  <button type="button" onClick={() => setEditingArticle(null)} className="text-xs text-stone-500">
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.articles.map((a) => (
                <div key={a.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-serif text-xl text-[#0B192C]">{a.title}</p>
                    <p className="text-xs text-stone-500">{a.category} · {a.publishedAt}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setEditingArticle(a)} className="px-3 py-1.5 border text-xs">
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('articles', a.id)}
                      className="p-1.5 border border-red-200 text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. VÍDEOS */}
        {tab === 'videos' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-serif text-3xl text-[#0B192C]">Biblioteca de Vídeos</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingVideo({
                    title: '',
                    category: 'Tours Imobiliários',
                    thumbnail: '/src/assets/images/hero_rio_luxury_penthouse_1796229719931.jpg',
                    videoUrl: '',
                    duration: '01:00',
                    description: '',
                    published: true,
                  })
                }
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
              >
                Adicionar Vídeo
              </button>
            </div>
            {editingVideo && (
              <div className="bg-white border border-stone-200 p-6 space-y-4 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    placeholder="Título do vídeo"
                    value={editingVideo.title || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="URL do vídeo / Reel"
                    value={editingVideo.videoUrl || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, videoUrl: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (!editingVideo.title) return;
                    await saveCollectionItem('videos', editingVideo);
                    setEditingVideo(null);
                    showToast('Vídeo salvo.');
                  }}
                  className="px-5 py-2.5 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase"
                >
                  Salvar Vídeo
                </button>
              </div>
            )}
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.videos.map((v) => (
                <div key={v.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-serif text-xl text-[#0B192C]">{v.title}</p>
                    <p className="text-xs text-stone-500">{v.category} · {v.duration}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCollectionItem('videos', v.id)}
                    className="p-1.5 border border-red-200 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. UP SEVEN SOCIAL INTELLIGENCE — INSTAGRAM */}
        {tab === 'instagram' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl text-[#0B192C]">UP Seven Social Intelligence</h1>
              <p className="text-sm text-stone-600 mt-1">
                Integração oficial via Instagram Graph API (conta profissional) e importação manual revisada de{' '}
                <strong>@up_seven_imoveis_rj</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#0B192C]">Sincronização Instagram Graph API</h2>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Conecte um token oficial da Meta Instagram Graph API para consultar mídias, legendas e permalinks
                  autorizados sem scraping e sem senha do Instagram.
                </p>
                <input
                  type="password"
                  placeholder="Access Token oficial da Instagram Graph API (opcional)"
                  value={igToken}
                  onChange={(e) => setIgToken(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <button
                  type="button"
                  disabled={igBusy || !adminToken}
                  onClick={async () => {
                    if (!adminToken) return;
                    setIgBusy(true);
                    const res = await fetch('/api/admin/instagram/sync', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${adminToken}`,
                      },
                      body: JSON.stringify({ accessToken: igToken }),
                    });
                    const json = (await res.json()) as {
                      connected?: boolean;
                      importedCount?: number;
                      processedCount?: number;
                      error?: string;
                    };
                    setIgBusy(false);
                    if (res.ok && json.connected) {
                      showToast(`${json.processedCount} consultadas, ${json.importedCount} novas importadas.`);
                    } else {
                      showToast(json.error || 'Token ausente ou inválido.');
                    }
                  }}
                  className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
                >
                  {igBusy ? 'Sincronizando...' : 'Sincronizar via Graph API'}
                </button>
              </div>

              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#0B192C]">Importação Manual Revisada</h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <select
                    value={manualIg.category}
                    onChange={(e) => setManualIg({ ...manualIg, category: e.target.value })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="IMÓVEIS À VENDA">IMÓVEIS À VENDA</option>
                    <option value="IMÓVEIS PARA LOCAÇÃO">IMÓVEIS PARA LOCAÇÃO</option>
                    <option value="LANÇAMENTOS">LANÇAMENTOS</option>
                    <option value="EMPREENDIMENTOS">EMPREENDIMENTOS</option>
                    <option value="TOURS IMOBILIÁRIOS">TOURS IMOBILIÁRIOS</option>
                    <option value="BASTIDORES">BASTIDORES</option>
                    <option value="INSTITUCIONAL">INSTITUCIONAL</option>
                    <option value="DICAS IMOBILIÁRIAS">DICAS IMOBILIÁRIAS</option>
                    <option value="CAMPANHAS">CAMPANHAS</option>
                  </select>
                  <select
                    value={manualIg.mediaType}
                    onChange={(e) => setManualIg({ ...manualIg, mediaType: e.target.value as InstagramPost['mediaType'] })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="IMAGE">Foto</option>
                    <option value="CAROUSEL_ALBUM">Carrossel</option>
                    <option value="REELS">Reels</option>
                    <option value="VIDEO">Vídeo</option>
                  </select>
                </div>
                <input
                  placeholder="Permalink da publicação no Instagram"
                  value={manualIg.permalink || ''}
                  onChange={(e) => setManualIg({ ...manualIg, permalink: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Legenda da publicação"
                  value={manualIg.caption || ''}
                  onChange={(e) => setManualIg({ ...manualIg, caption: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <button
                  type="button"
                  onClick={async () => {
                    if (!manualIg.caption) return;
                    await saveCollectionItem('instagramPosts', manualIg);
                    setManualIg({ ...manualIg, caption: '' });
                    showToast('Publicação importada para revisão/exibição.');
                  }}
                  className="px-5 py-2.5 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase"
                >
                  Adicionar Publicação
                </button>
              </div>
            </div>

            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.instagramPosts.map((post) => (
                <div key={post.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <p className="text-xs uppercase tracking-wider text-[#B08836]">
                      {post.category} · {post.mediaType} · {post.publishedDate}
                    </p>
                    <p className="text-sm text-stone-700">{post.caption}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={async () => {
                        await saveCollectionItem('instagramPosts', {
                          ...post,
                          approved: !post.approved,
                          published: !post.approved,
                        });
                        showToast('Visibilidade atualizada.');
                      }}
                      className="px-3 py-1.5 border text-xs"
                    >
                      {post.published ? 'Ocultar do site' : 'Aprovar e publicar'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTab('properties');
                        setEditingProp({
                          title: post.caption.slice(0, 80),
                          code: `UP7-IG-${Math.floor(10 + Math.random() * 89)}`,
                          transactionType: 'venda',
                          propertyType: 'Apartamento',
                          price: 0,
                          city: 'Rio de Janeiro',
                          neighborhood: 'Barra da Tijuca',
                          description: post.caption,
                          images: [post.mediaUrl],
                          status: 'draft',
                          features: [],
                          differentials: [],
                        });
                      }}
                      className="px-3 py-1.5 bg-[#0B192C] text-white text-xs"
                    >
                      Converter em Rascunho de Imóvel
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('instagramPosts', post.id)}
                      className="p-1.5 border border-red-200 text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. LEADS */}
        {tab === 'leads' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl text-[#0B192C]">Gestão de Leads (LGPD)</h1>
                <p className="text-xs text-stone-500">Contatos protegidos provenientes de formulários e Lista VIP.</p>
              </div>
              <div className="flex gap-2">
                <select
                  value={leadFilter}
                  onChange={(e) => setLeadFilter(e.target.value)}
                  className="px-3 py-2 border border-stone-300 bg-white text-xs"
                >
                  <option value="Todos">Todos os status</option>
                  <option value="Novo">Novo</option>
                  <option value="Em atendimento">Em atendimento</option>
                  <option value="Agendado">Agendado</option>
                  <option value="Convertido">Convertido</option>
                  <option value="Perdido">Perdido</option>
                </select>
                <button
                  type="button"
                  onClick={exportLeadsCsv}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B192C] text-white text-xs uppercase tracking-wider"
                >
                  <Download className="w-3.5 h-3.5 text-[#C89D46]" /> Exportar CSV
                </button>
              </div>
            </div>

            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.leads.filter((l) => leadFilter === 'Todos' || l.status === leadFilter).length === 0 ? (
                <p className="p-8 text-sm text-stone-500">Nenhum lead encontrado para o filtro selecionado.</p>
              ) : (
                store.leads
                  .filter((l) => leadFilter === 'Todos' || l.status === leadFilter)
                  .map((lead) => (
                    <div key={lead.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="font-serif text-xl text-[#0B192C]">{lead.name}</p>
                        <p className="text-xs text-stone-600">
                          {lead.email} {lead.phone ? `· ${lead.phone}` : ''} · Origem: {lead.source}
                        </p>
                        <p className="text-xs text-[#B08836]">
                          {lead.interest} {lead.region ? `· ${lead.region}` : ''}{' '}
                          {lead.propertyTitle ? `· ${lead.propertyTitle}` : ''}
                        </p>
                        {lead.notes && <p className="text-xs text-stone-500">{lead.notes}</p>}
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={async (e) => {
                            await saveCollectionItem<Lead>('leads', {
                              ...lead,
                              status: e.target.value as LeadStatus,
                            });
                            showToast('Status do lead atualizado.');
                          }}
                          className="px-3 py-1.5 border border-stone-300 bg-white text-xs"
                        >
                          <option value="Novo">Novo</option>
                          <option value="Em atendimento">Em atendimento</option>
                          <option value="Agendado">Agendado</option>
                          <option value="Convertido">Convertido</option>
                          <option value="Perdido">Perdido</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteCollectionItem('leads', lead.id)}
                          className="p-1.5 border border-red-200 text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        )}

        {/* 9. DEPOIMENTOS */}
        {tab === 'testimonials' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl text-[#0B192C]">Depoimentos Autorizados</h1>
            <div className="bg-white border border-stone-200 p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  placeholder="Nome do cliente"
                  value={newTestimonial.clientName || ''}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, clientName: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
                <input
                  placeholder="Categoria (ex: Compra na Barra)"
                  value={newTestimonial.serviceType || ''}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, serviceType: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
                <input
                  placeholder="Data"
                  value={newTestimonial.dateLabel || ''}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, dateLabel: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Texto do depoimento autorizado pelo cliente"
                value={newTestimonial.quote || ''}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!newTestimonial.clientName || !newTestimonial.quote) return;
                  await saveCollectionItem('testimonials', newTestimonial);
                  setNewTestimonial({ ...newTestimonial, clientName: '', quote: '' });
                  showToast('Depoimento adicionado.');
                }}
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase"
              >
                Publicar Depoimento
              </button>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.testimonials.map((t) => (
                <div key={t.id} className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-[#0B192C]">{t.clientName}</p>
                    <p className="text-xs text-stone-600">{t.quote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCollectionItem('testimonials', t.id)}
                    className="p-1.5 border border-red-200 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10. FAQ */}
        {tab === 'faqs' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl text-[#0B192C]">Perguntas Frequentes (FAQ)</h1>
            <div className="bg-white border border-stone-200 p-6 space-y-3 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  placeholder="Categoria (Comprar, Vender, Documentação...)"
                  value={newFaq.category || ''}
                  onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
                <input
                  placeholder="Pergunta"
                  value={newFaq.question || ''}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Resposta"
                value={newFaq.answer || ''}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!newFaq.question || !newFaq.answer) return;
                  await saveCollectionItem('faqs', newFaq);
                  setNewFaq({ ...newFaq, question: '', answer: '' });
                  showToast('FAQ adicionada.');
                }}
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase"
              >
                Adicionar FAQ
              </button>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.faqs.map((f) => (
                <div key={f.id} className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-[#B08836]">{f.category}</p>
                    <p className="font-medium text-[#0B192C]">{f.question}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCollectionItem('faqs', f.id)}
                    className="p-1.5 border border-red-200 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11. LANDING PAGES */}
        {tab === 'landingPages' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl text-[#0B192C]">Landing Pages & Campanhas</h1>
            <div className="bg-white border border-stone-200 p-6 space-y-3 text-sm">
              <input
                placeholder="Título da landing page"
                value={newLp.title || ''}
                onChange={(e) => setNewLp({ ...newLp, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300"
              />
              <input
                placeholder="Subtítulo"
                value={newLp.subtitle || ''}
                onChange={(e) => setNewLp({ ...newLp, subtitle: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!newLp.title) return;
                  await saveCollectionItem('landingPages', {
                    ...newLp,
                    slug: slugify(newLp.title),
                  });
                  setNewLp({ ...newLp, title: '', subtitle: '' });
                  showToast('Landing page cadastrada.');
                }}
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase"
              >
                Criar Landing Page
              </button>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.landingPages.map((lp) => (
                <div key={lp.id} className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-serif text-xl text-[#0B192C]">{lp.title}</p>
                    <p className="text-xs text-stone-500">/{lp.slug}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCollectionItem('landingPages', lp.id)}
                    className="p-1.5 border border-red-200 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 12. RELATÓRIOS */}
        {tab === 'reports' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl text-[#0B192C]">Relatórios de Mercado</h1>
            <div className="bg-white border border-stone-200 p-6 space-y-3 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  placeholder="Título do relatório"
                  value={newReport.title || ''}
                  onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
                <input
                  placeholder="Fonte oficial (obrigatório)"
                  value={newReport.source || ''}
                  onChange={(e) => setNewReport({ ...newReport, source: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
                <input
                  placeholder="Região"
                  value={newReport.region || ''}
                  onChange={(e) => setNewReport({ ...newReport, region: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
                <input
                  placeholder="Indicador principal"
                  value={newReport.headlineMetric || ''}
                  onChange={(e) => setNewReport({ ...newReport, headlineMetric: e.target.value })}
                  className="px-3 py-2 border border-stone-300"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Resumo técnico"
                value={newReport.summary || ''}
                onChange={(e) => setNewReport({ ...newReport, summary: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!newReport.title || !newReport.source) return;
                  await saveCollectionItem('marketReports', {
                    ...newReport,
                    slug: slugify(newReport.title),
                    metrics: [],
                  });
                  setNewReport({ ...newReport, title: '', source: '', summary: '' });
                  showToast('Relatório salvo.');
                }}
                className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase"
              >
                Publicar Relatório
              </button>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-200">
              {store.marketReports.map((r) => (
                <div key={r.id} className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-serif text-xl text-[#0B192C]">{r.title}</p>
                    <p className="text-xs text-stone-500">Fonte: {r.source} · {r.referenceDate}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCollectionItem('marketReports', r.id)}
                    className="p-1.5 border border-red-200 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 13. UP SEVEN AI STUDIO */}
        {tab === 'aiStudio' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl text-[#0B192C]">UP Seven AI Studio</h1>
              <p className="text-sm text-stone-600 mt-1">
                Geração assistida por IA (Gemini via servidor) para descrições comerciais, SEO, Instagram, WhatsApp e análise visual de fotografias.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Descrições Automáticas */}
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#0B192C]">Gerador Editorial de Imóveis</h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <input
                    placeholder="Título / Empreendimento"
                    value={aiCopyForm.title}
                    onChange={(e) => setAiCopyForm({ ...aiCopyForm, title: e.target.value })}
                    className="col-span-2 px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Bairro"
                    value={aiCopyForm.neighborhood}
                    onChange={(e) => setAiCopyForm({ ...aiCopyForm, neighborhood: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <select
                    value={aiCopyForm.tone}
                    onChange={(e) => setAiCopyForm({ ...aiCopyForm, tone: e.target.value })}
                    className="px-3 py-2 border border-stone-300 bg-white"
                  >
                    <option value="Premium">Tom: Premium</option>
                    <option value="Comercial">Tom: Comercial</option>
                    <option value="Elegante">Tom: Elegante</option>
                    <option value="Objetivo">Tom: Objetivo</option>
                    <option value="Familiar">Tom: Familiar</option>
                    <option value="Investimento">Tom: Investimento</option>
                  </select>
                  <input
                    placeholder="Área (m²)"
                    value={aiCopyForm.builtArea}
                    onChange={(e) => setAiCopyForm({ ...aiCopyForm, builtArea: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                  <input
                    placeholder="Valor (R$)"
                    value={aiCopyForm.price}
                    onChange={(e) => setAiCopyForm({ ...aiCopyForm, price: e.target.value })}
                    className="px-3 py-2 border border-stone-300"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Diferenciais confirmados (energia solar, vista mar, etc.)"
                  value={aiCopyForm.notes}
                  onChange={(e) => setAiCopyForm({ ...aiCopyForm, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
                <button
                  type="button"
                  disabled={aiBusy || !adminToken}
                  onClick={async () => {
                    if (!adminToken) return;
                    setAiBusy(true);
                    const res = await fetch('/api/ai/generate-copy', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${adminToken}`,
                      },
                      body: JSON.stringify(aiCopyForm),
                    });
                    const json = (await res.json()) as Record<string, string>;
                    setAiBusy(false);
                    if (res.ok) {
                      setAiCopyResult(json);
                    } else {
                      showToast(json.error || 'Falha ao chamar Gemini.');
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B192C] text-white text-xs uppercase tracking-widest"
                >
                  <Sparkles className="w-4 h-4 text-[#C89D46]" />
                  <span>{aiBusy ? 'Processando...' : 'Gerar Textos & SEO'}</span>
                </button>

                {aiCopyResult && (
                  <div className="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-700">
                    <p><strong>Headline:</strong> {aiCopyResult.headline}</p>
                    <p><strong>Resumo:</strong> {aiCopyResult.summary}</p>
                    <p><strong>Descrição:</strong> {aiCopyResult.description}</p>
                    <p><strong>Instagram:</strong> {aiCopyResult.instagramCaption}</p>
                    <p><strong>WhatsApp:</strong> {aiCopyResult.whatsappMessage}</p>
                  </div>
                )}
              </div>

              {/* Análise de Fotografias */}
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#0B192C]">Análise Visual de Fotografias</h2>
                <p className="text-xs text-stone-600">
                  Envie uma foto real de um ambiente para identificar cômodo, iluminação e legenda sugerida sem inventar dados técnicos.
                </p>
                <label className="inline-flex items-center gap-2 px-5 py-3 border border-stone-300 text-xs uppercase tracking-wider cursor-pointer hover:bg-stone-50">
                  <Upload className="w-4 h-4 text-[#C89D46]" />
                  <span>Selecionar Fotografia para Análise</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file || !adminToken) return;
                      const reader = new FileReader();
                      reader.onload = async () => {
                        setAiBusy(true);
                        const res = await fetch('/api/ai/analyze-photo', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${adminToken}`,
                          },
                          body: JSON.stringify({
                            imageBase64: String(reader.result || ''),
                            mimeType: file.type,
                          }),
                        });
                        const json = await res.json();
                        setAiBusy(false);
                        if (res.ok) setAiPhotoResult(json);
                        else showToast(json.error || 'Erro ao analisar imagem.');
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>

                {aiPhotoResult && (
                  <div className="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-700">
                    <p><strong>Ambiente identificado:</strong> {aiPhotoResult.roomType}</p>
                    <p><strong>Iluminação:</strong> {aiPhotoResult.lightingAssessment}</p>
                    <p><strong>Legenda sugerida:</strong> {aiPhotoResult.suggestedCaption}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 14. CONFIGURAÇÕES & APARÊNCIA */}
        {tab === 'settings' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl text-[#0B192C]">Configurações Comerciais & Aparência</h1>
            <div className="bg-white border border-stone-200 p-6 md:p-8 space-y-4 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-stone-500 mb-1">Nome Comercial</label>
                  <input
                    value={settingsDraft.brandName}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, brandName: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-500 mb-1">WhatsApp (com DDD, ex: 5521999999999)</label>
                  <input
                    value={settingsDraft.whatsappNumber}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })}
                    placeholder="Configurável pelo administrador"
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-500 mb-1">E-mail Comercial</label>
                  <input
                    value={settingsDraft.email}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-500 mb-1">CRECI</label>
                  <input
                    value={settingsDraft.creci}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, creci: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-stone-500 mb-1">Título do Hero Principal</label>
                  <input
                    value={settingsDraft.heroTitle}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, heroTitle: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-stone-500 mb-1">Subtítulo do Hero Principal</label>
                  <textarea
                    rows={2}
                    value={settingsDraft.heroSubtitle}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, heroSubtitle: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-500 mb-1">Clientes atendidos (opcional / verificado)</label>
                  <input
                    type="number"
                    min={0}
                    value={settingsDraft.verifiedClientsCount || 0}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, verifiedClientsCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-500 mb-1">Negociações concluídas (opcional / verificado)</label>
                  <input
                    type="number"
                    min={0}
                    value={settingsDraft.verifiedDealsCount || 0}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, verifiedDealsCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-stone-300"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await saveSettings(settingsDraft);
                  showToast('Configurações salvas e aplicadas ao site.');
                }}
                className="px-6 py-3 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-widest"
              >
                Salvar Configurações
              </button>
            </div>
          </div>
        )}

        {/* 15. FIREBASE & SEGURANÇA */}
        {tab === 'security' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl text-[#0B192C]">Firebase Isolado & Segurança</h1>
            <div className="bg-white border border-stone-200 p-6 space-y-4 text-sm">
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <Check className="w-4 h-4" />
                <span>Instância Firebase isolada provisionada automaticamente</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-[#FAF8F5] p-4 border border-stone-200 font-mono">
                <div>
                  <span className="text-stone-500 block">Project ID</span>
                  <span className="text-[#0B192C]">{firebaseProjectInfo.projectId}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Firestore Database ID (Isolado)</span>
                  <span className="text-[#0B192C]">{firebaseProjectInfo.firestoreDatabaseId}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                {!firebaseUser && (
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="px-5 py-2.5 bg-[#0B192C] text-white text-xs uppercase tracking-wider"
                  >
                    Conectar Google Admin para Sincronização Direta Firestore
                  </button>
                )}
                {firebaseUser && (
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await syncSeedToFirestore();
                      if (res.error) showToast(res.error);
                      else showToast(`${res.synced} documentos sincronizados com o Cloud Firestore.`);
                    }}
                    className="px-5 py-2.5 bg-[#C89D46] text-[#0B192C] text-xs font-semibold uppercase tracking-wider"
                  >
                    Sincronizar Portfólio com Cloud Firestore
                  </button>
                )}
              </div>
            </div>

            <div className="bg-white border border-stone-200 p-6 space-y-3">
              <h2 className="font-serif text-2xl text-[#0B192C]">Logs de Auditoria</h2>
              <div className="divide-y divide-stone-100 max-h-80 overflow-y-auto text-xs">
                {store.auditLogs.map((log) => (
                  <div key={log.id} className="py-2.5 flex justify-between gap-4">
                    <span className="font-mono text-[#0B192C]">{log.action}</span>
                    <span className="text-stone-600">{log.actor} · {log.resource}</span>
                    <span className="text-stone-400 tabular-nums">{log.createdAt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
