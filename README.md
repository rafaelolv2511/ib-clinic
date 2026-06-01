# IB Clinic — Site institucional

Site da IB Clinic (clínica de estética em Jundiaí), feito em **Next.js + TypeScript + Tailwind CSS**.
Objetivo principal: transformar visitantes em conversas pelo WhatsApp.

Este guia foi escrito para iniciantes. Siga os passos na ordem.

---

## ✅ O que você precisa ter instalado

1. **Node.js** (versão 18 ou superior) — baixe em https://nodejs.org (escolha a versão "LTS").
2. **Git** — baixe em https://git-scm.com
3. Um editor de código, como o **VS Code** — https://code.visualstudio.com

Para conferir se o Node está instalado, abra o terminal e digite:

```bash
node -v
```

Deve aparecer um número de versão (ex.: `v20.x.x`).

---

## 1. Instalar as dependências

Abra o terminal **dentro da pasta do projeto** (`ib-clinic`) e rode:

```bash
npm install
```

> O que esperar: o comando baixa os arquivos necessários e cria a pasta `node_modules`. Pode demorar 1–2 minutos. Ao terminar, não deve aparecer a palavra "ERR".

## 2. Rodar o site no seu computador (modo desenvolvimento)

```bash
npm run dev
```

> O que esperar: aparece uma mensagem com um endereço, normalmente `http://localhost:3000`.
> Abra esse endereço no navegador para ver o site. Cada vez que você salvar uma alteração, a página atualiza sozinha.
> Para parar, aperte `Ctrl + C` no terminal.

---

## 3. Como editar os conteúdos (textos, contatos, serviços)

**Quase tudo do site fica em um único arquivo:**

```text
src/data/site-content.ts
```

Abra esse arquivo no editor. Lá você encontra, organizados por seções:

- nome da clínica, slogan e frase principal;
- dados da profissional (incluindo o registro **CRF 122725**);
- WhatsApp, Instagram, e-mail, endereço e horários;
- textos institucionais (quem somos, proposta, experiência);
- a lista de serviços;
- as perguntas frequentes (FAQ);
- os textos de SEO.

Para mudar um texto, basta alterar o que está **entre aspas** e salvar. Exemplo:

```ts
slogan: "Beleza Integrada",
```

> Dica: nunca apague as aspas, as vírgulas ou os nomes à esquerda dos dois-pontos.

## 4. Como substituir as imagens

As imagens ficam na pasta:

```text
public/images/
├── logo/            (logotipo)
├── hero/            (imagem grande do topo)
├── profissional/    (fotos da Dra. Isabela)
├── ambiente/        (fotos do espaço)
├── servicos/        (foto principal de cada serviço)
└── antes-e-depois/  (resultados)
```

Para trocar uma foto:

1. Salve a nova imagem com **o mesmo nome** do arquivo que você quer substituir (tudo minúsculo, sem espaços, usando hífens).
2. Coloque-a na pasta correta.
3. Pronto — o site usará a nova imagem.

Se quiser usar um **nome diferente**, troque também o caminho da imagem dentro de `src/data/site-content.ts`.

## 5. Como adicionar um novo serviço

No arquivo `src/data/site-content.ts`, encontre a lista `servicos` e **copie um bloco** existente (de `{` até `},`). Cole logo abaixo e altere os campos:

```ts
{
  id: 7,
  slug: "novo-servico",            // vira o endereço: /servicos/novo-servico
  nome: "Nome do Serviço",
  categoria: "Facial",             // "Facial", "Corporal" ou "Facial e Corporal"
  resumoCurto: "Frase curta.",
  descricaoCompleta: "Texto maior.",
  objetivo: "...",
  beneficios: "Benefício 1, Benefício 2",
  indicacao: "...",
  duracao: "60 minutos",
  sessoes: "...",
  destaqueNaHome: true,            // aparece na página inicial?
  ordem: 7,
  imagemPrincipal: "/images/servicos/novo-servico.jpg",
  imagemAlt: "Descrição da imagem",
},
```

## 6. Como atualizar os contatos

Ainda em `src/data/site-content.ts`, procure o bloco `contato`. Altere o número do WhatsApp, Instagram, e-mail ou endereço e salve.

> O número do WhatsApp deve ter **apenas dígitos**, com país e DDD: `5511975531603`.

## 7. Verificar erros de código (lint)

```bash
npm run lint
```

> O que esperar: se estiver tudo certo, aparece algo como "No ESLint warnings or errors".

## 8. Gerar a versão de produção (build)

```bash
npm run build
```

> O que esperar: o Next.js gera o site otimizado. No final, deve aparecer uma tabela com as páginas e a palavra "Compiled successfully". Se aparecer erro, leia a mensagem — ela indica o arquivo e a linha.

Para visualizar a versão de produção localmente:

```bash
npm run start
```

---

## 9. Publicar no GitHub

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Crie um repositório novo (botão **New**), por exemplo `ib-clinic`. **Não** marque "Add a README".
3. No terminal, dentro da pasta do projeto, rode (uma vez só):

```bash
git init
git add .
git commit -m "Primeira versão do site"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/ib-clinic.git
git push -u origin main
```

> Troque `SEU-USUARIO` pelo seu nome de usuário do GitHub.

Nas próximas vezes que quiser enviar alterações:

```bash
git add .
git commit -m "Descreva o que mudou"
git push
```

## 10. Conectar com a Vercel

1. Crie uma conta gratuita em https://vercel.com usando o login do GitHub.
2. Clique em **Add New → Project**.
3. Escolha o repositório `ib-clinic`.
4. A Vercel detecta o Next.js sozinho — **não precisa mudar nenhuma configuração**.
5. Clique em **Deploy**.

## 11. Fazer o deploy (publicação)

- A cada `git push`, a Vercel publica automaticamente uma nova versão.
- Cada alteração também gera um link de **Preview** (pré-visualização) antes de ir para o site final.

## 12. Revisar uma atualização antes de publicar

1. Faça a alteração e rode `npm run dev` para conferir no navegador.
2. Rode `npm run build` para garantir que não há erros.
3. Envie com `git push`.
4. Na Vercel, abra o link de **Preview** da nova versão e confira.
5. Só então promova para produção (ou faça o push direto na branch `main`, que publica no site principal).

---

## Custos

O projeto funciona **100% gratuito** nos planos gratuitos do GitHub e da Vercel. Nenhuma ferramenta paga é necessária.

## Estrutura de pastas (resumo)

```text
src/
├── app/           páginas do site
├── components/    peças visuais reutilizáveis
├── data/          ← TODO o conteúdo editável
└── lib/           funções auxiliares (ex.: link do WhatsApp)
public/images/     todas as imagens
```

## Itens pendentes

Veja os itens marcados com `[PENDENTE]` em `src/data/site-content.ts` (ex.: domínio final). Lista completa também no `CLAUDE.md`.
