import { parseJsonReq } from '../utils/parseJsonReq.js'
import { sendResponse } from '../utils/sendResponse.js'
import { addNewData } from '../utils/addNewData.js'

export async function handleTransactionPost(req, res) {
    try {
        const data = await parseJsonReq(req)
        console.log(`Amount paid: ${data.boughtFor}`)
        sendResponse(res, 200, "application/json", 'transaction recived on the server')
        await addNewData(data)
    } catch (err) {
        console.log(`There was an error with reciving a req: ${err}`)
    }
}