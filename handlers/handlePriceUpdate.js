import { goldPriceUpdateEvent } from '../events/goldPriceUpdate.js'
import { getCurrentPrice } from '../utils/goldPrice.js'

export async function handlePriceUpdate(res) {
    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
    })

    res.write(`data: ${JSON.stringify({ price: await getCurrentPrice() })}\n\n`) 

    const listener = (price) => {
        res.write(`data: ${JSON.stringify({ price })}\n\n`)
    }

    goldPriceUpdateEvent.on('price-updated', listener)

    res.on('close', () => {
        goldPriceUpdateEvent.off('price-updated', listener)
    })
}