import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../../components/Toast';

export function ConsultaTitulo() {
  const navigate = useNavigate();
  const [searchType, setSearchType] = useState('nome'); // nome, categoria, ator
  const [searchValue, setSearchValue] = useState('');
  const [titulos, setTitulos] = useState([]);
  const [tituloSelecionado, setTituloSelecionado] = useState(null);
  const [quantidadeFitas, setQuantidadeFitas] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSearch = async () => {
    if (!searchValue.trim()) {
      setToast({ message: 'Por favor, preencha o campo de busca', type: 'error' });
      return;
    }

    setLoading(true);
    setTituloSelecionado(null);
    setQuantidadeFitas(null);

    try {
      let url = '';
      
      if (searchType === 'nome') {
        url = `http://127.0.0.1:8080/api/titulo/consultar/nome/${encodeURIComponent(searchValue)}`;
      } else if (searchType === 'categoria') {
        url = `http://127.0.0.1:8080/api/titulo/consultar/categoria/${encodeURIComponent(searchValue)}`;
      } else if (searchType === 'ator') {
        url = `http://127.0.0.1:8080/api/titulo/consultar/ator/nome/${encodeURIComponent(searchValue)}`;
      }

      const response = await fetch(url);
      
      if (!response.ok) {
        const errorText = await response.text();
        setToast({ message: errorText || 'Nenhum resultado encontrado', type: 'error' });
        setTitulos([]);
        return;
      }

      const data = await response.json();
      
      // Se for busca por nome, retorna um único título
      if (searchType === 'nome') {
        setTitulos([data]);
        handleSelectTitulo(data);
      } else {
        // Se for por categoria ou ator, retorna uma lista
        setTitulos(data);
        setToast({ message: `${data.length} título(s) encontrado(s)`, type: 'success' });
      }
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao realizar a busca', type: 'error' });
      setTitulos([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTitulo = async (titulo) => {
    setTituloSelecionado(titulo);
    
    // Buscar quantidade de fitas disponíveis
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/titulo/${titulo.id}/fitas-disponiveis`);
      if (response.ok) {
        const quantidade = await response.json();
        setQuantidadeFitas(quantidade);
      }
    } catch (err) {
      console.error('Erro ao buscar quantidade de fitas:', err);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Sidebar exclusiva desta tela (revertida) */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-950/95 backdrop-blur border-r border-gray-800 shadow-lg z-20">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-2xl font-bold tracking-wide text-white drop-shadow">
              Consulta
            </h1>
          </div>
          <nav className="flex-1 p-4">
            <button
              onClick={() => navigate('/ator')}
              className="w-full px-4 py-3 rounded-lg text-sm transition-all font-semibold text-white bg-blue-600 hover:bg-blue-700 ring-1 ring-blue-500"
            >
              MODO ADMIN
            </button>
          </nav>
          <div className="p-4 border-t border-gray-800">
            <p className="text-xs text-gray-500 text-center">© 2025 Locadora</p>
          </div>
        </div>
      </aside>

      {/* Conteúdo com deslocamento para a sidebar desta página */}
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8 pl-64">
        {/* Cabeçalho */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white"> Consulta de Títulos</h1>
          <p className="text-gray-400">Busque por nome, categoria ou ator</p>
        </div>

        {/* Formulário de Busca */}
        <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tipo de Busca */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tipo de Busca
              </label>
              <select
                value={searchType}
                onChange={(e) => {
                  setSearchType(e.target.value);
                  setSearchValue('');
                  setTitulos([]);
                  setTituloSelecionado(null);
                }}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="nome">Por Nome</option>
                <option value="categoria">Por Categoria</option>
                <option value="ator">Por Ator</option>
              </select>
            </div>

            {/* Campo de Busca */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {searchType === 'nome' && 'Nome do Título'}
                {searchType === 'categoria' && 'Categoria'}
                {searchType === 'ator' && 'Nome do Ator'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    searchType === 'nome' ? 'Digite o nome do título...' :
                    searchType === 'categoria' ? 'Digite a categoria...' :
                    'Digite o nome do ator...'
                  }
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white font-medium rounded-lg transition-colors"
                >
                  {loading ? 'Buscando...' : '🔍 Buscar'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de Resultados */}
        {titulos.length > 0 && (
          <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg overflow-hidden">
            <header className="px-6 py-4 border-b border-gray-800">
              <h2 className="text-xl font-bold text-white">
                {searchType === 'nome' ? 'Título Encontrado' : 'Títulos Encontrados'}
              </h2>
            </header>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {titulos.map((titulo) => (
                  <div
                    key={titulo.id}
                    onClick={() => handleSelectTitulo(titulo)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      tituloSelecionado?.id === titulo.id
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
                    }`}
                  >
                    <h3 className="font-bold text-white mb-2">{titulo.nome}</h3>
                    <p className="text-sm text-gray-400">Ano: {titulo.ano}</p>
                    <p className="text-sm text-gray-400">Categoria: {titulo.categoria}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Detalhes do Título Selecionado */}
        {tituloSelecionado && (
          <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg overflow-hidden">
            <header className="px-6 py-4 border-b border-gray-800">
              <h2 className="text-xl font-bold text-white">Detalhes do Título</h2>
            </header>
            <div className="p-6 space-y-6">
              {/* Informações Básicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Informações Gerais</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-400 text-sm">Nome:</span>
                      <p className="text-white font-medium">{tituloSelecionado.nome}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 text-sm">Ano:</span>
                      <p className="text-white font-medium">{tituloSelecionado.ano}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 text-sm">Categoria:</span>
                      <p className="text-white font-medium">{tituloSelecionado.categoria}</p>
                    </div>
                    {tituloSelecionado.diretor && (
                      <div>
                        <span className="text-gray-400 text-sm">Diretor:</span>
                        <p className="text-white font-medium">{tituloSelecionado.diretor.nome}</p>
                      </div>
                    )}
                    {tituloSelecionado.classe && (
                      <div>
                        <span className="text-gray-400 text-sm">Classe:</span>
                        <p className="text-white font-medium">{tituloSelecionado.classe.nome}</p>
                      </div>
                    )}
                    {quantidadeFitas !== null && (
                      <div>
                        <span className="text-gray-400 text-sm">Fitas Disponíveis:</span>
                        <p className="text-white font-medium text-2xl">{quantidadeFitas}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Atores</h3>
                  {tituloSelecionado.atores && tituloSelecionado.atores.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {tituloSelecionado.atores.map((ator) => (
                        <span
                          key={ator.id}
                          className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-sm text-gray-300"
                        >
                          {ator.nome}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">Nenhum ator cadastrado</p>
                  )}
                </div>
              </div>

              {/* Sinopse */}
              {tituloSelecionado.sinopse && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Sinopse</h3>
                  <p className="text-gray-300 leading-relaxed">{tituloSelecionado.sinopse}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
