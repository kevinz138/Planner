-- ============================================================
--  MEU NORTE - Script do banco de dados (MySQL)
--  Nomes em camelCase, sem underline.
--  PK = idNomeDaTabela   |   FK = fkNomeDaTabela
--  Para recriar do zero, rode o arquivo inteiro de novo.
-- ============================================================

DROP DATABASE IF EXISTS meuNorte;
CREATE DATABASE meuNorte;
USE meuNorte;

-- ------------------------------------------------------------
-- usuario: quem usa o sistema
-- ------------------------------------------------------------
CREATE TABLE usuario (
    idUsuario    INT PRIMARY KEY AUTO_INCREMENT,
    nome         VARCHAR(80)  NOT NULL,
    email        VARCHAR(100) NOT NULL UNIQUE,
    senha        VARCHAR(200) NOT NULL,           -- guarda a senha criptografada (sal:hash)
    dataCadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- categoria: lista fixa (igual para todos os usuários)
-- tipo diz se a categoria é de entrada ou de saída
-- ------------------------------------------------------------
CREATE TABLE categoria (
    idCategoria INT PRIMARY KEY AUTO_INCREMENT,
    nome        VARCHAR(40) NOT NULL,
    tipo        VARCHAR(7)  NOT NULL,
    CONSTRAINT chkCategoriaTipo CHECK (tipo IN ('entrada', 'saida'))
);

-- ------------------------------------------------------------
-- lancamento: cada entrada ou saída de dinheiro
-- (se é entrada ou saída vem da categoria)
-- ------------------------------------------------------------
CREATE TABLE lancamento (
    idLancamento   INT PRIMARY KEY AUTO_INCREMENT,
    fkUsuario      INT NOT NULL,
    fkCategoria    INT NOT NULL,
    valor          DECIMAL(12,2) NOT NULL,
    descricao      VARCHAR(100),
    dataLancamento DATE NOT NULL,
    CONSTRAINT fkLancamentoUsuario   FOREIGN KEY (fkUsuario)   REFERENCES usuario(idUsuario)     ON DELETE CASCADE,
    CONSTRAINT fkLancamentoCategoria FOREIGN KEY (fkCategoria) REFERENCES categoria(idCategoria),
    CONSTRAINT chkLancamentoValor    CHECK (valor > 0)
);

-- ------------------------------------------------------------
-- conta: onde o dinheiro está guardado (tela Guardar)
-- ------------------------------------------------------------
CREATE TABLE conta (
    idConta   INT PRIMARY KEY AUTO_INCREMENT,
    fkUsuario INT NOT NULL,
    nome      VARCHAR(50) NOT NULL,
    tipo      VARCHAR(20) NOT NULL,
    saldo     DECIMAL(12,2) NOT NULL DEFAULT 0,
    CONSTRAINT fkContaUsuario FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario) ON DELETE CASCADE,
    CONSTRAINT chkContaTipo   CHECK (tipo IN ('corrente', 'poupanca', 'investimento', 'valeAlimentacao', 'outro'))
);

-- ------------------------------------------------------------
-- meta: objetivos (viagem, casa própria, estudos, reserva, outro)
-- destino, dias, valorPassagem e gastoPorDia só são usados quando tipo = 'viagem'
-- ------------------------------------------------------------
CREATE TABLE meta (
    idMeta        INT PRIMARY KEY AUTO_INCREMENT,
    fkUsuario     INT NOT NULL,
    nome          VARCHAR(60) NOT NULL,
    tipo          VARCHAR(20) NOT NULL,
    valorTotal    DECIMAL(12,2) NOT NULL,
    valorInicial  DECIMAL(12,2) NOT NULL DEFAULT 0,   -- "quanto já tenho" quando criou a meta
    prazoMeses    INT NOT NULL,
    destino       VARCHAR(60),
    dias          INT,
    valorPassagem DECIMAL(12,2),
    gastoPorDia   DECIMAL(12,2),
    dataCriacao   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fkMetaUsuario  FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario) ON DELETE CASCADE,
    CONSTRAINT chkMetaTipo    CHECK (tipo IN ('viagem', 'casaPropria', 'estudos', 'reserva', 'outro')),
    CONSTRAINT chkMetaValor   CHECK (valorTotal > 0),
    CONSTRAINT chkMetaPrazo   CHECK (prazoMeses > 0)
);

-- ------------------------------------------------------------
-- aporte: cada vez que o usuário guarda dinheiro em uma meta
-- (guardado da meta = valorInicial + soma dos aportes)
-- ------------------------------------------------------------
CREATE TABLE aporte (
    idAporte   INT PRIMARY KEY AUTO_INCREMENT,
    fkMeta     INT NOT NULL,
    valor      DECIMAL(12,2) NOT NULL,
    dataAporte DATE NOT NULL,
    CONSTRAINT fkAporteMeta  FOREIGN KEY (fkMeta) REFERENCES meta(idMeta) ON DELETE CASCADE,
    CONSTRAINT chkAporteValor CHECK (valor > 0)
);

-- ------------------------------------------------------------
-- Dados fixos: categorias (não são dados de teste, o sistema precisa delas)
-- ------------------------------------------------------------
INSERT INTO categoria (nome, tipo) VALUES
    ('Salário', 'entrada'),
    ('Vale-alimentação', 'entrada'),
    ('Outras rendas', 'entrada'),
    ('Moradia', 'saida'),
    ('Alimentação', 'saida'),
    ('Transporte', 'saida'),
    ('Lazer', 'saida'),
    ('Saúde', 'saida'),
    ('Outros', 'saida');

-- ------------------------------------------------------------
-- Consultas para conferir
-- ------------------------------------------------------------
-- SELECT * FROM usuario;
-- SELECT * FROM categoria;
-- SELECT * FROM lancamento;
