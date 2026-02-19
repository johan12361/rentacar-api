import { createHash } from "node:crypto"

import type { ApiPrefix } from "../types/enums"

export function generateSignature(apiPrefix: ApiPrefix, loginId: string, password: string): string {
	const payload = `${apiPrefix}${loginId}${password}`
	return createHash("sha1").update(payload).digest("hex")
}
