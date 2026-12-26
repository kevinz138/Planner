var express = require("express");
var router = express.Router();

var lancamentoController = require("../controllers/lancamentoController");

router.post("/", function(req, res) {
    lancamentoController.gravar(req, res);
});

module.exports = router;