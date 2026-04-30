# Loja Online App

Aplicativo mobile desenvolvido em React Native (Expo) como parte da avaliação da disciplina. O app implementa navegação entre telas (Stack Navigator), gerenciamento de estado global com Context API e tipagem com TypeScript.

## Funcionalidades

- **Tela de Login**: o usuário digita seu nome e é redirecionado para a Home.
- **Tela Home**: exibe uma saudação personalizada ("Bem-vindo, {nome}") e um botão para acessar o Perfil.
- **Tela Perfil**: mostra o nome do usuário (vindo do Context) e dois botões "Salvar" que exibem alertas diferentes.

## Tecnologias utilizadas

- [React Native](https://reactnative.dev/) + [Expo](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/) (Native Stack)
- [Context API](https://react.dev/reference/react/createContext) para estado global
- [TypeScript](https://www.typescriptlang.org/)

## Como executar o projeto localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/gabissoares/loja-online-app.git
Acesse a pasta do projeto:

bash
cd loja-online-app/LojaOnline
Instale as dependências:

bash
npm install
Inicie o servidor Expo:

bash
npx expo start
Escaneie o QR Code com o aplicativo Expo Go (disponível na Play Store / App Store).

Estrutura do projeto
text
LojaOnline/
├── src/
│   ├── contexts/       # Context API (UserContext)
│   ├── screens/        # Telas (Login, Home, Perfil)
│   └── types/          # Definição de tipos das rotas
├── App.tsx             # Configuração principal da navegação
├── package.json
└── tsconfig.json

Autor
gabissoares – GitHub