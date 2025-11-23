import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Toast } from '../Toast';

export function FormEditarLocacao() {
  const { register, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [toast, setToast] = useState(null);
  const [locacao, setLocacao] = useState(null);

  React.useEffect(() => {
    if (id) {
      fetchLocacao();
    }
  }, [id]);

  const fetchLocacao = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/locacao/${id}`);
      if (response.ok) {
        const data = await response.json();
        setLocacao(data);
        setValue('valorCobrado', data.valorCobrado);
        setValue('dtDevolucaoPrevista', data.dtDevolucaoPrevista);
        setValue('dtLocacao', data.dtLocacao);
      }
    } catch (err) {
      console.error('Erro ao buscar locação:', err);
      setToast({ message: 'Erro ao carregar locação', type: 'error' });
    }
  };

  const handleEditar = async (data) => {
    try {
      const payload = {
        valorCobrado: parseFloat(data.valorCobrado),
        dtDevolucaoPrevista: data.dtDevolucaoPrevista,
        dtLocacao: data.dtLocacao
      };

      const response = await fetch(`http://127.0.0.1:8080/api/locacao/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Falha ao Editar Locação');
      }

      setToast({ message: 'Locação editada com sucesso!', type: 'success' });
      setTimeout(() => navigate('/locacao'), 1500);
    } catch (err) {
      console.error(err);
      setToast({ message: err.message || 'Erro ao editar locação', type: 'error' });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  if (!locacao) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg p-8">
            <div className="flex items-center justify-center">
              <div className="text-gray-300">Carregando...</div>
            </div>
          </div>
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
      <div className="min-h-screen bg-gray-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg">
            <header className="px-6 py-4 border-b border-gray-800">
              <h1 className="text-xl font-bold text-white">
                Editar Locação #{id}
              </h1>
            </header>

            {/* Informações da Locação */}
            <div className="px-6 py-4 bg-gray-800/30 border-b border-gray-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Cliente: </span>
                  <span className="text-white font-medium">{locacao.idCliente?.nome || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-400">Item (Nº Série): </span>
                  <span className="text-white font-medium">{locacao.idItem?.numSerie || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-400">Status: </span>
                  {locacao.dtDevolucaoEfetiva ? (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-900/50 text-green-300 ring-1 ring-green-700">
                      Devolvido em {formatDate(locacao.dtDevolucaoEfetiva)}
                    </span>
                  ) : (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-900/50 text-yellow-300 ring-1 ring-yellow-700">
                      Em Aberto
                    </span>
                  )}
                </div>
                <div>
                  <span className="text-gray-400">Multa Cobrada: </span>
                  <span className="text-white font-medium">R$ {locacao.multaCobrada.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit(handleEditar)} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="dtLocacao" className="block text-sm font-medium text-gray-300">
                    Data de Locação:
                  </label>
                  <input
                    type="date"
                    name="dtLocacao"
                    id="dtLocacao"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
                    {...register("dtLocacao", { required: true })}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="valorCobrado" className="block text-sm font-medium text-gray-300">
                    Valor da Locação:
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="valorCobrado"
                    id="valorCobrado"
                    placeholder="Valor da locação"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
                    {...register("valorCobrado", { required: true })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="dtDevolucaoPrevista" className="block text-sm font-medium text-gray-300">
                  Data de Devolução Prevista:
                </label>
                <input
                  type="date"
                  name="dtDevolucaoPrevista"
                  id="dtDevolucaoPrevista"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
                  {...register("dtDevolucaoPrevista", { required: true })}
                />
              </div>

              {locacao.dtDevolucaoEfetiva && (
                <div className="p-4 bg-yellow-900/20 border border-yellow-800 rounded-md">
                  <p className="text-yellow-300 text-sm">
                    ⚠️ <strong>Atenção:</strong> Esta locação já foi devolvida. Alterações podem impactar os registros financeiros.
                  </p>
                </div>
              )}

              <div className="flex space-x-2">
                <button 
                  type="submit"
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                  Salvar Alterações
                </button>
                <button 
                  type="button"
                  onClick={() => navigate('/locacao')}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
