import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export function FormClasse() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const handleInserir = async (data) => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/classe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          {
            nome: data.nomeClasse,
            valor: data.valor,
            prazo_devolucao: data.prazo_devolucao
          }),
      });

      if (!response.ok) {
        throw new Error('Falha ao Inserir FormClasse');
      }

      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditar = async (data) => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/classe/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          {
            nome: data.nomeClasse,
            valor: data.valor,
            prazo_devolucao: data.prazo_devolucao
          }),
      });

      if (!response.ok) {
        throw new Error('Falha ao Classe Ator');
      }

      navigate('/Classe');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg">
      <header className="px-6 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">
          {id ? "Editar" : "Inserir"} Classe
        </h1>
      </header>
      <form onSubmit={handleSubmit(id ? handleEditar : handleInserir)} className="p-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="nomeClasse" className="block text-sm font-medium text-gray-300">
            Nome:
          </label>
          <input
            type="text"
            name="nomeClasse"
            id="nomeClasse"
            placeholder="Coloque o nome da Classe"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("nomeClasse", { required: true })}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="valor" className="block text-sm font-medium text-gray-300">
            Valor:
          </label>
          <input
            type="number"
            name="valor"
            id="valor"
            step="0.01"
            min="0"
            placeholder="Coloque o valor (ex: 15.50)"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("valor", { required: true, min: 0 })}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="prazo_devolucao" className="block text-sm font-medium text-gray-300">
            Prazo Devolução (dias):
          </label>
          <input
            type="number"
            name="prazo_devolucao"
            id="prazo_devolucao"
            step="1"
            min="0"
            placeholder="Coloque o prazo de devolução em dias"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("prazo_devolucao", { required: true, min: 0 })}
          />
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
