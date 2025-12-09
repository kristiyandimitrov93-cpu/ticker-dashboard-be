const tickers = ['AAPL', 'AMZN', 'GOOGL', 'MSFT', 'NVDA', 'TSLA', 'F', 'GM','BTC-USD', 'ETH-USD']

let currentPrices = {
    AAPL: 278.78,
    AMZN: 229.53,
    GOOGL: 321.27,
    MSFT: 483.16,
    NVDA: 182.41,
    TSLA: 455.00,
    F: 13.03,
    GM: 76.05,
    "BTC-USD": 91228.00,
    "ETH-USD": 3123.69
};

let priceHistory ={}
tickers.forEach(ticker => {priceHistory[ticker] = []})

function priceChange(price) {
    const change = (Math.random() - 0.5) * 2
    return Math.round((price + change) * 100)/ 100
}

function updatePrices (){
    const updatedPrices = {}
    for (const  ticker of tickers){
        const updatedPrice = priceChange(currentPrices[ticker])
        currentPrices[ticker] = updatedPrice
        const update = {
            price: updatedPrice,
            timestamp: Date.now(),
        }
        priceHistory[ticker].push(update)
        updatedPrices[ticker] ={...update}
    }
    return updatedPrices
}

module.exports = {
    updatePrices,
    getTickers: () => tickers,
    getHistory: (ticker) => priceHistory[ticker],
    getCurrentPrices: () => currentPrices,
};