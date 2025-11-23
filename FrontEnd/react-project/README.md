# ⚛️ Frontend - Sistema de Locadora (React)

Interface web moderna desenvolvida com React para gerenciamento de locadora de filmes.

---

## 🚀 Tecnologias

- **React** 19.1.1
- **React Router DOM** 7.9.3 - Navegação entre páginas
- **React Hook Form** 7.63.0 - Gerenciamento de formulários
- **Tailwind CSS** 3.4.10 - Estilização
- **Vite** 7.1.7 - Build tool e dev server
- **ESLint** 9.36.0 - Linting

---

## 📦 Estrutura do Projeto

```
react-project/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── ator/           # Componentes de atores
│   │   ├── classe/         # Componentes de classes
│   │   ├── dependente/     # Componentes de dependentes
│   │   ├── diretor/        # Componentes de diretores
│   │   ├── item/           # Componentes de itens
│   │   ├── locacao/        # Componentes de locações
│   │   ├── socio/          # Componentes de sócios
│   │   ├── titulo/         # Componentes de títulos
│   │   ├── Header.jsx      # Cabeçalho
│   │   ├── Sidebar.jsx     # Menu lateral
│   │   └── Toast.jsx       # Notificações
│   ├── pages/              # Páginas da aplicação
│   │   ├── ator/
│   │   ├── classe/
│   │   ├── dependente/
│   │   ├── diretor/
│   │   ├── item/
│   │   ├── locacao/
│   │   ├── socio/
│   │   └── titulo/
│   ├── index.css           # Estilos globais
│   ├── main.jsx            # Ponto de entrada
│   └── RoutesApp.jsx       # Configuração de rotas
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── eslint.config.js
```

---

## ⚙️ Instalação

### **1. Instalar dependências**
```bash
npm install
```

### **2. Configurar a API**

Certifique-se de que o backend está rodando em:
```
http://127.0.0.1:8080
```

Se a URL for diferente, atualize nos componentes que fazem fetch.

---

## 🏃 Executar a Aplicação

### **Modo Desenvolvimento:**
```bash
npm run dev
```
Acesse: **http://localhost:5173**

### **Build para Produção:**
```bash
npm run build
```

### **Preview do Build:**
```bash
npm run preview
```

### **Lint:**
```bash
npm run lint
```

---

## 🎨 Design

### **Tema:**
- 🌑 Dark mode por padrão
- 🎨 Paleta de cores cinza (gray-900, gray-800, gray-700)
- ✨ Efeitos de hover e transições suaves
- 📱 Design responsivo

### **Componentes:**
- **Sidebar** - Menu lateral fixo com navegação
- **Formulários** - Grid responsivo com validação
- **Tabelas** - Listagem com ações (Editar/Excluir)
- **Toast** - Notificações de sucesso/erro
- **Modal** - Para devoluções

---

## � Páginas e Funcionalidades

### **🎭 Atores**
- Listar atores
- Cadastrar novo ator
- Editar ator
- Excluir ator

### **🎬 Diretores**
- Listar diretores
- Cadastrar novo diretor
- Editar diretor
- Excluir diretor

### **🎞️ Classes**
- Listar classes
- Cadastrar nova classe (nome, valor, prazo)
- Editar classe
- Excluir classe

### **🎥 Títulos**
- Listar títulos
- Cadastrar novo título (com atores, diretor, classe)
- Editar título
- Excluir título

### **📀 Itens**
- Listar itens
- Cadastrar novo item (número de série, título)
- Editar item
- Excluir item

### **👤 Sócios**
- Listar sócios
- Cadastrar novo sócio
- Editar sócio
- Excluir sócio
- Visualizar status (Ativo/Inativo)

### **👥 Dependentes**
- Listar dependentes
- Cadastrar novo dependente (vinculado a um sócio)
- Editar dependente
- Excluir dependente

### **📋 Locações**
- **Efetuar Nova Locação:**
  - Selecionar cliente (sócio ativo)
  - Selecionar item disponível
  - Valor calculado automaticamente pela classe
  - Data prevista calculada automaticamente
  - Permitir alteração manual de valor e data

- **Listar Locações:**
  - Visualizar todas as locações
  - Status colorido (Devolvido/Em Atraso/Em Aberto)
  - Informações: Cliente, Item, Datas, Valores, Multa

- **Editar Locação:**
  - Alterar data de locação
  - Alterar valor cobrado
  - Alterar data de devolução prevista
  - Apenas locações em aberto

- **Devolução:**
  - Modal de devolução
  - Informar número de série do item
  - Cálculo automático de multa
  - Exibição do valor da multa

- **Cancelar Locação:**
  - Apenas locações não devolvidas

---

### **Hooks Utilizados:**
- `useForm` - Gerenciamento de formulários
- `useState` - Estado local
- `useEffect` - Efeitos colaterais
- `useNavigate` - Navegação programática
- `useSearchParams` - Query parameters


## 🎨 Classes Tailwind Principais

### **Containers:**
```css
.bg-gray-900/50       /* Fundo semi-transparente */
.backdrop-blur        /* Efeito blur */
.border-gray-800      /* Borda cinza */
.rounded-lg           /* Bordas arredondadas */
.shadow-lg            /* Sombra */
```

### **Formulários:**
```css
.bg-gray-800                  /* Fundo de input */
.border-gray-700              /* Borda de input */
.text-white                   /* Texto branco */
.focus:ring-2                 /* Anel ao focar */
.focus:ring-gray-600          /* Cor do anel */
```

### **Botões:**
```css
.bg-gray-700 hover:bg-gray-600    /* Botão primário */
.bg-red-600 hover:bg-red-700      /* Botão de excluir */
.bg-green-600 hover:bg-green-700  /* Botão de devolução */
```


## 🔀 Rotas

```javascript
/                    → Atores
/diretor             → Diretores
/classe              → Classes
/titulo              → Títulos
/item                → Itens
/socio               → Sócios
/dependente          → Dependentes
/locacao             → Locações

/editarAtor          → Editar Ator
/editarDiretor       → Editar Diretor
/editarClasse        → Editar Classe
/editarTitulo        → Editar Título
/editarItem          → Editar Item
/editarSocio         → Editar Sócio
/editarDependente    → Editar Dependente
/editarLocacao       → Editar Locação
```

---

## � Sistema de Notificações (Toast)

```javascript
setToast({ 
  message: 'Mensagem de sucesso!', 
  type: 'success' 
});

setToast({ 
  message: 'Erro ao realizar ação', 
  type: 'error' 
});
```

---

## 🛠️ Configuração do Vite

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
```
---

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
