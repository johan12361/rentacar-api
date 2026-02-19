export interface Credentials {
  url: string
  userId: string
  password: string
}

export interface GetGroupOffersPayload {
  pickupDatetime: Date
  dropOffDatetime: Date
  pickupStation: number
  dropOffStation: number

  // Opcionales
  carGroup?: string
  carType?: string
  custMail?: string
  custPass?: string
}
