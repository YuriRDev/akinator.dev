# Akinator Dev 💻
Akinator opensource para vocês criarem seu próprio jogo de adivinhação!

O projeto pode ser acesado em https://akinator.dev. Se quiser fazer parte da moderação (para adicionar mais registros/perguntas), entre em nosso canal do [discord](https://discord.gg/websec)!


## Como Rodar
Preencha o `.env`:
```
DATABASE_URL=""
JWT_SECRET=""
```

Instale as dependencias e inicie o banco de dados:
```bash
yarn install
npx prisma db push
```

Rode localmente
```bash
yarn dev
```

## Acesso Moderação
Habilite a rota de criação de *mod* em `/api/mod/create` para poder criar seu time de moderação, não esqueça de desabilitar essa rota em produção.

Para adicionar novos registros/perguntas, acesse `/mod` e faça login com sua conta criada.

# Algoritmo de indução
A lógica por trás do algoritmo pode ser encontrada em `/lib/game` com as heuristicas de indução documentadas. 
