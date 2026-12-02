import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CinematicIntro } from './components/CinematicIntro';
import { FloatingWidgets } from './components/FloatingWidgets';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';

// Lazy-loaded routes for fast initial paint & smooth lag-free navigation
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const PropertyDetailPage = lazy(() =>
  import('./pages/PropertyDetailPage').then((m) => ({ default: m.PropertyDetailPage }))
);
const RegionsListPage = lazy(() =>
  import('./pages/RegionsPages').then((m) => ({ default: m.RegionsListPage }))
);
const RegionDetailPage = lazy(() =>
  import('./pages/RegionsPages').then((m) => ({ default: m.RegionDetailPage }))
);
const DevelopmentsListPage = lazy(() =>
  import('./pages/DevelopmentsPages').then((m) => ({ default: m.DevelopmentsListPage }))
);
const DevelopmentDetailPage = lazy(() =>
  import('./pages/DevelopmentsPages').then((m) => ({ default: m.DevelopmentDetailPage }))
);
const BlogListPage = lazy(() =>
  import('./pages/EditorialPages').then((m) => ({ default: m.BlogListPage }))
);
const ArticleDetailPage = lazy(() =>
  import('./pages/EditorialPages').then((m) => ({ default: m.ArticleDetailPage }))
);
const ReportsPage = lazy(() =>
  import('./pages/EditorialPages').then((m) => ({ default: m.ReportsPage }))
);
const VideosPage = lazy(() =>
  import('./pages/EditorialPages').then((m) => ({ default: m.VideosPage }))
);
const AboutPage = lazy(() =>
  import('./pages/InstitutionalPages').then((m) => ({ default: m.AboutPage }))
);
const TeamPage = lazy(() =>
  import('./pages/InstitutionalPages').then((m) => ({ default: m.TeamPage }))
);
const BuyersPage = lazy(() =>
  import('./pages/InstitutionalPages').then((m) => ({ default: m.BuyersPage }))
);
const SellersPage = lazy(() =>
  import('./pages/InstitutionalPages').then((m) => ({ default: m.SellersPage }))
);
const ContactPage = lazy(() =>
  import('./pages/InstitutionalPages').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/InstitutionalPages').then((m) => ({ default: m.LegalPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F5]">
      <div className="w-8 h-8 rounded-full border-2 border-[#C89D46]/30 border-t-[#C89D46] animate-spin" />
    </div>
  );
}

function AppRouter() {
  const { currentPath, store } = usePlatform();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    const cleanInit = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
    return cleanInit === '/';
  });

  // Dynamic SEO Document Title, Meta Description & Structured Data (JSON-LD)
  useEffect(() => {
    const cleanPath = currentPath.replace(/\/+$/, '') || '/';
    let title = `${store.settings.brandName} — Consultoria Imobiliária de Alto Padrão`;
    let description = store.settings.heroSubtitle;

    if (cleanPath === '/imoveis') {
      title = `Catálogo de Imóveis | ${store.settings.brandName}`;
    } else if (cleanPath.startsWith('/imovel/')) {
      const slug = cleanPath.replace('/imovel/', '');
      const prop = store.properties.find((p) => p.slug === slug);
      if (prop) {
        title = prop.seoTitle || `${prop.title} | ${store.settings.brandName}`;
        description = prop.seoDescription || prop.description.slice(0, 155);
      }
    } else if (cleanPath.startsWith('/regioes/')) {
      const slug = cleanPath.replace('/regioes/', '');
      const reg = store.regions.find((r) => r.slug === slug);
      if (reg) {
        title = `Imóveis em ${reg.name} | ${store.settings.brandName}`;
        description = reg.headline;
      }
    } else if (cleanPath.startsWith('/admin')) {
      title = `Administração | ${store.settings.brandName}`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);

    let ldScript = document.getElementById('upseven-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'upseven-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: store.settings.brandName,
      description: store.settings.tagline,
      url: window.location.origin,
      sameAs: [store.settings.instagramUrl],
      areaServed: store.regions.map((r) => r.name),
    });
  }, [currentPath, store]);

  const clean = currentPath.replace(/\/+$/, '') || '/';
  const isAdminRoute = clean === '/admin';

  let pageContent;
  if (clean === '/') {
    pageContent = <HomePage />;
  } else if (clean === '/imoveis') {
    pageContent = <CatalogPage />;
  } else if (clean.startsWith('/imovel/')) {
    pageContent = <PropertyDetailPage slug={clean.replace('/imovel/', '')} />;
  } else if (clean === '/regioes') {
    pageContent = <RegionsListPage />;
  } else if (clean.startsWith('/regioes/')) {
    pageContent = <RegionDetailPage slug={clean.replace('/regioes/', '')} />;
  } else if (clean === '/empreendimentos') {
    pageContent = <DevelopmentsListPage />;
  } else if (clean.startsWith('/empreendimento/')) {
    pageContent = <DevelopmentDetailPage slug={clean.replace('/empreendimento/', '')} />;
  } else if (clean === '/conteudos' || clean === '/blog') {
    pageContent = <BlogListPage />;
  } else if (clean.startsWith('/blog/')) {
    pageContent = <ArticleDetailPage slug={clean.replace('/blog/', '')} />;
  } else if (clean === '/relatorios') {
    pageContent = <ReportsPage />;
  } else if (clean === '/videos') {
    pageContent = <VideosPage />;
  } else if (clean === '/sobre') {
    pageContent = <AboutPage />;
  } else if (clean === '/equipe') {
    pageContent = <TeamPage />;
  } else if (clean === '/compradores') {
    pageContent = <BuyersPage />;
  } else if (clean === '/vendedores' || clean === '/anuncie-seu-imovel') {
    pageContent = <SellersPage />;
  } else if (clean === '/contato') {
    pageContent = <ContactPage />;
  } else if (clean === '/privacidade') {
    pageContent = <LegalPage mode="privacy" />;
  } else if (clean === '/termos') {
    pageContent = <LegalPage mode="terms" />;
  } else if (isAdminRoute) {
    pageContent = <AdminPage />;
  } else {
    pageContent = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {showIntro && !isAdminRoute && (
        <CinematicIntro
          brandName={store.settings.brandName}
          tagline={store.settings.tagline}
          onComplete={() => setShowIntro(false)}
        />
      )}
      {!isAdminRoute && <ScrollProgressBar />}
      {!isAdminRoute && <Header />}
      <main className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>{pageContent}</Suspense>
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && !showIntro && <FloatingWidgets />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <PlatformProvider>
          <AppRouter />
        </PlatformProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
