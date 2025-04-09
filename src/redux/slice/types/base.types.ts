export interface Paginate {
  nextPage: number | null;
  pageNumber: number;
  pageSize: number;
  prevPage: number | null;
  totalCount: number;
  totalPage: number;
}
