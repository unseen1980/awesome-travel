import { Request } from 'express';

export const DEFAULT_LIMIT = 50;
export const MAX_LIMIT = 200;

export type Pagination = { limit: number; offset: number } | { error: string };

export function parsePagination(req: Request): Pagination {
  let limit = DEFAULT_LIMIT;
  let offset = 0;
  if (req.query.limit !== undefined) {
    const parsed = Number(req.query.limit);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_LIMIT) {
      return { error: `limit must be an integer between 1 and ${MAX_LIMIT}` };
    }
    limit = parsed;
  }
  if (req.query.offset !== undefined) {
    const parsed = Number(req.query.offset);
    if (!Number.isInteger(parsed) || parsed < 0) {
      return { error: 'offset must be a non-negative integer' };
    }
    offset = parsed;
  }
  return { limit, offset };
}

export function hasQueryParams(req: Request, keys: string[]): boolean {
  return keys.some((k) => req.query[k] !== undefined);
}

export function paginate<T>(records: T[], { limit, offset }: { limit: number; offset: number }) {
  return { data: records.slice(offset, offset + limit), total: records.length, limit, offset };
}

export function strParam(req: Request, key: string): string | undefined {
  return typeof req.query[key] === 'string' ? (req.query[key] as string) : undefined;
}

/** Parses 'true'/'false' query values; anything else is treated as unset. */
export function boolParam(req: Request, key: string): boolean | undefined {
  if (req.query[key] === 'true') return true;
  if (req.query[key] === 'false') return false;
  return undefined;
}
