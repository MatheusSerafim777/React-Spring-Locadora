import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../Toast';

export function ListLocacao() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [locacoes, setLocacoes] = useState([]);
  const [toast, setToast] = useState(null);
  const [numSerieDevolucao, setNumSerieDevolucao] = useState('');
  const [showDevolucaoModal, setShowDevolucaoModal] = useState(false);
  const [locacaoSelecionada, setLocacaoSelecionada] = useState(null);

  useEffect(() => {
    fetchLocacoes();
  }, []);

  const fetchLocacoes = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/locacao');
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados');
      }
      const data = await response.json();
      setLocacoes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja cancelar esta locação?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/locacao/${id}`, { 
        method: 'DELETE' 
      });
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Falha ao Cancelar Locação');
      }
      setToast({ message: 'Locação cancelada com sucesso!', type: 'success' });
      await fetchLocacoes();
    } catch (err) {
      console.error(err);
      setToast({ message: err.message || 'Erro ao cancelar locação', type: 'error' });
    }
  };

  const handleDevolucao = async () => {
    if (!numSerieDevolucao) {
      setToast({ message: 'Informe o número de série do item', type: 'error' });
      return;
    }

    try {
      const response = await fetch(`http://127.0.0.1:8080/api/locacao/devolucao/numserie/${numSerieDevolucao}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Falha ao Efetuar Devolução');
      }

      const data = await response.json();
      
      let mensagem = 'Devolução efetuada com sucesso!';
      if (data.multaCobrada > 0) {
        mensagem += ` Multa aplicada: R$ ${data.multaCobrada.toFixed(2)}`;
      }
      
      setToast({ message: mensagem, type: 'success' });
      setNumSerieDevolucao('');
      setShowDevolucaoModal(false);
      await fetchLocacoes();
    } catch (err) {
      console.error(err);
      setToast({ message: err.message || 'Erro ao efetuar devolução', type: 'error' });
    }
  };

  const calcularValorTotal = (locacao) => {
    return (locacao.valorCobrado + locacao.multaCobrada).toFixed(2);
  };

  const verificarAtraso = (locacao) => {
    if (locacao.dtDevolucaoEfetiva) return false;
    const hoje = new Date();
    const dataPrevista = new Date(locacao.dtDevolucaoPrevista);
    return hoje > dataPrevista;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-center">
          <div className="text-gray-300">Carregando...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900/50 backdrop-blur border border-red-800 rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-center">
          <div className="text-red-400">Erro: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Modal de Devolução */}
      {showDevolucaoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-lg shadow-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-white mb-4">Efetuar Devolução</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="numSerie" className="block text-sm font-medium text-gray-300 mb-2">
                  Número de Série do Item:
                </label>
                <input
                  type="number"
                  id="numSerie"
                  value={numSerieDevolucao}
                  onChange={(e) => setNumSerieDevolucao(e.target.value)}
                  placeholder="Digite o número de série"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={handleDevolucao}
                  className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors"
                >
                  Confirmar Devolução
                </button>
                <button
                  onClick={() => {
                    setShowDevolucaoModal(false);
                    setNumSerieDevolucao('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg overflow-hidden">
        <header className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Lista de Locações</h2>
          <button
            onClick={() => setShowDevolucaoModal(true)}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            Efetuar Devolução
          </button>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/70">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Item (Nº Série)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Data Locação
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Data Prev. Devolução
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Data Devolução
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Valor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Multa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {locacoes.map((locacao) => (
                <tr key={locacao.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {locacao.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                    {locacao.idCliente?.nome || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {locacao.idItem?.numSerie || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {formatDate(locacao.dtLocacao)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {formatDate(locacao.dtDevolucaoPrevista)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {formatDate(locacao.dtDevolucaoEfetiva)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    R$ {locacao.valorCobrado.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    R$ {locacao.multaCobrada.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                    R$ {calcularValorTotal(locacao)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {locacao.dtDevolucaoEfetiva ? (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-900/50 text-green-300 ring-1 ring-green-700">
                        Devolvido
                      </span>
                    ) : verificarAtraso(locacao) ? (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-900/50 text-red-300 ring-1 ring-red-700">
                        Em Atraso
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-900/50 text-yellow-300 ring-1 ring-yellow-700">
                        Em Aberto
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {!locacao.dtDevolucaoEfetiva && (
                      <div className="flex flex-col space-y-2">
                        <button 
                          onClick={() => navigate(`/editarLocacao?id=${locacao.id}`)}
                          className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                        >
                          Editar
                        </button>
                        <button 
                          onClick={() => handleDelete(locacao.id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-red-600"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
