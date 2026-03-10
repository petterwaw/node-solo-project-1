import fs from 'node:fs/promises'
import path from 'node:path'

export async function getData() {
    try {
        const dataPath = path.join('data', 'data.json')
        const data = await fs.readFile(dataPath)
        return JSON.parse(data)
    } catch (err) {
        console.log(err)
    }
}