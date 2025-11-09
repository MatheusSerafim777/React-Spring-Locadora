import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../Toast';

export function ListDependente() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dependentes, setDependentes] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchDependentes();
  }, []); 

  const fetchDependentes = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/cliente/dependentes');
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados');
      }
      const data = await response.json();
      setDependentes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este dependente?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/cliente/${id}`, { 
        method: 'DELETE' 
      });
      if (!response.ok) {
        setToast({ message: 'Erro ao excluir dependente.', type: 'error' });
        return;
      }
      setToast({ message: 'Dependente excluído com sucesso!', type: 'success' });
      await fetchDependentes();
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao excluir dependente.', type: 'error' });
    }
  };

  const handleNavigate = (id) => {
    navigate(`/editarDependente?id=${id}`); 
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
      <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg overflow-hidden">
      <header className="px-6 py-4 border-b border-gray-800">
        <h2 className="text-xl font-bold text-white">Lista de Dependentes</h2>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800/70">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nº Inscrição
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Nome
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Data Nascimento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Sexo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Sócio Responsável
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
            {dependentes.map((dependente) => (
              <tr key={dependente.id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {dependente.numInscricao}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                  {dependente.nome}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {formatDate(dependente.dtNascimento)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {dependente.sexo === 'M' ? 'Masculino' : dependente.sexo === 'F' ? 'Feminino' : 'Outro'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {dependente.socio?.nome || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    dependente.estaAtivo 
                      ? 'bg-green-900/50 text-green-300 ring-1 ring-green-700' 
                      : 'bg-red-900/50 text-red-300 ring-1 ring-red-700'
                  }`}>
                    {dependente.estaAtivo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                  <button 
                    onClick={() => handleNavigate(dependente.id)}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(dependente.id)}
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
