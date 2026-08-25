import ProductDetail from "@/components/product-detail";
import { View } from "react-native";

const lanches = [
  {
    id: 1,
    nome: "X-bacon Especial",
    descricao:
      "Hambúrguer artesanal com bacon crocante, queijo cheddar e molho especial.",
    preco: 25.99,
    imagem: require("@/assets/images/products/lanche.png"),
    categoria: "Lanches",
    ingredientes: [
      "Pão de brioche",
      "Hambúrguer artesanal",
      "Bacon crocante",
      "Queijo cheddar",
      "Molho especial",
    ],
  },
];

export default function Index() {
  return (
    <View className="flex-1 bg-white">
      {lanches.map((lanche) => (
        <ProductDetail product={lanche} key={lanche.id} />
      ))}
    </View>
  );
}