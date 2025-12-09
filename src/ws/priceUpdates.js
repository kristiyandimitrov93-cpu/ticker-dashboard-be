const {WebSocketServer} = require('ws');
const market = require('../market')

function createPriceWebSockerServer (server){
    const webSocketServer = new WebSocketServer({server});
    webSocketServer.on('connection', (socket) => {
        console.log("Client connected");
        socket.send(JSON.stringify({
            type: 'initial',
            prices: market.getCurrentPrices()
        }))
    })

    setInterval(() => {
        const marketUpdates = market.updatePrices()

        const message = JSON.stringify({
            type: 'update',
            marketUpdates
        })

        webSocketServer.clients.forEach(client => {
            if(client.readyState === WebSocket.OPEN) {
                client.send(message)
            }
        });
    }, 1000)
}

module.exports = createPriceWebSockerServer;