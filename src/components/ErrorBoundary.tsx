import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Erro inesperado na interface.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-stone-200 bg-white p-8 space-y-4">
            <p className="text-xs tracking-widest uppercase text-[#B08836]">UP Seven Imóveis RJ</p>
            <h1 className="text-3xl font-serif text-[#0B192C]">Ocorreu uma interrupção temporária</h1>
            <p className="text-sm text-stone-600 leading-relaxed">
              Não foi possível concluir esta operação. Recarregue a página para restabelecer a visualização.
            </p>
            <p className="text-xs font-mono text-stone-400 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#0B192C] text-white text-xs tracking-wider uppercase hover:bg-[#132540] transition-colors"
            >
              Recarregar Plataforma
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
