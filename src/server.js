const express = require('express');
const cors = require('cors');
const tickersRoute = require('./routes/tickers');
const pricesRoute = require('./routes/prices');
const createPriceWebSockerServer = require('./ws/priceUpdates');

const app = express();
app.use(cors());

app.use("/api/tickers", tickersRoute);
app.use("/api/prices", pricesRoute);

const server = app.listen(4000, () => {
    console.log(`Backend running at http://localhost:4000`);
});

createPriceWebSockerServer(server);
