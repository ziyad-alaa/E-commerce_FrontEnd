export interface PaginationParameters {
  pageNumber: number;
  pageSize: number;
  searchTerm?: string;    // optional
  minPrice?: number;
  maxPrice?: number;
  CategoryId?: number | null;
}