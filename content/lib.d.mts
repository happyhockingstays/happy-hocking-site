import type { Cabin, CabinSummary, Guidebook, PostMeta } from '../src/lib/types'

export const ROOT: string
export const SITE_URL: string
export function loadCabins(): Cabin[]
export function cabinSummary(c: Cabin): CabinSummary
export function loadPosts(opts?: { includeDrafts?: boolean }): PostMeta[]
export function loadGuidebooks(): Guidebook[]
