# Backend - Sistema de Locadora (Spring Boot)

API REST desenvolvida com Spring Boot para gerenciamento de locadora de filmes.

---

## 🚀 Tecnologias

- **Java** 17
- **Spring Boot** 3.5.7
- **Spring Data JPA** - Persistência de dados
- **PostgreSQL** - Banco de dados
- **Lombok** - Redução de código boilerplate
- **Swagger/OpenAPI** - Documentação da API
- **Maven** - Gerenciamento de dependências

---

## 📦 Estrutura do Projeto

```
src/
├── main/
│   ├── java/com/example/ProjetoLocadora/
│   │   ├── controller/        # Endpoints REST
│   │   ├── model/             # Entidades JPA
│   │   ├── repository/        # Repositórios JPA
│   │   ├── service/           # Lógica de negócio
│   │   ├── exceptions/        # Tratamento de exceções
│   │   ├── SwaggerConfig.java # Configuração Swagger
│   │   └── ProjetoLocadora.java # Classe principal
│   └── resources/
│       └── application.properties # Configurações
└── test/
```

---

## ⚙️ Configuração

### **1. Banco de Dados**

Crie um banco de dados PostgreSQL:
```sql
CREATE DATABASE loc001;
```

### **2. Arquivo application.properties**

Configure as credenciais do banco de dados:

## 🏃 Executar a Aplicação

### **Usando Maven:**
```bash
mvn spring-boot:run
```

### **Usando IDE:**
Execute a classe `ProjetoLocadora.java`

A aplicação estará disponível em: **http://localhost:8080**

---

## 📚 Documentação da API (Swagger)

Acesse a documentação interativa em:
```
http://localhost:8080/swagger-ui.html
```

---

## 📡 Endpoints Principais

### **🎬 Atores**
```
GET    /api/ator           - Listar atores
GET    /api/ator/{id}      - Buscar ator por ID
POST   /api/ator           - Criar ator
PUT    /api/ator/{id}      - Atualizar ator
DELETE /api/ator/{id}      - Deletar ator
```

### **🎥 Diretores**
```
GET    /api/diretor        - Listar diretores
GET    /api/diretor/{id}   - Buscar diretor por ID
POST   /api/diretor        - Criar diretor
PUT    /api/diretor/{id}   - Atualizar diretor
DELETE /api/diretor/{id}   - Deletar diretor
```

### **🎞️ Classes**
```
GET    /api/classe         - Listar classes
GET    /api/classe/{id}    - Buscar classe por ID
POST   /api/classe         - Criar classe
PUT    /api/classe/{id}    - Atualizar classe
DELETE /api/classe/{id}    - Deletar classe
```

### **🎬 Títulos**
```
GET    /api/titulo         - Listar títulos
GET    /api/titulo/{id}    - Buscar título por ID
POST   /api/titulo         - Criar título
PUT    /api/titulo/{id}    - Atualizar título
DELETE /api/titulo/{id}    - Deletar título
```

### **📀 Itens**
```
GET    /api/item           - Listar itens
GET    /api/item/{id}      - Buscar item por ID
POST   /api/item           - Criar item
PUT    /api/item/{id}      - Atualizar item
DELETE /api/item/{id}      - Deletar item
```

### **👤 Clientes (Sócios e Dependentes)**
```
GET    /api/cliente/socios              - Listar sócios
GET    /api/cliente/dependentes         - Listar dependentes
GET    /api/cliente/{id}                - Buscar cliente por ID
POST   /api/cliente/socio               - Criar sócio
POST   /api/cliente/dependente          - Criar dependente
PUT    /api/cliente/socio/{id}          - Atualizar sócio
PUT    /api/cliente/dependente/{id}     - Atualizar dependente
DELETE /api/cliente/{id}                - Deletar cliente
```

### **📋 Locações**
```
GET    /api/locacao                     - Listar todas as locações
GET    /api/locacao/{id}                - Buscar locação por ID
GET    /api/locacao/cliente/{clienteId} - Locações de um cliente
GET    /api/locacao/item/{itemId}       - Locações de um item
GET    /api/locacao/nao-pagas           - Locações não pagas
GET    /api/locacao/debito/cliente/{id} - Locações em débito
POST   /api/locacao                     - Efetuar nova locação
PUT    /api/locacao/{id}                - Alterar dados de locação
DELETE /api/locacao/{id}                - Cancelar locação
```

### **📦 Devoluções**
```
GET    /api/locacao/vigente/item/numserie/{numSerie} - Buscar locação vigente por número de série
POST   /api/locacao/devolucao/numserie/{numSerie}    - Efetuar devolução
GET    /api/locacao/{id}/valor-total                 - Calcular valor total (locação + multa)
```

---

## 🛠️ Tratamento de Exceções

O sistema possui um `GlobalExceptionHandler` que trata:
- `IllegalStateException` - Erros de estado (400)
- `IllegalArgumentException` - Argumentos inválidos (400)
- `NotFoundException` - Recursos não encontrados (404)
- `Exception` - Erros genéricos (500)

---

## 📦 Dependências Maven

```xml
<dependencies>
    <!-- Spring Boot Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Spring Data JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    
    <!-- PostgreSQL Driver -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- Lombok -->
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
    
    <!-- Swagger/OpenAPI -->
    <dependency>
        <groupId>org.springdoc</groupId>
        <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
        <version>2.6.0</version>
    </dependency>
    
    <!-- DevTools -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-devtools</artifactId>
        <scope>runtime</scope>
        <optional>true</optional>
    </dependency>
</dependencies>
```


## 📦 Build

```bash
mvn clean package
```

O arquivo `.jar` será gerado em `target/`

---

## 🚀 Deploy

```bash
java -jar target/MeuPrimeroSpring-0.0.1-SNAPSHOT.jar
```

---

### **Padrão de código:**
- Use **Lombok** para getters/setters
- Use **@JsonIgnoreProperties** para evitar loops
- Valide dados no **Service**
- Retorne apenas mensagens no **Controller**

---
