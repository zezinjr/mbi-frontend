export interface IPaginatedResult<T> {
  results: T[];
  count: number;
  next: string;
  previous: string;
}



export interface IProdutoDto {
  id: number;
  name?: string
  cost_price?: number;
  sales_price?: number;
}
