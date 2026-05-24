import type { CmsRelation } from './types'

export const isObjectRelation = <T extends object>(value: CmsRelation<T>): value is T =>
  typeof value === 'object' && value !== null

export const relationId = <T extends { id?: number | string }>(value: CmsRelation<T>) => {
  if (isObjectRelation(value)) {
    return value.id
  }

  return value
}
