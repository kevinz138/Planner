<div align="center">

<img src="public/img/logo.svg" width="120" alt="Logo Meu Norte">

# Meu Norte

**Seu dinheiro, com direção.**

Planner financeiro pessoal: controle o que entra e o que sai, crie metas e veja seu dinheiro crescer.

![HTML5](https://img.shields.io/badge/HTML5-58A6FF?style=for-the-badge&logo=html5&logoColor=0D1117)
![CSS3](https://img.shields.io/badge/CSS3-58A6FF?style=for-the-badge&logo=css3&logoColor=0D1117)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-FFD23F?style=for-the-badge)

</div>

---

## Sobre o projeto

O **Meu Norte** é um projeto acadêmico (SPTech) criado para estudar o template **Web Data Viz**: cadastro, login, banco de dados e gráficos. A ideia é ajudar uma pessoa a organizar o dinheiro em um só lugar, de um jeito simples.

## Funcionalidades

- **Início:** página curta de apresentação do projeto.
- **Cadastro e Login:** criação de conta e acesso, com regras de senha e botão para visualizar a senha.
- **Painel:** resumo do mês (entrou, saiu, sobrou, guardado nas metas), gráfico de gastos por categoria, entradas x saídas e últimas movimentações.
- **Lançamentos:** registro de entradas e saídas, com filtros por mês, tipo e categoria.
- **Metas:** objetivos como viagem, casa própria, estudos e reserva, com barra de progresso e quanto guardar por mês.
- **Guardar:** onde está o dinheiro (conta corrente, poupança, investimento) e simulador de crescimento com juros compostos.

## Telas

| Início | Painel |
|---|---|
| ![Início](docs/index.png) | ![Painel](docs/painel.png) |

| Lançamentos | Metas |
|---|---|
| ![Lançamentos](docs/lancamentos.png) | ![Metas](docs/metas.png) |

| Guardar |
|---|
| ![Guardar](docs/guardar.png) |

## Tecnologias

| Área | Tecnologias |
|---|---|
| Front-end | HTML, CSS e JavaScript (sem frameworks e sem bibliotecas externas) |
| Back-end | Node.js (Express) |
| Banco de dados | MySQL |
| Gráficos (planejado) | Chart.js |
| Design | Figma |

## Estrutura do projeto

```
meu-norte/
├── app.js                    servidor Express
├── package.json
├── src/
│   ├── database/             config.js (conexão) e script-tabelas.sql (banco)
│   ├── models/               SQL de cada tabela
│   ├── controllers/          validações e respostas
│   ├── routes/               URLs da API
│   └── utils/                criptografia de senha
└── public/
    ├── index.html, login.html, cadastro.html
    ├── HTML/                 painel, lançamentos, metas, guardar
    ├── css/                  variaveis.css, header.css, style.css
    ├── js/                   scripts de cada página
    └── img/                  logo
```

## Paleta de cores

As cores ficam em `public/css/variaveis.css`.

| Uso | Cor |
|---|---|
| Fundo | `#0D1117` |
| Cartões | `#161B22` |
| Destaque (botões e links) | `#58A6FF` |
| Metas, investimentos e crescimento | `#FFD23F` |
| Receitas (com `+`) | `#2EA043` |
| Despesas (com `−`) | `#F85149` |

## Como rodar

1. `npm install`
2. Execute o arquivo `src/database/script-tabelas.sql` no MySQL Workbench (cria o banco `meuNorte`).
3. Crie o arquivo `.env.dev` com os dados do seu MySQL (`DB_HOST`, `DB_DATABASE=meuNorte`, `DB_USER`, `DB_PASSWORD`, `DB_PORT`, `APP_PORT`, `APP_HOST`, `AMBIENTE_PROCESSO=desenvolvimento`).
4. `npm start`
5. Abra `http://localhost:3333/index.html` (ou a porta que você definiu).

## Status e próximos passos

- [x] Design no Figma
- [x] HTML e CSS das 7 páginas
- [x] Botão de visualizar senha
- [x] Banco de dados MySQL (usuário, categoria, lançamento, conta, meta, aporte)
- [x] Cadastro e login funcionando (senha criptografada)
- [x] Simulador de crescimento com gráfico (Chart.js)
- [ ] Lançamentos
- [ ] Painel com gráficos
- [ ] Contas (Guardar)
- [ ] Metas e aportes
- [ ] Busca de passagens mais baratas para metas de viagem (API externa)

## Autor

**Kevin Alves Silva**, estudante de Análise e Desenvolvimento de Sistemas na SPTech.

[![GitHub](https://img.shields.io/badge/GitHub-kevinz138-58A6FF?style=for-the-badge&logo=github&logoColor=0D1117)](https://github.com/kevinz138)
