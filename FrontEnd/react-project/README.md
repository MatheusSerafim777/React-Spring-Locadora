# Sistema de Locadora - Frontend React

Este é um sistema de gerenciamento de locadora desenvolvido em React que consome dados de uma API Spring Boot. O sistema permite gerenciar atores, diretores e classes de filmes.

## 🚀 Funcionalidades

- **Gerenciamento de Atores**: Cadastro, listagem, edição e exclusão de atores
- **Gerenciamento de Diretores**: Cadastro, listagem, edição e exclusão de diretores  
- **Gerenciamento de Classes**: Cadastro, listagem, edição e exclusão de classes de filmes
- Interface responsiva e moderna desenvolvida com React e Tailwind CSS

## 🛠️ Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construção da interface
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS para estilização
- **React Router** - Roteamento da aplicação
- **Axios/Fetch** - Consumo da API REST Spring Boot

## 📡 API Backend

O frontend consome dados de uma API REST desenvolvida em Spring Boot que fornece endpoints para:
- CRUD de Atores (`/api/atores`)
- CRUD de Diretores (`/api/diretores`)
- CRUD de Classes (`/api/classes`)

## 🏃‍♂️ Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

3. Acesse a aplicação em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.jsx
│   ├── ator/           # Componentes específicos de ator
│   ├── diretor/        # Componentes específicos de diretor
│   └── classe/         # Componentes específicos de classe
├── pages/              # Páginas da aplicação
│   ├── ator/
│   ├── diretor/
│   └── classe/
├── assets/             # Recursos estáticos
├── RoutesApp.jsx       # Configuração de rotas
└── main.jsx           # Ponto de entrada da aplicação
```

## ⚙️ Configuração

Certifique-se de que a API Spring Boot esteja rodando na porta configurada antes de executar o frontend.
