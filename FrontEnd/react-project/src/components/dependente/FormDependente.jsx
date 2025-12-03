import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Toast } from '../Toast';

export function FormDependente() {
  const { register, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  
  const [socios, setSocios] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchSocios();
    if (id) {
      fetchDependente();
    }
  }, [id]);

  const fetchSocios = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8080/api/cliente/socios');
      if (response.ok) {
        const data = await response.json();
        setSocios(data);
      }
    } catch (err) {
      console.error('Erro ao buscar sócios:', err);
    }
  };

  const fetchDependente = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/cliente/${id}`);
      if (response.ok) {
        const data = await response.json();
        setValue('numInscricao', data.numInscricao);
        setValue('nome', data.nome);
        setValue('dtNascimento', data.dtNascimento);
        setValue('sexo', data.sexo);
        setValue('estaAtivo', data.estaAtivo);
        setValue('socio', data.socio?.id || '');
      }
    } catch (err) {
      console.error('Erro ao buscar dependente:', err);
    }
  };

  const handleInserir = async (data) => {
    try {
      const payload = {
        tipo: "dependente",
        numInscricao: parseInt(data.numInscricao),
        nome: data.nome,
        dtNascimento: data.dtNascimento,
        sexo: data.sexo,
        // Status não é enviado - será definido como true no backend
        socio: data.socio ? { id: parseInt(data.socio), tipo: "socio" } : null
      };

      const response = await fetch('http://127.0.0.1:8080/api/cliente/dependente', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        
        // Verifica se o erro é sobre o limite de dependentes
        if (errorText.includes('três dependentes ativos')) {
          setToast({ message: 'Sócio já possui três dependentes ativos. Não é possível adicionar mais dependentes.', type: 'error' });
        } else {
          setToast({ message: 'Erro ao inserir dependente.', type: 'error' });
        }
        return;
      }

      setToast({ message: 'Dependente cadastrado com sucesso!', type: 'success' });
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao inserir dependente.', type: 'error' });
    }
  };

  const handleEditar = async (data) => {
    try {
      const payload = {
        tipo: "dependente",
        numInscricao: parseInt(data.numInscricao),
        nome: data.nome,
        dtNascimento: data.dtNascimento,
        sexo: data.sexo,
        estaAtivo: data.estaAtivo === 'true',
        socio: data.socio ? { id: parseInt(data.socio), tipo: "socio" } : null
      };

      const response = await fetch(`http://127.0.0.1:8080/api/cliente/dependente/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        setToast({ message: 'Erro ao editar dependente.', type: 'error' });
        return;
      }

      setToast({ message: 'Dependente editado com sucesso!', type: 'success' });
      setTimeout(() => navigate('/dependente'), 1500);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Erro ao editar dependente.', type: 'error' });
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
          {id ? "Editar" : "Inserir"} Dependente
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
              placeholder="Nome completo do dependente"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("nome", { required: true })}
            />
          </div>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <div className="space-y-2">
            <label htmlFor="socio" className="block text-sm font-medium text-gray-300">
              Sócio Responsável:
            </label>
            <select
              name="socio"
              id="socio"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition-colors"
              {...register("socio", { required: true })}
            >
              <option value="">Selecione um sócio</option>
              {socios.map((socio) => (
                <option key={socio.id} value={socio.id}>
                  {socio.nome} - CPF: {socio.cpf}
                </option>
              ))}
            </select>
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
    </>
  );
}
