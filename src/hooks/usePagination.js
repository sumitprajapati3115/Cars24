export const usePagination = (items = [], perPage = 10) => {
  return {
    items,
    perPage,
    page: 1,
    totalPages: 1,
  };
};
