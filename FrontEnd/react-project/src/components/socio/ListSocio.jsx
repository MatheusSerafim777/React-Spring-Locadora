import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../Toast';

export function ListSocio() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socios, setSocios] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchSocios();
  }, []); 

  const fetchSocios = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/cliente/socios');
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados');
      }
      const data = await response.json();
      setSocios(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este sócio?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/cliente/${id}`, { 
        method: 'DELETE' 
      });
      if (!response.ok) {
        throw new Error('Falha ao Excluir Sócio');
      }
      setToast({ message: 'Sócio excluído com sucesso!', type: 'success' });
      await fetchSocios();
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao excluir sócio', type: 'error' });
    }
  };

  const handleNavigate = (id) => {
    navigate(`/editarSocio?id=${id}`); 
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
        <h2 className="text-xl font-bold text-white">Lista de Sócios</h2>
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
                CPF
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Telefone
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Data Nascimento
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
            {socios.map((socio) => (
              <tr key={socio.id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {socio.numInscricao}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                  {socio.nome}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {socio.cpf}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {socio.telefone}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {formatDate(socio.dtNascimento)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    socio.estaAtivo 
                      ? 'bg-green-900/50 text-green-300 ring-1 ring-green-700' 
                      : 'bg-red-900/50 text-red-300 ring-1 ring-red-700'
                  }`}>
                    {socio.estaAtivo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                  <button 
                    onClick={() => handleNavigate(socio.id)}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(socio.id)}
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
