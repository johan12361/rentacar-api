// requests
import { getCarsGroups } from '../requests/getCarsGroups'
import { getLocationsList } from '../requests/getLocationsList'
import { getGroupsDefinitions } from '../requests/getGroupsDefinitions'
import { getEquipmentDefinitions } from '../requests/getEquipmentDefinitions'
import { getGroupOffers } from '../requests/getGroupOffers'

// utils
import { formatDatetime } from '../utils/formaDatetime'

import type { Credentials, GetGroupOffersPayload } from '../types/client'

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
}
