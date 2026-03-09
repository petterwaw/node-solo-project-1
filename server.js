import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { handlePriceUpdate } from './handlers/handlePriceUpdate.js'
import { handleTransactionPost } from './handlers/handleTransactionPost.js'

const PORT = 8000

const __dirname = import.meta.dirname

const server = http.createServer( async (req, res) => {

    if (req.url.startsWith('/api')) {
        if (req.url.endsWith('/goldPriceStream')) {
            return await handlePriceUpdate(res)
        }
        else if (req.url.endsWith('/sendTransaction')) {
            return await handleTransactionPost(req)
        }
    } else {
        return await serveStatic(req, res, __dirname)
    }
})

server.listen(PORT, () => console.log('server listening'))