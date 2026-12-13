import type { Lang } from '../lib/brand'
import { ar } from './ar'
import { en } from './en'
import type { SiteContent } from './types'

export const content: Record<Lang, SiteContent> = { ar, en }
export type { SiteContent } from './types'
