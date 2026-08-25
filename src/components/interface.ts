export interface Product {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  imagem: any;
  categoria: string;
  ingredientes: string[];
}

export interface ProductDetailProps {
  product: Product;
}

