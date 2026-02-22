import axios from 'axios'
import { API_PREFIX } from '../enums/apiPrefix.js'
import { generateSignature } from '../utils/generateSignature.js'
import { xmlParser } from '../utils/xmlParser.js'

import type { Credentials } from '../types/client.js'

//FIX no funciona el endpoint
export async function getCarsGroups(credentials: Credentials, carGroup: string): Promise<undefined> {
  const signature = generateSignature(API_PREFIX.CARSGROUPS, credentials.userId, credentials.password)
  const xmlBody = `
        <Cargestion version="2.0">
            <Operacion>GetCarsGroups</Operacion>
            <LoginId>${credentials.userId}</LoginId>
            <CarGroup>${carGroup}</CarGroup>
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
