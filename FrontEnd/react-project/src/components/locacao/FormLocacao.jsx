import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Toast } from '../Toast';

export function FormLocacao() {
  const { register, handleSubmit, setValue, watch } = useForm();
  const [toast, setToast] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [itens, setItens] = useState([]);
  const [valorCalculado, setValorCalculado] = useState(0);
  const [dataPrevistaCalculada, setDataPrevistaCalculada] = useState('');

  const itemSelecionado = watch('idItem');

  useEffect(() => {
    fetchClientes();
    fetchItens();
  }, []);

  useEffect(() => {
    if (itemSelecionado) {
      calcularValorEDataPrevista(itemSelecionado);
    }
  }, [itemSelecionado]);

  const fetchClientes = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/cliente/socios');
      if (response.ok) {
        const data = await response.json();
        // Filtrar apenas clientes ativos
        const clientesAtivos = data.filter(cliente => cliente.estaAtivo);
        setClientes(clientesAtivos);
      }
    } catch (err) {
      console.error('Erro ao buscar clientes:', err);
    }
  };

  const fetchItens = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/item');
      if (response.ok) {
        const data = await response.json();
        setItens(data);
      }
    } catch (err) {
      console.error('Erro ao buscar itens:', err);
    }
  };

  const calcularValorEDataPrevista = async (itemId) => {
    try {
      const item = itens.find(i => i.id === parseInt(itemId));
      if (item && item.idTitulo && item.idTitulo.classe) {
        const valor = item.idTitulo.classe.valor;
        const prazo = item.idTitulo.classe.prazo_devolucao;
        
        setValorCalculado(valor);
        setValue('valorCobrado', valor);

        // Calcular data prevista
        const hoje = new Date();
        const dataPrevista = new Date(hoje);
        dataPrevista.setDate(dataPrevista.getDate() + prazo);
        
        const dataFormatada = dataPrevista.toISOString().split('T')[0];
        setDataPrevistaCalculada(dataFormatada);
        setValue('dtDevolucaoPrevista', dataFormatada);
      }
    } catch (err) {
      console.error('Erro ao calcular valores:', err);
    }
  };

  const handleInserir = async (data) => {
    try {
      const payload = {
        idCliente: { 
          id: parseInt(data.idCliente),
          tipo: "socio" // Sempre será sócio pois só sócios podem fazer locação
        },
        idItem: { id: parseInt(data.idItem) },
        valorCobrado: parseFloat(data.valorCobrado) || valorCalculado,
        dtDevolucaoPrevista: data.dtDevolucaoPrevista || dataPrevistaCalculada
      };

      const response = await fetch('http://127.0.0.1:8080/api/locacao', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Falha ao Efetuar Locação');
      }

      setToast({ message: 'Locação efetuada com sucesso!', type: 'success' });
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      console.error(err);
      setToast({ message: err.message || 'Erro ao efetuar locação', type: 'error' });
    }
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg">
        <header className="px-6 py-4 border-b border-gray-800">
          <h1 className="text-xl font-bold text-white">
            Efetuar Nova Locação
          </h1>
        </header>
        <form onSubmit={handleSubmit(handleInserir)} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="idCliente" className="block text-sm font-medium text-gray-300">
                Cliente (Sócio):
              </label>
              <select
                name="idCliente"
                id="idCliente"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
                {...register("idCliente", { required: true })}
              >
                <option value="">Selecione um cliente</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nome} - {cliente.cpf}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="idItem" className="block text-sm font-medium text-gray-300">
                Item:
              </label>
              <select
                name="idItem"
                id="idItem"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
                {...register("idItem", { required: true })}
              >
                <option value="">Selecione um item</option>
                {itens.map((item) => (
                  <option key={item.id} value={item.id}>
                    Nº Série: {item.numSerie} - {item.idTitulo?.nome || 'Sem título'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="valorCobrado" className="block text-sm font-medium text-gray-300">
                Valor da Locação:
              </label>
              <input
                type="number"
                step="0.01"
                name="valorCobrado"
                id="valorCobrado"
                placeholder="Valor calculado automaticamente"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
                {...register("valorCobrado")}
              />
              {valorCalculado > 0 && (
                <p className="text-xs text-gray-400">
                  Valor sugerido: R$ {valorCalculado.toFixed(2)}
                </p>
              )}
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
                {...register("dtDevolucaoPrevista")}
              />
              {dataPrevistaCalculada && (
                <p className="text-xs text-gray-400">
                  Data sugerida: {new Date(dataPrevistaCalculada).toLocaleDateString('pt-BR')}
                </p>
              )}
            </div>
          </div>

          <button 
            type="submit"
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Efetuar Locação
          </button>
        </form>
      </div>
    </>
  );
}
