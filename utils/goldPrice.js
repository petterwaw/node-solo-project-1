let currentPrice = 3200.00

export async function getSimulatedGoldPrice() {
    const change = (Math.random() - 0.5) * 20
    currentPrice = parseFloat((currentPrice + change).toFixed(2))
    return currentPrice
}

export async function getCurrentPrice() {
    return currentPrice
}
