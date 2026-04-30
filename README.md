# 📦 Loja Online App

Aplicativo mobile desenvolvido com **React Native (Expo)** como parte de uma avaliação acadêmica.
O projeto demonstra navegação entre telas, gerenciamento de estado global e tipagem com TypeScript.

---

## ✨ Funcionalidades

* 🧾 **Tela de Login**

  * Usuário digita o nome
  * Dados são salvos globalmente (Context API)
  * Redirecionamento para a Home

* 🖥️ **Tela Home**

  * Exibe: *"Bem-vindo, {nome}"*
  * Botão para acessar o perfil

* 🙍‍♂️ **Tela Perfil**

  * Mostra o nome do usuário
  * Botões de ação com alertas

---

## 🛠️ Tecnologias utilizadas

* React Native + Expo
* React Navigation (Stack Navigator)
* Context API (estado global)
* TypeScript

---

## 🚦 Como executar o projeto

### 1. Clonar o repositório

```bash id="r1k5zy"
git clone https://github.com/gabissosares/loja-online-app.git
```

### 2. Acessar a pasta do projeto

```bash id="7kgf6p"
cd loja-online-app/LojaOnline
```

### 3. Instalar as dependências

```bash id="6gxd78"
npm install
```

### 4. Iniciar o projeto

```bash id="y8f6i8"
npx expo start
```

### 5. Executar no celular

* Instale o app **Expo Go**
* Escaneie o QR Code exibido no terminal

---

## 🗂️ Estrutura do projeto

```id="shtzrg"
LojaOnline/
│
├── src/
│   ├── contexts/     # Context API (UserContext)
│   ├── screens/      # Telas (Login, Home, Perfil)
│   └── types/        # Tipagem das rotas
│
├── App.tsx           # Configuração da navegação
├── package.json
└── tsconfig.json
```

---

## 🧩 Conceitos aplicados

* 🔄 Navegação entre telas com Stack Navigator
* 🌐 Compartilhamento de dados com Context API
* 🧪 Tipagem segura com TypeScript

---

## 👩‍💻 Autor

**gabissoares**
GitHub: https://github.com/gabissoares
