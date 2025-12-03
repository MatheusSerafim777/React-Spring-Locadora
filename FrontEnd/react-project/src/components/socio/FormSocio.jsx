import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Toast } from '../Toast';

export function FormSocio() {
  const { register, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [toast, setToast] = useState(null);

  React.useEffect(() => {
    if (id) {
      fetchSocio();
    }
  }, [id]);

  const fetchSocio = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/cliente/${id}`);
      if (response.ok) {
        const data = await response.json();
        setValue('numInscricao', data.numInscricao);
        setValue('nome', data.nome);
        setValue('dtNascimento', data.dtNascimento);
        setValue('sexo', data.sexo);
        setValue('estaAtivo', data.estaAtivo);
        setValue('cpf', data.cpf);
        setValue('endereco', data.endereco);
        setValue('telefone', data.telefone);
      }
    } catch (err) {
      console.error('Erro ao buscar sócio:', err);
    }
  };

  const handleInserir = async (data) => {
    try {
      const payload = {
        tipo: "socio",
        numInscricao: parseInt(data.numInscricao),
        nome: data.nome,
        dtNascimento: data.dtNascimento,
        sexo: data.sexo,
        // Status não é enviado - será definido como true no backend
        cpf: data.cpf,
        endereco: data.endereco,
        telefone: data.telefone
      };

      const response = await fetch('http://127.0.0.1:8080/api/cliente/socio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao Inserir Sócio');
      }

      setToast({ message: 'Sócio cadastrado com sucesso!', type: 'success' });
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao inserir sócio', type: 'error' });
    }
  };

  const handleEditar = async (data) => {
    try {
      const payload = {
        tipo: "socio",
        numInscricao: parseInt(data.numInscricao),
        nome: data.nome,
        dtNascimento: data.dtNascimento,
        sexo: data.sexo,
        estaAtivo: data.estaAtivo === 'true',
        cpf: data.cpf,
        endereco: data.endereco,
        telefone: data.telefone
      };

      const response = await fetch(`http://127.0.0.1:8080/api/cliente/socio/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao Editar Sócio');
      }

      setToast({ message: 'Sócio editado com sucesso!', type: 'success' });
      setTimeout(() => navigate('/socio'), 1500);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao editar sócio', type: 'error' });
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
          {id ? "Editar" : "Cadastrar"} Sócio
        </h1>
      </header>
      <form onSubmit={handleSubmit(id ? handleEditar : handleInserir)} className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="numInscricao" className="block text-sm font-medium text-gray-300">
              Número de Inscrição:
            </label>
            <input
              type="number"
              name="numInscricao"
              id="numInscricao"
              placeholder="Número de inscrição"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("numInscricao", { required: true })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="nome" className="block text-sm font-medium text-gray-300">
              Nome Completo:
            </label>
            <input
              type="text"
              name="nome"
              id="nome"
              placeholder="Nome completo do sócio"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("nome", { required: true })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="cpf" className="block text-sm font-medium text-gray-300">
              CPF:
            </label>
            <input
              type="text"
              name="cpf"
              id="cpf"
              placeholder="000.000.000-00"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("cpf", { required: true })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="telefone" className="block text-sm font-medium text-gray-300">
              Telefone:
            </label>
            <input
              type="text"
              name="telefone"
              id="telefone"
              placeholder="(00) 00000-0000"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("telefone", { required: true })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="endereco" className="block text-sm font-medium text-gray-300">
            Endereço:
          </label>
          <input
            type="text"
            name="endereco"
            id="endereco"
            placeholder="Endereço completo"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
            {...register("endereco", { required: true })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="dtNascimento" className="block text-sm font-medium text-gray-300">
              Data de Nascimento:
            </label>
            <input
              type="date"
              name="dtNascimento"
              id="dtNascimento"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("dtNascimento", { required: true })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="sexo" className="block text-sm font-medium text-gray-300">
              Sexo:
            </label>
            <select
              name="sexo"
              id="sexo"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("sexo", { required: true })}
            >
              <option value="">Selecione</option>
              <option value="M">Masculino</option>
              <option value="F">Feminino</option>
              <option value="O">Outro</option>
            </select>
          </div>
        </div>

        {id && (
          <div className="space-y-2">
            <label htmlFor="estaAtivo" className="block text-sm font-medium text-gray-300">
              Status:
            </label>
            <select
              name="estaAtivo"
              id="estaAtivo"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("estaAtivo", { required: true })}
            >
              <option value="">Selecione</option>
              <option value="true">Ativo</option>
              <option value="false">Inativo</option>
            </select>
          </div>
        )}

        <button 
          type="submit"
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          {id ? "Atualizar" : "Cadastrar"} Sócio
        </button>
      </form>
    </div>
    </>
  );
}
