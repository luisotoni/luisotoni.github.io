# Login do painel de conteúdo (Decap CMS) via Cloudflare Workers

O painel em `/admin/` precisa de um pequeno servidor para fazer login com
sua conta do GitHub com segurança. O `decap-oauth.js` desta pasta é esse
servidor, pronto para rodar de graça no Cloudflare Workers.

Siga os passos abaixo uma única vez. Depois disso, o login do painel
funciona sozinho.

## 1. Criar um OAuth App no GitHub

1. Acesse https://github.com/settings/developers
2. Clique em **"New OAuth App"**
3. Preencha:
   - **Application name**: algo como `luisotoni.github.io CMS`
   - **Homepage URL**: `https://luisotoni.github.io`
   - **Authorization callback URL**: `https://SEU-WORKER.workers.dev/callback`
     (você vai saber o endereço exato só depois do passo 2 — pode voltar
     aqui e editar depois)
4. Clique em **"Register application"**
5. Clique em **"Generate a new client secret"** e **guarde** o Client ID e o
   Client Secret gerados — você vai precisar deles no passo 3. O secret só
   aparece uma vez.

## 2. Publicar o Worker no Cloudflare

1. Acesse https://dash.cloudflare.com e crie uma conta gratuita, se ainda
   não tiver uma.
2. No menu lateral, vá em **Workers & Pages** → **Create** → **Create Worker**.
3. Dê um nome ao Worker (ex: `luisotoni-decap-oauth`) e clique em **Deploy**
   para criar o esqueleto inicial.
4. Clique em **Edit code**, apague o conteúdo de exemplo e cole o conteúdo
   do arquivo `decap-oauth.js` desta pasta.
5. Clique em **Deploy** novamente para publicar.
6. Anote a URL do seu Worker, que aparece no topo (algo como
   `https://luisotoni-decap-oauth.SEU-USUARIO.workers.dev`).

## 3. Configurar as variáveis de ambiente do Worker

1. No painel do Worker, vá em **Settings** → **Variables and Secrets**.
2. Adicione duas variáveis:
   - `GITHUB_CLIENT_ID` = o Client ID do passo 1
   - `GITHUB_CLIENT_SECRET` = o Client Secret do passo 1 (marque como "Secret"
     para que fique criptografado)
3. Salve.

## 4. Conectar as pontas

1. Volte ao GitHub (https://github.com/settings/developers), abra o OAuth
   App criado no passo 1, e confirme/corrija a **Authorization callback URL**
   para `https://SEU-WORKER.workers.dev/callback` (usando a URL real do
   passo 2.6).
2. Edite o arquivo `admin/config.yml` deste repositório e troque a linha
   `base_url: https://REPLACE-WITH-YOUR-WORKER.workers.dev` pela URL real do
   seu Worker (sem `/callback` no final, só a URL base).
3. Peça para eu (Claude) fazer esse commit e abrir o PR, se preferir não
   editar o arquivo você mesmo.

## 5. Testar

1. Acesse `https://luisotoni.github.io/admin/`
2. Clique em **"Login with GitHub"**
3. Uma janela deve abrir pedindo autorização do GitHub — autorize
4. Você deve cair direto no painel, com a lista de páginas e posts à esquerda

Se aparecer algum erro, confira se:
- O Worker está publicado e sem erros (aba **Logs** no painel do Worker)
- As variáveis de ambiente estão salvas corretamente
- A Authorization callback URL do OAuth App bate exatamente com a URL do
  Worker + `/callback`
- O `base_url` em `admin/config.yml` bate com a URL do Worker (sem `/callback`)
