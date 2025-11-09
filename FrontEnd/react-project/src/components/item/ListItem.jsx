import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function ListItem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [itens, setItens] = useState([]);

  useEffect(() => {
    fetchItens();
  }, []); 

  const fetchItens = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/item');
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados');
      }
      const data = await response.json();
      setItens(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/item/${id}`, { 
        method: 'DELETE' 
      });
      if (!response.ok) {
        throw new Error('Falha ao Excluir Item');
      }
      await fetchItens();
    } catch (err) {
      console.error(err);
    }
  };

  const handleNavigate = (id) => {
    navigate(`/editarItem?id=${id}`); 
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
    <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg overflow-hidden">
      <header className="px-6 py-4 border-b border-gray-800">
        <h2 className="text-xl font-bold text-white">Lista de Itens</h2>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800/70">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Id
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nº Série
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Data Aquisição
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Título
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {itens.map((item) => (
              <tr key={item.id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {item.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                  {item.numSerie}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {formatDate(item.datAquisicao)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {item.tipoItem}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {item.idTitulo?.nome || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                  <button 
                    onClick={() => handleNavigate(item.id)}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
