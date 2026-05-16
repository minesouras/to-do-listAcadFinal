# 📋 FitTask — To-do List de Academia

Aplicativo mobile de gerenciamento de tarefas com foco em treinos de academia, desenvolvido com **React Native + Expo** e integração opcional com **Firebase Firestore**.

> Trabalho Final — Desenvolvimento para Dispositivos Móveis / Programação Mobile Coding  
> 3º Período — Prof. Igor Revoredo — AV2

---

## 👥 Integrantes e Componentes

| Integrante | Responsabilidades |
|---|---|
| **Marcus Vinícius** | `TelaHome.tsx`, `TelaConfiguracao.tsx` |
| **Pedro** | `TelaAdicionarTarefas.tsx`, `TelaDetalheTarefa.tsx`, integração Firebase |
| **Vinícius** | `TelaLogin.tsx`, `TelaCadastro.tsx`, `AuthContext.tsx` |

---

## 📱 Telas do Aplicativo

| Tela | Descrição |
|---|---|
| **Login** | Autenticação com e-mail e senha, acesso como visitante |
| **Cadastro** | Criação de conta com validação de senha |
| **Home** | Lista de todas as tarefas com status (pendente/concluída) |
| **Adicionar Tarefa** | Formulário para cadastrar novo treino |
| **Detalhe da Tarefa** | Visualização completa, alteração de status e exclusão |
| **Configurações** | Informações de conta, tema e banco de dados |

---

## 🛠️ Tecnologias Utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) ~54
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) (Stack + Bottom Tabs)
- [Firebase Firestore](https://firebase.google.com/) *(opcional — ponto extra)*
- Context API (AuthContext + TarefaContext)

---

## ✅ Requisitos Mínimos Implementados

- [x] `View` — estrutura visual de todas as telas
- [x] `Text` — títulos, descrições e labels
- [x] `TextInput` — campos de entrada nas telas de login, cadastro e tarefas
- [x] `Button` — botões customizados com variantes
- [x] `FlatList` — listagem eficiente das tarefas na TelaHome
- [x] `Image` — ícones via `@expo/vector-icons`
- [x] Layout com **Flexbox**
- [x] **Navegação entre telas** com React Navigation

---

## 🚀 Como Instalar e Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- [Expo CLI](https://docs.expo.dev/get-started/installation/) instalado
- Aplicativo **Expo Go** no celular *(para testar no dispositivo físico)*

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/to-do-listAcadFinal.git

# 2. Entre na pasta do projeto
cd to-do-listAcadFinal

# 3. Instale as dependências
npm install

# 4. Configure as variáveis de ambiente (opcional — Firebase)
cp .env.example .env
# Edite o arquivo .env com suas credenciais do Firebase

# 5. Inicie o projeto
npx expo start
```

Após rodar o `npx expo start`, você pode:
- Escanear o QR Code com o app **Expo Go** no celular
- Pressionar `W` para abrir no navegador
- Pressionar `A` para abrir no emulador Android
- Pressionar `I` para abrir no simulador iOS

---

## 🔥 Configuração do Firebase (Ponto Extra)

O app funciona **sem Firebase**, usando dados temporários em memória. Para ativar a persistência com Firestore:

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Crie um projeto e ative o **Firestore Database**
3. Copie as credenciais do seu app web
4. Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=sua_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=seu_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=seu_app_id
```

> ⚠️ **Nunca suba o arquivo `.env` para o GitHub.** Ele já está no `.gitignore`.

---

## 📁 Estrutura do Projeto

```
src/
├── componentes/        # Componentes reutilizáveis (Button, Card, Input, TaskCard...)
├── constants/          # Constantes como categorias de treino
├── context/            # Gerenciamento de estado global
│   ├── AuthContext.tsx     # Autenticação do usuário
│   └── TarefaContext.tsx   # CRUD de tarefas
├── navegacao/          # Configuração de rotas (Stack + Tabs)
├── services/           # Integração com Firebase
│   ├── firebase.ts         # Inicialização do Firebase
│   └── tarefaService.ts    # Operações no Firestore
├── telas/              # Telas do aplicativo
│   ├── (auth)/
│   │   ├── TelaLogin.tsx
│   │   └── TelaCadastro.tsx
│   ├── TelaHome.tsx
│   ├── TelaAdicionarTarefas.tsx
│   ├── TelaDetalheTarefa.tsx
│   └── TelaConfiguracao.tsx
├── theme/              # Cores e estilos globais
└── types/              # Tipagens TypeScript
```

---



---

## 📄 Licença

Projeto desenvolvido para fins acadêmicos.
