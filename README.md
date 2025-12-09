#  Market Price Tracker

A real-time stock and cryptocurrency price tracking backend built with **Node.js**, **Express**, and **WebSocket**. The application simulates and broadcasts market price updates for a set of predefined tickers such as `AAPL`, `GOOGL`, `BTC-USD`, and more.

---

## Table of Contents

- [Introduction](#-introduction)
- [Features](#-features)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [WebSocket Interface](#-websocket-interface)
- [Configuration](#-configuration)
- [Dependencies](#-dependencies)
- [Examples](#-examples)
- [Troubleshooting](#-troubleshooting)
- [Contributors](#-contributors)
- [License](#-license)

---

##  Introduction

This project provides a backend service that:
- Exposes a REST API for retrieving current stock/crypto tickers and their price history.
- Uses a WebSocket server to push real-time price updates every second.
- Simulates price fluctuations using a random walk algorithm.

---

## Features

- Real-time price updates for multiple tickers.
- RESTful API to fetch tickers and price history.
- WebSocket server for pushing updates.
- Simulated price changes.
- Lightweight and easy to extend.

---

##  Installation

```bash
git clone <repository-url>
cd <project-directory>
npm install
```

---

## Usage

To start the server:

```bash
node server.js
```

Once running:
- REST API is available at `http://localhost:4000/api/`
- WebSocket server is attached to the same port

---

## API Endpoints

### GET `/api/tickers`
Returns a list of all tracked tickers.

**Response:**
```json
["AAPL", "AMZN", "GOOGL", "MSFT", "NVDA", "TSLA", "F", "GM", "BTC-USD", "ETH-USD"]
```

---

### GET `/api/prices/:ticker/history`
Returns the historical prices for a specific ticker.

**Example:**  
`GET /api/prices/AAPL/history`

**Response:**
```json
[
  { "price": 278.95, "timestamp": 1702159084000 },
  { "price": 279.12, "timestamp": 1702159085000 }
]
```

---

## WebSocket Interface

### URL: `ws://localhost:4000`

Once connected:
- The client receives an **initial** message with all current prices:
```json
{
  "type": "initial",
  "prices": {
    "AAPL": 278.78,
    "AMZN": 229.53
  }
}
```

- Every second, the client receives an **update** message with the latest prices:
```json
{
  "type": "update",
  "marketUpdates": {
    "AAPL": { "price": 279.01, "timestamp": 1702159089000 }
  }
}
```

---

##  Configuration

No external configuration is required. The ticker list and price generation logic are hardcoded in `market.js`. Ticker symbols can be customized in the `tickers` array.

---

## Dependencies

- `express` â Web framework for Node.js
- `cors` â Enables CORS support
- `ws` â WebSocket support

Installed via:
```bash
npm install express cors ws
```

---

##  Examples

### Connect to WebSocket using JavaScript:
```js
const socket = new WebSocket("ws://localhost:4000");
socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === "update") {
    console.log("New Prices:", data.marketUpdates);
  }
};
```

---

##  Troubleshooting

- **CORS errors?** Ensure your frontend uses matching origin and ports.
- **No data from WebSocket?** Confirm the client remains connected and the server is running.
- **Ticker not found?** Ensure the ticker name is spelled correctly and exists in the supported list.

---

## Contributors

- Maintainer: *Kristiyan Dimitrov*

---

## License

This project is licensed under the [MIT License](LICENSE).
