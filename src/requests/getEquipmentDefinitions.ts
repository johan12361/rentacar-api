import axios from 'axios'
import { API_PREFIX } from '../enums/apiPrefix.js'
import { generateSignature } from '../utils/generateSignature.js'
import { xmlParser } from '../utils/xmlParser.js'

import type { Credentials } from '../types/client.js'

export async function getEquipmentDefinitions(credentials: Credentials): Promise<undefined> {
  const signature = generateSignature(API_PREFIX.LOCATIONS, credentials.userId, credentials.password)
  const xmlBody = `
        <Cargestion version="3.0">
            <Operacion>GetEquipmentDefinitions</Operacion>
            <LoginId>${credentials.userId}</LoginId>
            <Signature>${signature}</Signature>
        </Cargestion>
        `.trim()

  const response = await axios.post<string>(credentials.url, xmlBody, {
    headers: {
      'Content-Type': 'text/xml',
      Accept: 'text/xml'
    }
  })
  const rawJson = xmlParser.parse(response.data)

  return rawJson.Cargestion
}
