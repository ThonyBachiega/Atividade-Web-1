# HABIT - React + TypeScript conversion

Este repositório contém uma conversão inicial das páginas HTML/CSS para um app React + TypeScript.

O objetivo foi fornecer um scaffold com componentes compartilhados (Header, Footer, Layout), rotas e duas páginas convertidas (Home e Assinar). O CSS original foi importado como `src/styles.css` para preservar estilos.

Como rodar (Windows / PowerShell):

1. Instale dependências:
   npm install

2. Inicie o servidor de desenvolvimento:
   npm run dev

Observações:
- Este é um scaffold inicial. Para converter todas as páginas restantes, crie componentes em `src/pages/` seguindo o padrão de `Home.tsx` e `Assinar.tsx`.
- Integrações (APIs, autenticação, backend) não foram adicionadas — somente stubs de formulário e navegação.

Nota específica para Windows / PowerShell
--------------------------------------

- Se o PowerShell disser "npm: The term 'npm' is not recognized", tente usar `npm.cmd` em vez de `npm` (isso contorna políticas de execução do PowerShell em algumas máquinas):
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

- Se ainda não tiver Node.js instalado, baixe e instale a versão LTS em https://nodejs.org/ ou use `winget`:
   ```powershell
   winget install OpenJS.NodeJS.LTS -e
   ```

- Se o instalador adicionar o Node ao PATH, feche e reabra o PowerShell antes de rodar `npm`.

Build e preview
---------------

- Gerar um build de produção:
   ```powershell
   npm.cmd install
   npm.cmd run build
   ```

- Servir o build localmente (preview):
   ```powershell
   npm.cmd run preview
   ```

Observações rápidas
------------------
- O CSS original foi mantido em `src/styles.css` para preservar visual.
- As rotas principais já estão implementadas e você pode navegar entre as páginas pelo cabeçalho/rodapé.
- As inscrições da newsletter são armazenadas localmente em `localStorage` (chave `habit_newsletter`) como um registro simples.

Se quiser, eu posso adicionar scripts extras (por exemplo, `serve` como dependência dev) ou criar instruções para deploy estático (Netlify/Vercel). 

Se quiser, continuo convertendo as páginas administrativas e adiciono testes e roteamento completo.
