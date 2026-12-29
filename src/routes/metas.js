var express = require("express");
var router = express.Router();

var metaController = require("../controllers/metaController");

router.post("/", function (req, res) {
    metaController.gravar(req, res);
});

router.get("/:idUsuario", function (req, res) {
    metaController.listar(req, res);
});

router.delete("/:idMeta/:idUsuario", function (req, res) {
    metaController.excluir(req, res);
});

module.exports = router;