export interface Booking {
  yourReference: string
  pickupDate: string // AAAAMMDD
  pickupTime: string // HHMM
  pickupStation: number
  dropOffDate: string
  dropOffTime: string
  dropOffStation: number

  carGroup: string
  driverName: string
  driverSurname: string
  custMail: string
  voucher: string

  carModel: string
}
