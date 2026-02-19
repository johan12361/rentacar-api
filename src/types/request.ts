export interface OfferRequest {
  // Obligatorios
  pickupDate: string // AAAAMMDD
  pickupTime: string // HHMM
  pickupStation: number
  dropOffDate: string
  dropOffTime: string
  dropOffStation: number

  // Opcionales
  carGroup?: string // Ej: "A", "B", "C"
  carType?: string // Coche, Moto, etc.
  custMail?: string
  custPass?: string
}
