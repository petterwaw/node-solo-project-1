const transactionsList = document.getElementById('transactions-list')

let priceNow = null

const eventSource = new EventSource('/api/goldPriceStream')
eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    priceNow = data.price
    renderTransactions(lastTransactions)
}

let lastTransactions = []

function renderTransactions(transactions) {
    lastTransactions = transactions
    transactionsList.innerHTML = ''

    if (!transactions || transactions.length === 0) {
        transactionsList.innerHTML = '<li class="transaction-empty">No transactions yet.</li>'
        return
    }

    transactions.forEach(t => {
        const currentValue = priceNow ? (Number(t.amountBought) * priceNow).toFixed(2) : '---'
        const li = document.createElement('li')
        li.classList.add('transaction-item')
        li.innerHTML = `
            <span class="transaction-amount">£${Number(t.boughtFor).toFixed(2)}</span>
            <span class="transaction-date">${new Date(t.timestamp).toLocaleString()}</span>
            <span class="transaction-id">Bought: ${t.amountBought} oz &nbsp;|&nbsp; Now: £${currentValue}</span>
        `
        transactionsList.appendChild(li)
    })
}

async function getTransactions() {
    try {
        const data = await fetch('./api/getTransactions')
        const response = await data.json()
        renderTransactions(response)
    } catch (err) {
        console.error("Error:", err)
    }
}

getTransactions()