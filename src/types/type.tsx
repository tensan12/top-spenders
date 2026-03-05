export type Product = {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
};

export type Cart = {
  id: number;
  userId: number;
  total: number;
  discountedTotal: number;
  products: Product[];
};

export type APIResponse = {
  carts: Cart[];
  total: number;
  skip: number;
  limit: number;
};
