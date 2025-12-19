export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
}

export function getPaginationParams(
  page: number = 1,
  limit: number = 10,
): PaginationParams {
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}
