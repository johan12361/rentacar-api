import axios from 'axios'
import { generateSignatureBooking } from '../utils/generateSignature.js'
import { xmlParser } from '../utils/xmlParser.js'

import type { Credentials } from '../types/client.js'
import type { Booking } from '../types/booking.js'

export async function bookingRequest(credentials: Credentials, booking: Booking): Promise<unknown> {
  const signature = generateSignatureBooking(
    credentials.userId,
    credentials.password,
    booking.yourReference,
    booking.carGroup,
    booking.carModel
  )
  const xmlBody = `
        <Cargestion version="3.0">
          <Operacion>BookingRequest</Operacion>
          <LoginId>${credentials.userId}</LoginId>
          <YourReference>${booking.yourReference}</YourReference>
          <PickUpDate>${booking.pickupDate}</PickUpDate>
          <PickUpTime>${booking.pickupTime}</PickUpTime>
          <PickUpStationId>${booking.pickupStation}</PickUpStationId>        
          <DropOffDate>${booking.dropOffDate}</DropOffDate>
          <DropOffTime>${booking.dropOffTime}</DropOffTime>
          <DropOffStationId>${booking.dropOffStation}</DropOffStationId>        
          <CarGroup>${booking.carGroup}</CarGroup>        
          <DriverName>${booking.driverName}</DriverName>
          <DriverSurname>${booking.driverSurname}</DriverSurname>
          <CustMail>${booking.custMail}</CustMail>
          <Voucher>${booking.voucher}</Voucher>        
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
