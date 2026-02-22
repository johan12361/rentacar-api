import axios from 'axios'
import { API_PREFIX } from '../enums/apiPrefix.js'
import { generateSignature } from '../utils/generateSignature.js'
import { xmlParser } from '../utils/xmlParser.js'

import type { Credentials } from '../types/client.js'
import type { OfferRequest } from '../types/request.js'

export async function getGroupOffers(credentials: Credentials, offerRequest: OfferRequest): Promise<undefined> {
  const signature = generateSignature(API_PREFIX.OFFERS, credentials.userId, credentials.password)

  const optionalTags: string[] = []

  // grupo de coche y tipo de coche
  if (offerRequest.carGroup) optionalTags.push(`<CarGroup>${offerRequest.carGroup}</CarGroup>`)
  if (offerRequest.carType) optionalTags.push(`<CarType>${offerRequest.carType}</CarType>`)

  // El mail y pass
  if (offerRequest.custMail && offerRequest.custPass) {
    optionalTags.push(`<CustMail>${offerRequest.custMail}</CustMail>`)
    optionalTags.push(`<CustPass>${offerRequest.custPass}</CustPass>`)
  }

  const xmlBody = `
    <Cargestion version="3.0">
        <Operacion>GetGroupOffers</Operacion>
        <LoginId>${credentials.userId}</LoginId>
        <PickUpDate>${offerRequest.pickupDate}</PickUpDate>
        <PickUpTime>${offerRequest.pickupTime}</PickUpTime>
        <PickUpStationId>${offerRequest.pickupStation}</PickUpStationId>
        <DropOffDate>${offerRequest.dropOffDate}</DropOffDate>
        <DropOffTime>${offerRequest.dropOffTime}</DropOffTime>
        <DropOffStationId>${offerRequest.dropOffStation}</DropOffStationId>
        ${optionalTags.join('\n        ')}
        <Signature>${signature}</Signature>
    </Cargestion>`.trim()

  const response = await axios.post<string>(credentials.url, xmlBody, {
    headers: {
      'Content-Type': 'text/xml',
      Accept: 'text/xml'
    }
  })
  const rawJson = xmlParser.parse(response.data)

  return rawJson.Cargestion
}
