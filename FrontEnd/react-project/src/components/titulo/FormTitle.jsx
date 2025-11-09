import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export function FormTitle() {
  const { register, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  
  const [diretores, setDiretores] = useState([]);
  const [classes, setClasses] = useState([]);
  const [atores, setAtores] = useState([]);
  const [atoresSelecionados, setAtoresSelecionados] = useState([]);

  useEffect(() => {
    fetchDiretores();
    fetchClasses();
    fetchAtores();
    if (id) {
      fetchTitulo();
    }
  }, [id]);

  const fetchDiretores = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/diretor');
      if (response.ok) {
        const data = await response.json();
        setDiretores(data);
      }
    } catch (err) {
      console.error('Erro ao buscar diretores:', err);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/classe');
      if (response.ok) {
        const data = await response.json();
        setClasses(data);
      }
    } catch (err) {
      console.error('Erro ao buscar classes:', err);
    }
  };

  const fetchAtores = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/ator');
      if (response.ok) {
        const data = await response.json();
        setAtores(data);
      }
    } catch (err) {
      console.error('Erro ao buscar atores:', err);
    }
  };

  const fetchTitulo = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/titulo/${id}`);
      if (response.ok) {
        const data = await response.json();
        setValue('nomeTitulo', data.nome);
        setValue('ano', data.ano);
        setValue('sinopse', data.sinopse);
        setValue('categoria', data.categoria);
        setValue('diretor', data.diretor?.id || '');
        setValue('classe', data.classe?.id || '');
        setAtoresSelecionados(data.atores?.map(a => a.id) || []);
      }
    } catch (err) {
      console.error('Erro ao buscar título:', err);
    }
  };

  const handleAtorChange = (atorId) => {
    setAtoresSelecionados(prev => {
      if (prev.includes(atorId)) {
        return prev.filter(id => id !== atorId);
      } else {
        return [...prev, atorId];
      }
    });
  };

  const handleInserir = async (data) => {
    try {
      const payload = {
        nome: data.nomeTitulo,
        ano: parseInt(data.ano),
        sinopse: data.sinopse,
        categoria: data.categoria,
        diretor: data.diretor ? { id: parseInt(data.diretor) } : null,
        classe: data.classe ? { id: parseInt(data.classe) } : null,
        atores: atoresSelecionados.map(id => ({ id }))
      };

      const response = await fetch('http://127.0.0.1:8080/api/titulo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao Inserir Título');
      }

      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditar = async (data) => {
    try {
      const payload = {
        nome: data.nomeTitulo,
        ano: parseInt(data.ano),
        sinopse: data.sinopse,
        categoria: data.categoria,
        diretor: data.diretor ? { id: parseInt(data.diretor) } : null,
        classe: data.classe ? { id: parseInt(data.classe) } : null,
        atores: atoresSelecionados.map(id => ({ id }))
      };

      const response = await fetch(`http://127.0.0.1:8080/api/titulo/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao Editar Título');
      }

      navigate('/titulo');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-lg shadow-lg">
      <header className="px-6 py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">
          {id ? "Editar" : "Inserir"} Título
        </h1>
      </header>
      <form onSubmit={handleSubmit(id ? handleEditar : handleInserir)} className="p-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="nomeTitulo" className="block text-sm font-medium text-gray-300">
            Nome:
          </label>
          <input
            type="text"
            name="nomeTitulo"
            id="nomeTitulo"
            placeholder="Coloque o nome do Título"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("nomeTitulo", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="ano" className="block text-sm font-medium text-gray-300">
            Ano:
          </label>
          <input
            type="number"
            name="ano"
            id="ano"
            placeholder="Ano de lançamento"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("ano", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="sinopse" className="block text-sm font-medium text-gray-300">
            Sinopse:
          </label>
          <textarea
            name="sinopse"
            id="sinopse"
            placeholder="Sinopse do título"
            rows="4"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("sinopse", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="categoria" className="block text-sm font-medium text-gray-300">
            Categoria:
          </label>
          <input
            type="text"
            name="categoria"
            id="categoria"
            placeholder="Categoria do título"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("categoria", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="diretor" className="block text-sm font-medium text-gray-300">
            Diretor:
          </label>
          <select
            name="diretor"
            id="diretor"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("diretor")}
          >
            <option value="">Selecione um diretor</option>
            {diretores.map((diretor) => (
              <option key={diretor.id} value={diretor.id}>
                {diretor.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="classe" className="block text-sm font-medium text-gray-300">
            Classe:
          </label>
          <select
            name="classe"
            id="classe"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("classe")}
          >
            <option value="">Selecione uma classe</option>
            {classes.map((classe) => (
              <option key={classe.id} value={classe.id}>
                {classe.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            Atores:
          </label>
          <div className="max-h-40 overflow-y-auto bg-gray-800 border border-gray-700 rounded-md p-3 space-y-2">
            {atores.map((ator) => (
              <label key={ator.id} className="flex items-center space-x-2 cursor-pointer hover:bg-gray-700/50 p-2 rounded">
                <input
                  type="checkbox"
                  checked={atoresSelecionados.includes(ator.id)}
                  onChange={() => handleAtorChange(ator.id)}
                  className="form-checkbox h-4 w-4 text-gray-600 bg-gray-700 border-gray-600 rounded focus:ring-gray-600"
                />
                <span className="text-sm text-gray-300">{ator.nome}</span>
              </label>
            ))}
          </div>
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
