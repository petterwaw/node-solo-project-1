import { parseJsonReq } from '../utils/parseJsonReq.js'

export async function handleTransactionPost(req) {
    try {
        const data = await parseJsonReq(req)
        console.log(`Amount paid: ${JSON.stringify(Number(data.amount))}`)
    } catch (err) {
        console.log(`There was an error with reciving a req: ${err}`)
    }
}