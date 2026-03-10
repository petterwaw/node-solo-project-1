import { sendResponse } from '../utils/sendResponse.js'
import { getData } from '../utils/getData.js'

export async function handleTransactionsGet(res) {
    try {
        const data = await getData()
        const payload = JSON.stringify(data)
        sendResponse(res, 200, 'application/json', payload)
    } catch (err) {
        console.log(err)
    }
}