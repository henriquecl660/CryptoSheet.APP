
# CryptoSheet.APP

Permite que o usuário insira um arquivo com suas transações realizadas em corretoras de criptomoedas.
Com essa aplicação é possível ter informações e visualizar as transações realizadas, armazenando suas informações 
em um base de dados e tendo gráficos disponíveis sobre o desempenho do que foi transacionado.

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Como rodar o projeto](#como-rodar-o-projeto)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Scripts disponíveis](#scripts-disponíveis)

## Funcionalidades

- [x] Autenticação de usuário
- [x] Busca de transações
- [x] Listagem de transações
- [x] Inserção de transações via planilha de Excel
- [x] Alteração de senha do usuário
- [x] Encerramento de sessão  

## Tecnologias

- **React** + **Vite**
- **TypeScript**
- **Tailwind CSS**
- **ESLint**
- **Axios**
- **React-hook-form**
- **Zod**
- **React-toastify**
- **React-router-dom**
- **React-dropzone**
- **Tailwind-merge**
- **Lucide-react**
- **Recharts/devtools**

## Pré-requisitos

- Node.js (v22.20.0)
- npm, pnpm ou yarn

## Como rodar o projeto

```bash
# 1. Clone o repositório
git clone https://github.com](https://github.com/henriquecl660/CryptoSheet.APP.git

# 2. Acesse a pasta
cd CryptoSheet.APP

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

## Variáveis de ambiente

Edite `.env` que contem o valor:

```env
VITE_CRYPTO_API_URL = `https://localhost:7215`
```

## Estrutura de pastas

```text
src/
├── assets/
├── components/
├── contexts/
├── models/
├── pages/
├── routes/
├── services/
└── App.tsx
```

## Scripts disponíveis


| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Sobe o ambiente de desenvolvimento |
| `npm run lint` | Executa a análise estática |
