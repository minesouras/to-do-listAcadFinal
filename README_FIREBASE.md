# Configuração do Firebase Firestore

O app já tem o código do Firestore implementado na parte de tarefas.

## Como ativar

1. Crie um projeto no Firebase.
2. Crie um app Web dentro do projeto.
3. Ative o Cloud Firestore.
4. Copie o arquivo `.env.example` para `.env`.
5. Preencha as variáveis `EXPO_PUBLIC_FIREBASE_*` com os dados do seu Firebase.
6. Instale as dependências e rode:

```bash
npm install
npx expo start -c
```

## Onde o Firestore é usado

- `src/services/firebase.ts`: inicializa o Firebase.
- `src/services/tarefaService.ts`: salvar, listar, atualizar status e excluir tarefas no Firestore.
- `src/context/TarefaContext.tsx`: concentra a lógica das tarefas para deixar as telas menores.

Coleção usada:

```txt
usuarios/{email_codificado}/tarefas/{id_da_tarefa}
```

Se o Firebase não estiver configurado, o app continua funcionando com dados temporários locais para não quebrar na apresentação.
