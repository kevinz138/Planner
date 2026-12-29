var express = require("express");
var router = express.Router();

var aporteController = require("../controllers/aporteController");

router.post("/", function (req, res) {
    aporteController.gravar(req, res);
});

module.exports = router;