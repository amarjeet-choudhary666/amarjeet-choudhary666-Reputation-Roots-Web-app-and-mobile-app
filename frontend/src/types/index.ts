export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
