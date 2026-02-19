import type { API_PREFIX } from "../enums/apiPrefix"

export type ApiPrefix = (typeof API_PREFIX)[keyof typeof API_PREFIX]
