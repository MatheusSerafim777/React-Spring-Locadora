import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export function FormItem() {
  const { register, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  
  const [titulos, setTitulos] = useState([]);

  useEffect(() => {
    fetchTitulos();
    if (id) {
      fetchItem();
    }
  }, [id]);

  const fetchTitulos = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/titulo');
      if (response.ok) {
        const data = await response.json();
        setTitulos(data);
      }
    } catch (err) {
      console.error('Erro ao buscar títulos:', err);
    }
  };

  const fetchItem = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/item/${id}`);
      if (response.ok) {
        const data = await response.json();
        setValue('numSerie', data.numSerie);
        setValue('datAquisicao', data.datAquisicao);
        setValue('tipoItem', data.tipoItem);
        setValue('idTitulo', data.idTitulo?.id || '');
      }
    } catch (err) {
      console.error('Erro ao buscar item:', err);
    }
  };

  const handleInserir = async (data) => {
    try {
      const payload = {
        numSerie: parseInt(data.numSerie),
        datAquisicao: data.datAquisicao,
        tipoItem: data.tipoItem,
        idTitulo: data.idTitulo ? { id: parseInt(data.idTitulo) } : null
      };

      const response = await fetch('http://127.0.0.1:8080/api/item', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao Inserir Item');
      }

      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditar = async (data) => {
    try {
      const payload = {
        numSerie: parseInt(data.numSerie),
        datAquisicao: data.datAquisicao,
        tipoItem: data.tipoItem,
        idTitulo: data.idTitulo ? { id: parseInt(data.idTitulo) } : null
      };

      const response = await fetch(`http://127.0.0.1:8080/api/item/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao Editar Item');
      }

      navigate('/item');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg">
      <header className="px-6 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">
          {id ? "Editar" : "Inserir"} Item
        </h1>
      </header>
      <form onSubmit={handleSubmit(id ? handleEditar : handleInserir)} className="p-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="numSerie" className="block text-sm font-medium text-gray-300">
            Número de Série:
          </label>
          <input
            type="number"
            name="numSerie"
            id="numSerie"
            placeholder="Número de série do item"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("numSerie", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="datAquisicao" className="block text-sm font-medium text-gray-300">
            Data de Aquisição:
          </label>
          <input
            type="date"
            name="datAquisicao"
            id="datAquisicao"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("datAquisicao", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="tipoItem" className="block text-sm font-medium text-gray-300">
            Tipo do Item:
          </label>
          <input
            type="text"
            name="tipoItem"
            id="tipoItem"
            placeholder="Tipo do item (DVD, Blu-ray, etc.)"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("tipoItem", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="idTitulo" className="block text-sm font-medium text-gray-300">
            Título:
          </label>
          <select
            name="idTitulo"
            id="idTitulo"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("idTitulo")}
          >
            <option value="">Selecione um título</option>
            {titulos.map((titulo) => (
              <option key={titulo.id} value={titulo.id}>
                {titulo.nome} ({titulo.ano})
              </option>
            ))}
          </select>
        </div>

        <button 
          type="submit"
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
