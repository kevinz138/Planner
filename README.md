<p align="center"><img src="public/img/readme/banner.svg" alt="Meu Norte, seu dinheiro com direção" width="1000"></p>

<div align="center">

**Controle o que entra e o que sai, crie metas e veja seu dinheiro crescer.**

![Node.js](https://img.shields.io/badge/Node.js-58A6FF?style=for-the-badge&logo=nodedotjs&logoColor=0D1117)
![Express](https://img.shields.io/badge/Express-58A6FF?style=for-the-badge&logo=express&logoColor=0D1117)
![MySQL](https://img.shields.io/badge/MySQL-58A6FF?style=for-the-badge&logo=mysql&logoColor=0D1117)
![Chart.js](https://img.shields.io/badge/Chart.js-58A6FF?style=for-the-badge&logo=chartdotjs&logoColor=0D1117)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-FFD23F?style=for-the-badge)

> “Seu dinheiro, com direção.”

<p align="center"><img src="public/img/readme/divisor.svg" alt="" width="880"></p>

## 🧭 Sobre o projeto

O **Meu Norte** é um planner financeiro pessoal, feito como projeto de estudo e portfólio. A ideia é simples: ajudar uma pessoa a organizar o dinheiro em um só lugar, vendo o que entra, o que sai e quanto falta para chegar nos seus objetivos.

Existem muitos aplicativos de finanças por aí, e este não quer competir com nenhum deles. **Ele não é um produto oficial, não pertence a nenhuma empresa ou banco e não existe um site no ar para criar conta.**

O código parte do template **Web Data Viz** da SPTech ([BandTec/web-data-viz](https://github.com/BandTec/web-data-viz)), que traz a base de cadastro, login, conexão com o banco e gráficos. Em cima dele foram feitos o design, as telas e a estrutura do banco do planner.

<p align="center"><img src="public/img/readme/pilares.svg" alt="Controle seus gastos, realize seus objetivos e veja o dinheiro crescer" width="880"></p>

</div>

## 🔒 Seus dados ficam com você

O Meu Norte **não é um serviço online**: não existe um servidor meu guardando contas ou lançamentos. Você roda o projeto na sua própria máquina (ou em uma máquina virtual ou servidor seu), e tudo acontece ali:

- o **servidor** (Node.js) entrega as páginas;
- o **banco** (MySQL) guarda lançamentos, contas e metas;
- **nada é enviado ao autor**, que não tem acesso a nenhum dado seu.

Rodando só no seu computador, só você enxerga os dados. A única conexão externa é o Chart.js, carregado de um CDN, sem nenhum dado financeiro.

## ⚠️ Avisos importantes

- **Sem vínculo.** Não há ligação com bancos, corretoras ou qualquer marca.
- **Não é aconselhamento financeiro.** O simulador é uma conta simples de juros compostos, só para ilustrar.
- **Segurança básica.** As senhas ficam sem criptografia na tabela `usuario` e o servidor confia no id enviado pelo navegador. Não use uma senha que você usa em outros lugares e não exponha o servidor à internet.
- **Backup por sua conta.** Os dados existem só no seu banco, então faça cópias você mesmo.

## ✨ Funcionalidades

- **Início:** apresentação curta do projeto.
- **Cadastro e login:** com regras de senha que mudam de cor enquanto a pessoa digita e botão para mostrar a senha.
- **Painel:** resumo do mês (entrou, saiu, sobrou, guardado nas metas) e gráficos de gastos por categoria e de entradas x saídas.
- **Lançamentos:** registro de entradas e saídas, com filtros por mês, tipo e categoria.
- **Metas:** viagem, casa própria, estudos ou reserva, com barra de progresso e quanto guardar por mês.
- **Guardar:** onde está o dinheiro (conta corrente, poupança, investimento) e simulador de crescimento com juros compostos.

<p align="center"><img src="public/img/readme/divisor.svg" alt="" width="880"></p>

<div align="center">

## 🎨 Identidade visual

O visual é escuro, limpo e simples. O **azul** guia a navegação, o **dourado** aparece só onde o dinheiro cresce (metas, investimentos e simulador), o **verde** é para o que entra e o **vermelho** para o que sai.

<table>
  <tr>
    <td align="center" width="140"><img src="public/img/logo.svg" width="100" alt="Logo Meu Norte"></td>
    <td>
      <b>Logo: a bússola</b><br>
      Uma bússola com a agulha apontando o norte, que dá nome ao projeto. A parte dourada da agulha lembra a direção para onde o dinheiro vai.
    </td>
  </tr>
</table>

<p align="center"><img src="public/img/readme/paleta.svg" alt="Paleta de cores do projeto" width="880"></p>

As cores ficam todas em `public/css/variaveis.css`. Para mudar uma cor do projeto inteiro, basta alterar lá.

**Ícones do menu**, desenhados para o projeto, no mesmo estilo de traço fino:

<p align="center"><img src="public/img/readme/icones.svg" alt="Ícones do menu: início, painel, lançamentos, metas, guardar, entrar e sair" width="880"></p>

<p align="center"><img src="public/img/readme/divisor.svg" alt="" width="880"></p>

## 🚀 Como rodar no seu computador

### O que você precisa ter instalado

| Programa | Para quê | Link |
|---|---|---|
| Node.js (versão 18 ou mais nova) | roda o servidor | [nodejs.org](https://nodejs.org) |
| MySQL Server e MySQL Workbench | guarda os dados | [dev.mysql.com](https://dev.mysql.com/downloads/) |
| Git | baixa o projeto | [git-scm.com](https://git-scm.com) |

### Passo a passo

</div>

**1. Baixe o projeto**

```bash
git clone https://github.com/kevinz138/Planner.git
```

**2. Instale as dependências**

```bash
npm install
```

**3. Crie o banco de dados**

Abra o MySQL Workbench, abra o arquivo `src/database/script-tabelas.sql` e execute tudo (ícone do raio). Isso cria o banco `meuNorte`, as tabelas e as categorias.

> O script apaga e recria o banco `meuNorte`. Se você já tem dados nele, eles serão perdidos.

**4. Configure o ambiente**

Crie na raiz do projeto um arquivo chamado `.env.dev` com os dados do **seu** MySQL:

```
AMBIENTE_PROCESSO=desenvolvimento

DB_HOST=localhost
DB_DATABASE=meuNorte
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_PORT=3306

APP_PORT=3333
APP_HOST=localhost
```

> O `.env.dev` fica fora do Git (está no `.gitignore`) porque contém a senha do banco. Nunca suba esse arquivo.

**5. Inicie o servidor**

```bash
npm start
```

**6. Abra no navegador**

```
http://localhost:3333/index.html
```

Use a porta que você colocou em `APP_PORT`. Sempre abra pelo endereço `localhost`: abrir o arquivo HTML direto da pasta não funciona, porque as páginas dependem do servidor.

**Em máquina virtual ou servidor próprio:** os passos são os mesmos, dentro dessa máquina, trocando `localhost` pelo endereço dela. Quem alcançar esse endereço na rede consegue abrir o site.

<div align="center">

### Problemas comuns

| Problema | O que fazer |
|---|---|
| Página sem estilo | Abra por `http://localhost:PORTA/...`, e não clicando no arquivo |
| `Cannot find module` | Rode `npm install` |
| `Access denied` ou `ECONNREFUSED` | Confira `DB_USER`, `DB_PASSWORD` e `DB_PORT` no `.env.dev` e veja se o MySQL está ligado |
| `Unknown database 'meuNorte'` | Execute o script `script-tabelas.sql` no Workbench |
| Mudei o código e nada mudou | Pare o servidor (Ctrl+C) e rode `npm start` de novo |

<p align="center"><img src="public/img/readme/divisor.svg" alt="" width="880"></p>

## 🗄️ Banco de dados

O banco `meuNorte` tem 6 tabelas. Os nomes seguem camelCase, sem underline: chaves primárias como `idUsuario` e estrangeiras como `fkUsuario`.

</div>

```mermaid
erDiagram
    usuario ||--o{ lancamento : registra
    categoria ||--o{ lancamento : classifica
    usuario ||--o{ conta : possui
    usuario ||--o{ meta : define
    meta ||--o{ aporte : recebe

    usuario {
        int idUsuario PK
        varchar nome
        varchar email
        varchar senha
    }
    categoria {
        int idCategoria PK
        varchar nome
        varchar tipo
    }
    lancamento {
        int idLancamento PK
        int fkUsuario FK
        int fkCategoria FK
        decimal valor
        date dataLancamento
    }
    conta {
        int idConta PK
        int fkUsuario FK
        varchar nome
        decimal saldo
    }
    meta {
        int idMeta PK
        int fkUsuario FK
        varchar nome
        decimal valorTotal
        int prazoMeses
    }
    aporte {
        int idAporte PK
        int fkMeta FK
        decimal valor
        date dataAporte
    }
```

<div align="center">

## 🔌 Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| POST | `/usuarios/cadastrar` | cria uma conta (`nomeServer`, `emailServer`, `senhaServer`) |
| POST | `/usuarios/autenticar` | faz login (`emailServer`, `senhaServer`) |
| GET | `/categorias` | lista as categorias de entrada e saída |
| POST | `/lancamentos` | grava um lançamento (`idUsuarioServer`, `idCategoriaServer`, `valorServer`, `descricaoServer`, `dataServer`) |
| GET | `/painel/totais/:idUsuario` | total que entrou e saiu no mês atual |

As demais rotas (listar lançamentos, gastos por categoria, contas e metas) serão adicionadas conforme cada etapa for concluída.

## 📁 Estrutura do projeto

</div>

```
Planner/
├── src/
│   ├── database/      conexão (config.js) e script do banco
│   ├── models/        SQL de cada tabela
│   ├── controllers/   validações e respostas
│   └── routes/        URLs da API
├── public/
│   ├── css/           variaveis.css, header.css e style.css
│   ├── HTML/          início, login e cadastro
│   ├── dashboard/     painel, lançamentos, metas e guardar
│   ├── img/           logo, ícones e imagens do README
│   └── js/            scripts das páginas
└── app.js             servidor Express
```

<div align="center">

## 🔗 Créditos e ferramentas

</div>

- [Web Data Viz (SPTech)](https://github.com/BandTec/web-data-viz): template base do projeto
- [Chart.js](https://www.chartjs.org): gráficos
- [Figma](https://www.figma.com): design das telas
- [Shields.io](https://shields.io): selos deste README

<p align="center"><img src="public/img/readme/divisor.svg" alt="" width="880"></p>

<div align="center">

## ✍️ Autor

**Kevin Alves Silva**.

[![GitHub](https://img.shields.io/badge/GitHub-kevinz138-58A6FF?style=for-the-badge&logo=github&logoColor=0D1117)](https://github.com/kevinz138)

<p align="center"><img src="public/img/readme/rodape.svg" alt="" width="880"></p>

</div>