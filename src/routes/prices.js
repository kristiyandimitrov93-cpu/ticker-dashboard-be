const express = require('express');
const router = express.Router();
const market = require('../market')

router.get('/:ticker/history', (req, res) => {
    const ticker = req.params.ticker;
    const history = market.getHistory(ticker);

    if(!history){
        return res.status(404).json({error:'No history found for ticker: ' + ticker});
    }

    res.json(history)
})

module.exports = router;