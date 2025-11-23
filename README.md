# 🎬 Sistema de Locadora - React + Spring Boot

Sistema completo de gerenciamento de locadora de filmes desenvolvido com React (frontend) e Spring Boot (backend).

---

## 📋 Sobre o Projeto

Sistema web para gerenciamento de locadora que permite:
- Cadastro de filmes (títulos), atores, diretores e classes
- Gerenciamento de itens físicos (DVDs, Blu-rays)
- Cadastro de clientes (sócios e dependentes)
- **Controle de locações e devoluções**
- Cálculo automático de valores e multas por atraso
- Validações de regras de negócio

---

## 🏗️ Estrutura do Projeto

```
React-Spring-Locadora/
├── FrontEnd/
│   └── react-project/          # Aplicação React
└── MeuPrimeroSpring/           # API Spring Boot
```

---

## 🚀 Tecnologias Utilizadas

### **Backend:**
- ☕ Java 17
- 🍃 Spring Boot 3.5.7
- 🗄️ PostgreSQL
- 📦 Maven
- 🔧 Lombok
- 📚 Swagger/OpenAPI
- 🏛️ JPA/Hibernate

### **Frontend:**
- ⚛️ React 19
- 🎨 Tailwind CSS
- 🔀 React Router DOM
- 📝 React Hook Form
- ⚡ Vite

---

## 📦 Funcionalidades

### **Gerenciamento de Cadastros:**
- ✅ Atores
- ✅ Diretores
- ✅ Classes (categoria de preço/prazo)
- ✅ Títulos (filmes)
- ✅ Itens (cópias físicas)
- ✅ Sócios
- ✅ Dependentes

### **Sistema de Locação:**
- ✅ Efetuar nova locação
- ✅ Verificação de disponibilidade do item
- ✅ Validação de débitos do cliente
- ✅ Cálculo automático de valor e prazo
- ✅ Alteração de dados de locação
- ✅ Cancelamento de locação

### **Sistema de Devolução:**
- ✅ Devolução por número de série do item
- ✅ Cálculo automático de multa por atraso
- ✅ Registro de data de devolução efetiva

### **Regras de Negócio:**
- 🚫 Cliente não pode estar em débito para fazer nova locação
- 🚫 Item não pode ter duas locações vigentes simultâneas
- 🚫 Apenas locações não pagas podem ser canceladas
- 📅 Data de devolução prevista calculada automaticamente (prazo da classe)
- 💰 Valor da locação baseado na classe do título
- 💸 Multa calculada por dia de atraso

---

## 🔧 Pré-requisitos

### **Backend:**
- Java 17+
- Maven 3.6+
- PostgreSQL 12+

### **Frontend:**
- Node.js 18+
- npm ou yarn

---

## ⚙️ Configuração e Instalação

### **1. Configurar o Banco de Dados**

Crie um banco de dados PostgreSQL:
```sql
CREATE DATABASE loc001;
```

### **2. Configurar e Executar o Backend**

```bash
# Navegar para o diretório do backend
cd MeuPrimeroSpring

# Configurar as credenciais do banco em:
# src/main/resources/application.properties

# Executar a aplicação
mvn spring-boot:run
```

A API estará disponível em: `http://localhost:8080`

**Documentação Swagger:** `http://localhost:8080/swagger-ui.html`

### **3. Configurar e Executar o Frontend**

```bash
# Navegar para o diretório do frontend
cd FrontEnd/react-project

# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173`

---

## 📡 Endpoints Principais da API

### **Locações:**
```
GET    /api/locacao                          - Listar todas as locações
GET    /api/locacao/{id}                     - Buscar locação por ID
GET    /api/locacao/cliente/{clienteId}      - Locações de um cliente
GET    /api/locacao/item/{itemId}            - Locações de um item
POST   /api/locacao                          - Efetuar nova locação
PUT    /api/locacao/{id}                     - Alterar dados de locação
DELETE /api/locacao/{id}                     - Cancelar locação
POST   /api/locacao/devolucao/numserie/{numSerie} - Efetuar devolução
```

### **Outros recursos:**
- `/api/cliente/*` - Gerenciamento de clientes (sócios e dependentes)
- `/api/item/*` - Gerenciamento de itens
- `/api/titulo/*` - Gerenciamento de títulos
- `/api/ator/*` - Gerenciamento de atores
- `/api/diretor/*` - Gerenciamento de diretores
- `/api/classe/*` - Gerenciamento de classes

---

## 🗄️ Modelo de Dados

### **Principais Entidades:**

- **Cliente** (abstrato)
  - **Socio** (herda de Cliente)
  - **Dependente** (herda de Cliente, vinculado a um Sócio)
- **Titulo** (filme)
- **Item** (cópia física do título)
- **Locacao** (relaciona Cliente e Item)
- **Classe** (define valor e prazo)
- **Ator**
- **Diretor**

---

## 🎨 Interface do Usuário

Interface moderna com tema escuro (dark mode) utilizando Tailwind CSS:
- 🎭 Sidebar com navegação
- 📋 Tabelas responsivas
- 📝 Formulários com validação
- 🔔 Notificações toast
- 🎨 Design consistente e profissional

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request


