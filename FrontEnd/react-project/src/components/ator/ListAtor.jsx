import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../Toast';

export function ListAtor() {
  const navigate = useNavigate();
  const { showToast, ToastComponent } = useToast();
  const [loading, setLoading] = useState(true);  // Estado para controlar o carregamento
  const [error, setError] = useState(null);  // Estado para controlar erros na requisição
  const [atores, setAtores] = useState([]);  // Inicializamos o estado como um array vazio  
  useEffect(() => {
    fetchAtores();  // Chamamos a função quando o componente for montado
  }, []); 

  const fetchAtores = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/ator'); // Substitua pela URL da sua API
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados');
      }
      const data = await response.json();  // Supondo que a resposta seja JSON
      setAtores(data);  // Atualizamos o estado com os dados recebidos
    } catch (err) {
      setError(err.message);  // Se houver erro, armazenamos a mensagem
    } finally {
      setLoading(false);  // Finaliza o carregamento
    }
  };

  const handleDelete = async (idAtor) => {
    if (!window.confirm('Tem certeza que deseja excluir este ator?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/ator/${idAtor}`, { method: 'DELETE' });
      
      if (!response.ok) {
        const errorText = await response.text();
        
        // Se for erro de relacionamento (status 500 com mensagem específica)
        if (errorText.includes('relacionado')) {
          showToast('Não é possível excluir este ator pois ele está relacionado a um ou mais títulos.', 'error');
        } else {
          showToast('Erro ao excluir ator.', 'error');
        }
        return;
      }
      
      showToast('Ator excluído com sucesso!', 'success');
      await fetchAtores();
    } catch (err) {
      console.error(err);
      showToast('Erro ao excluir ator.', 'error');
    }
  };

  const handleNavigate = (idAtor) => {
    navigate(`/editarAtor?id=${idAtor}`); 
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
      {ToastComponent}
      <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg overflow-hidden">
        <header className="px-6 py-4 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white">Lista de Atores</h2>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/70">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Id
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Nome
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {atores.map((ator) => (
                <tr key={ator.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {ator.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                    {ator.nome}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                    <button 
                      onClick={() => handleNavigate(ator.id)}
                      className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                    >
                      Editar
                    </button>
                    <button 
                      onClick={() => handleDelete(ator.id)}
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
    </>
  );
}
