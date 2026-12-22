export function createPagination(
  totalCount: number,
  pageNumber?: number,
  rowsOfPage?: number,
) {
  const page = pageNumber ?? 1;
  const limit = rowsOfPage ?? 10;

  const totalPages = Math.ceil(totalCount / limit);

  return {
    pageNumber: page,
    rowsOfPage: limit,
    totalCount,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}