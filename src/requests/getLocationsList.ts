import axios from 'axios'
import { API_PREFIX } from '../enums/apiPrefix'
import { generateSignature } from '../utils/generateSignature'
import { xmlParser } from '../utils/xmlParser'

import type { Credentials } from '../types/client'

export async function getLocationsList(credentials: Credentials): Promise<unknown> {
  const signature = generateSignature(API_PREFIX.LOCATIONS, credentials.userId, credentials.password)
  const xmlBody = `
        <Cargestion version="2.0">
          <Operacion>GetLocationsList</Operacion>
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
