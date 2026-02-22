import axios from 'axios'
import { API_PREFIX } from '../enums/apiPrefix.js'
import { generateSignatureStatus } from '../utils/generateSignature.js'
import { xmlParser } from '../utils/xmlParser.js'

import type { Credentials } from '../types/client.js'

export async function getStatus(credentials: Credentials, reference: string, ourReference: string): Promise<undefined> {
  const signature = generateSignatureStatus(API_PREFIX.STATUS, credentials.userId, credentials.password, reference)
  const xmlBody = `
        <Cargestion version="3.0">
            <Operacion>GetStatus</Operacion>
            <LoginId>${credentials.userId}</LoginId>
            <YourReference>${reference}</YourReference>
            <OurReference>${ourReference}</OurReference>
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
