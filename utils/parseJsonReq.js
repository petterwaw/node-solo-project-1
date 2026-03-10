export async function parseJsonReq(req) {
    let body = ''

    for await (const chunk of req) {
        body += chunk
    }

    try {
        return JSON.parse(body)
    } catch (err) {
        throw new Error(`Invalid JSON format of req, error: ${err}`)
    }
}