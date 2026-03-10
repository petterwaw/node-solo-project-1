const priceDisplay = document.getElementById('price-display')
const investmentAmount = document.getElementById('investment-amount')
const form = document.getElementById('investment-form')
const amountInput = document.getElementById('investment-amount')

const eventSource = new EventSource('/api/goldPriceStream')

let priceNow

eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    priceDisplay.textContent = data.price
    priceNow = data.price
}

eventSource.onerror = (err) => {
    console.log(`There was an error with price stream: ${err}`)
    eventSource.close()
}

form.addEventListener('submit', async (e) => {
    e.preventDefault()


    try {
        const boughtFor = amountInput.value
        const amountBought = Number.parseFloat(boughtFor/priceNow).toFixed(4)
        const payload = {
            id: crypto.randomUUID(),
            boughtFor: boughtFor,
            amountBought: amountBought,
            timestamp: new Date().toISOString()
        }
        console.log(payload)

        const response = await fetch('./api/sendTransaction',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        })

        amountInput.value = null
    } catch (err) {
        console.error("Error:", err)
    }
    
})