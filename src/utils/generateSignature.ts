import { createHash } from 'node:crypto'

import type { ApiPrefix } from '../types/enums.js'

export function generateSignature(apiPrefix: ApiPrefix, loginId: string, password: string): string {
  const payload = `${apiPrefix}${loginId}${password}`
  return createHash('sha1').update(payload).digest('hex')
}

export function generateSignatureStatus(
  apiPrefix: ApiPrefix,
  loginId: string,
  password: string,
  reference: string
): string {
  const payload = `${apiPrefix}${loginId}${reference}${password}`
  return createHash('sha1').update(payload).digest('hex')
}

export function generateSignatureBooking(
  loginId: string,
  password: string,
  reference: string,
  carGroup: string,
  carModel: string
): string {
  const payload = `${reference}${carGroup}${carModel}${loginId}${password}`
  return createHash('sha1').update(payload).digest('hex')
}
