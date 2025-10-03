export interface ResponsePage<T> {
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  items: T[]; // ممكن يكون nullable في الباك، بس في TS بنخليه array فارغ
}