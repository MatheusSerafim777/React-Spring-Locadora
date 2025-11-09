import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../Toast';

export function ListClasse() {
  const navigate = useNavigate();
  const { showToast, ToastComponent } = useToast();
  const [loading, setLoading] = useState(true);  // Estado para controlar o carregamento
  const [error, setError] = useState(null);  // Estado para controlar erros na requisição
  const [classes, setClasses] = useState([]);  // Inicializamos o estado como um array vazio  
  
  // Função para formatar valor em moeda brasileira
  const formatCurrency = (value) => {
    return Number(value).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };
  
  useEffect(() => {
    fetchClasse();  // Chamamos a função quando o componente for montado
  }, []); 

  const fetchClasse = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/classe'); // Substitua pela URL da sua API
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados');
      }
      const data = await response.json();  // Supondo que a resposta seja JSON
      setClasses(data);  // Atualizamos o estado com os dados recebidos
    } catch (err) {
      setError(err.message);  // Se houver erro, armazenamos a mensagem
    } finally {
      setLoading(false);  // Finaliza o carregamento
    }
  };

  const handleDelete = async (idClasse) => {
    if (!window.confirm('Tem certeza que deseja excluir esta classe?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/classe/${idClasse}`, { method: 'DELETE' });
      
      if (!response.ok) {
        const errorText = await response.text();
        
        // Se for erro de relacionamento (status 500 com mensagem específica)
        if (errorText.includes('relacionado') || errorText.includes('relacionada')) {
          showToast('Não é possível excluir esta classe pois ela está relacionada a um ou mais títulos.', 'error');
        } else {
          showToast('Erro ao excluir classe.', 'error');
        }
        return;
      }
      
      showToast('Classe excluída com sucesso!', 'success');
      await fetchClasse();
    } catch (err) {
      console.error(err);
      showToast('Erro ao excluir classe.', 'error');
    }
  };

  const handleNavigate = (idAtor) => {
    navigate(`/editarClasse?id=${idAtor}`); 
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
        <h2 className="text-xl font-bold text-white">Lista de Classes</h2>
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
                Valor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Prazo Devolução
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {classes.map((classe) => (
              <tr key={classe.id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {classe.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                  {classe.nome}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400 font-medium">
                  R$ {formatCurrency(classe.valor)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-400">
                  {classe.prazo_devolucao} dias
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                  <button 
                    onClick={() => handleNavigate(classe.id)}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(classe.id)}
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
