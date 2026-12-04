export interface Product {
  id: string;
  name: string;
  category: string;
}

export type ProductChanges = Partial<Pick<Product, 'name' | 'category'>>;
