import { EventEmitter } from 'node:events'
import { getSimulatedGoldPrice } from '../utils/goldPrice.js'

export const goldPriceUpdateEvent = new EventEmitter()

goldPriceUpdateEvent.on('price-updated', (price) => console.log(`Price updated - current price: ${price}`))
goldPriceUpdateEvent.emit('price-updated', await getSimulatedGoldPrice())
setInterval(async () => {
    goldPriceUpdateEvent.emit('price-updated', await getSimulatedGoldPrice())
}, 10000)
