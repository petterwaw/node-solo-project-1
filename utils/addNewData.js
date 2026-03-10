import fs from 'node:fs/promises'
import path from 'node:path'
import { getData } from './getData.js'

export async function addNewData(newData) {
    try {
        const data = await getData()
        data.push(newData)
        const dataToSave = JSON.stringify(data, null, '\t')

        const dataPath = path.join('data', 'data.json')
        await fs.writeFile(dataPath, dataToSave, 'utf-8')
    } catch (err) {
        console.log(err)
    }
}