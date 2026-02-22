// requests
import { getCarsGroups } from '../requests/getCarsGroups.js'
import { getLocationsList } from '../requests/getLocationsList.js'
import { getGroupsDefinitions } from '../requests/getGroupsDefinitions.js'
import { getEquipmentDefinitions } from '../requests/getEquipmentDefinitions.js'
import { getGroupOffers } from '../requests/getGroupOffers.js'
import { getStatus } from '../requests/getStatus.js'
import { bookingRequest } from '../requests/bookingRequest.js'

// utils
import { formatDatetime } from '../utils/formaDatetime.js'

import type { Credentials, GetGroupOffersPayload, BookingPayload } from '../types/client.js'

export class Client {
  private readonly credentials: Credentials

  constructor(credentials: Credentials) {
    this.credentials = credentials
  }

  public async getCarsGroups(carGroup: string): Promise<unknown> {
    return await getCarsGroups(this.credentials, carGroup)
  }

  public async getLocationsList(): Promise<unknown> {
    return await getLocationsList(this.credentials)
  }

  public async getGroupsDefinitions(): Promise<unknown> {
    return await getGroupsDefinitions(this.credentials)
  }

  public async getEquipmentDefinitions(): Promise<unknown> {
    return await getEquipmentDefinitions(this.credentials)
  }

  public async getGroupOffers(payload: GetGroupOffersPayload): Promise<unknown> {
    const [pickupDate, pickupTime] = formatDatetime(payload.pickupDatetime)
    const [dropOffDate, dropOffTime] = formatDatetime(payload.dropOffDatetime)
    const offerRequest = {
      pickupDate,
      pickupTime,
      dropOffDate,
      dropOffTime,
      pickupStation: payload.pickupStation,
      dropOffStation: payload.dropOffStation
    }
    return await getGroupOffers(this.credentials, offerRequest)
  }

  public async getStatus(reference: string, ourReference: string): Promise<unknown> {
    return await getStatus(this.credentials, reference, ourReference)
  }

  public async booking(booking: BookingPayload): Promise<unknown> {
    const [pickupDate, pickupTime] = formatDatetime(booking.pickupDatetime)
    const [dropOffDate, dropOffTime] = formatDatetime(booking.dropOffDatetime)
    const bookingRequestPayload = {
      ...booking,
      pickupDate,
      pickupTime,
      dropOffDate,
      dropOffTime
    }
    return await bookingRequest(this.credentials, bookingRequestPayload)
  }
}
