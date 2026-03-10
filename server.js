import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { handlePriceUpdate } from './handlers/handlePriceUpdate.js'
import { handleTransactionPost } from './handlers/handleTransactionPost.js'
import { handleTransactionsGet } from './handlers/handleTransactionsGet.js'

const PORT = 8000

const __dirname = import.meta.dirname

const server = http.createServer( async (req, res) => {

    if (req.url.startsWith('/api')) {
        if (req.url.endsWith('/goldPriceStream')) {
            return await handlePriceUpdate(res)
        }
        else if (req.url.endsWith('/sendTransaction')) {
            return await handleTransactionPost(req, res)
        } else if(req.url.endsWith('/getTransactions')) {
            return await handleTransactionsGet(res)
        }
    } else {
        return await serveStatic(req, res, __dirname)
    }
})

server.listen(PORT, () => console.log('server listening'))