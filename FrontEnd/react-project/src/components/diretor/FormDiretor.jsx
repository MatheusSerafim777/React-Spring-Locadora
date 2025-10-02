import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export function FormDiretor() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

    const handleInserir = async (data) => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/diretor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nome: data.nomeDiretor }), 
      });

      if (!response.ok) {
        throw new Error('Falha ao Inserir Diretor');
      }

      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditar = async (data) => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/diretor/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nome: data.nomeDiretor }), 
      });

      if (!response.ok) {
        throw new Error('Falha ao Editar Diretor');
      }

      navigate('/diretor');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg">
      <header className="px-6 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">
          {id ? "Editar" : "Inserir"} Diretor
        </h1>
      </header>
      <form onSubmit={handleSubmit(id ? handleEditar : handleInserir)} className="p-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="nomeDiretor" className="block text-sm font-medium text-gray-300">
            Nome:
          </label>
          <input
            type="text"
            name="nomeDiretor"
            id="nomeDiretor"
            placeholder="Coloque o nome do Diretor"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("nomeDiretor", { required: true })}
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
