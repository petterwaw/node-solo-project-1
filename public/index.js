const priceDisplay = document.getElementById('price-display')
const investmentAmount = document.getElementById('investment-amount')
const form = document.getElementById('investment-form')
const amountInput = document.getElementById('investment-amount')

const eventSource = new EventSource('/api/goldPriceStream')

eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    priceDisplay.textContent = data.price
}

eventSource.onerror = (err) => {
    console.log(`There was an error with price stream: ${err}`)
    eventSource.close()
}

form.addEventListener('submit', async (e) => {
    e.preventDefault()


    try {
        const amount = amountInput.value
        const payload = {
            amount: amount
        }
        console.log(amount)

        fetch('/api/sendTransaction',{
            method: 'POST',
            headers: {'Content-Type': 'aplication/json'},
            body: JSON.stringify(payload)
        })

        amountInput.value = null
    } catch (err) {
        console.error("Error:", err)
    }
    
})