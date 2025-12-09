const express = require('express');
const router = express.Router();
const market = require('../market')


router.get("/", (req, res) => {
    res.json(market.getTickers());
});

module.exports = router;