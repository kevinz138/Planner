var express = require("express");
var router = express.Router();

var lancamentoController = require("../controllers/lancamentoController");

router.post("/", function (req, res) {
    lancamentoController.gravar(req, res);
});

router.get("/:idUsuario", function (req, res) {
    lancamentoController.listar(req, res);
});

router.delete("/:idLancamento/:idUsuario", function (req, res) {
    lancamentoController.excluir(req, res);
});

module.exports = router;