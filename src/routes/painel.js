var express = require("express");
var router = express.Router();

var painelController = require("../controllers/painelController");

router.get("/totais/:idUsuario", function (req, res) {
    painelController.totais(req, res);
});

router.get("/resumo/:idUsuario", function (req, res) {
    painelController.resumoMes(req, res);
});

module.exports = router;