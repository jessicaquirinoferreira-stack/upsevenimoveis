import { useState } from 'react';
import { ArrowUpRight, Play, BarChart3, ArrowLeft } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SafeImage } from '../components/SafeImage';

export function BlogListPage() {
  const { store, navigate } = usePlatform();
  const [cat, setCat] = useState('Todas');
  const categories = ['Todas', ...Array.from(new Set(store.articles.map((a) => a.category)))];

  const list = store.articles.filter((a) => a.published && (cat === 'Todas' || a.category === cat));

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Conteúdos & Blog</p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C] mt-2">
              Inteligência e Estratégia Imobiliária
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium border transition-colors ${
                  cat === c ? 'bg-[#0B192C] text-white border-[#0B192C]' : 'bg-white text-stone-700 border-stone-300 hover:border-[#0B192C]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((art) => (
            <article
              key={art.id}
              onClick={() => navigate(`/blog/${art.slug}`)}
              className="bg-white border border-stone-200 rounded-2xl cursor-pointer group flex flex-col overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-56 overflow-hidden">
                <SafeImage
                  src={art.coverImage}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-stone-500">
                    <span className="text-[#B08836] uppercase tracking-wider font-medium">{art.category}</span>
                    <span className="mx-2">·</span>
                    <span>{art.publishedAt}</span>
                  </p>
                  <h2 className="font-serif text-2xl text-[#0B192C]">{art.title}</h2>
                  <p className="text-sm text-stone-600">{art.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-[#0B192C]">
                  Ler completo <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ArticleDetailPage({ slug }: { slug: string }) {
  const { store, navigate } = usePlatform();
  const article = store.articles.find((a) => a.slug === slug);

  if (!article) return <BlogListPage />;

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <article className="max-w-3xl mx-auto px-6 space-y-8">
        <button
          type="button"
          onClick={() => navigate('/conteudos')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 bg-white text-xs uppercase tracking-widest text-[#0B192C] hover:border-[#0B192C] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para conteúdos
        </button>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <p className="text-xs uppercase tracking-widest text-[#B08836]">
            {article.category} · {article.publishedAt}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C] leading-tight">
            {article.title}
          </h1>
          <p className="text-sm text-stone-500">Por {article.author}</p>
        </header>

        <div className="h-80 md:h-[420px] rounded-2xl overflow-hidden bg-stone-200 shadow-lg">
          <SafeImage src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="text-base md:text-lg text-stone-700 leading-[1.8] space-y-5 whitespace-pre-line">
          {article.content}
        </div>
      </article>
    </div>
  );
}

export function ReportsPage() {
  const { store } = usePlatform();

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Inteligência de Mercado</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">Relatórios & Análises</h1>
          <p className="text-base text-stone-600">
            Dados publicados com fonte e data de referência identificadas para apoiar decisões patrimoniais.
          </p>
        </div>

        {store.marketReports.map((rep) => (
          <section key={rep.id} className="bg-white border border-stone-200 rounded-2xl p-8 md:p-10 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B08836]">
                  <BarChart3 className="w-4 h-4" />
                  <span>{rep.region}</span>
                </div>
                <h2 className="font-serif text-3xl text-[#0B192C] mt-1">{rep.title}</h2>
              </div>
              <p className="text-base font-semibold text-[#0B192C] tabular-nums">{rep.headlineMetric}</p>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">{rep.summary}</p>

            {rep.metrics.length > 0 && (
              <div className="overflow-x-auto border border-stone-200 rounded-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#0B192C] text-white text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Logradouro</th>
                      <th className="px-5 py-3.5 text-right">R$/m² Médio</th>
                      <th className="px-5 py-3.5 text-right">Máximo Ofertado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 tabular-nums">
                    {rep.metrics.map((m) => (
                      <tr key={m.street}>
                        <td className="px-5 py-3 font-medium text-[#0B192C]">{m.street}</td>
                        <td className="px-5 py-3 text-right">{m.avgPricePerSqm}</td>
                        <td className="px-5 py-3 text-right font-semibold text-[#B08836]">{m.peakPricePerSqm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="text-xs text-stone-500 flex flex-wrap gap-6 pt-2">
              <span>Fonte: {rep.source}</span>
              <span>Data de referência: {rep.referenceDate}</span>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function VideosPage() {
  const { store } = usePlatform();

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B08836]">Biblioteca Audiovisual</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#0B192C]">Vídeos, Tours e Reels</h1>
          <p className="text-base text-stone-600">
            Apresentações institucionais, tours imobiliários e conteúdos gravados pela equipe UP Seven.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {store.videos.map((v) => (
            <a
              key={v.id}
              href={v.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-stone-200 rounded-2xl group overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <SafeImage
                  src={v.thumbnail}
                  alt={v.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full flex items-center justify-center bg-[#0B192C]/90 text-[#C89D46] group-hover:scale-110 transition-transform shadow-lg">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#0B192C]/90 text-white text-xs font-mono">
                  {v.duration}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#B08836]">{v.category}</p>
                <h2 className="font-serif text-2xl text-[#0B192C]">{v.title}</h2>
                <p className="text-sm text-stone-600">{v.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
