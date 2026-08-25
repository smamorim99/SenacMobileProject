import { View, Image, Text, Touchable, TouchableOpacity } from "react-native";
import { ProductDetailProps } from "./interface";
import { useState } from "react";
import { FaPlus } from "react-icons/fa6";



export default function ProductDetail({ product }: ProductDetailProps) {

  const [quantidade, setQuantidade] = useState(1);

  const aumentarQuantidade = () => {
    setQuantidade(quantidade + 1);
  };

  const diminuirQuantidade = () => {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1);
    }
  };

  return (
    <View>
      <Text className="text-2xl font-bold text-center mt-5">
        {product.nome}
      </Text>

      <View className="flex items-center justify-center mt-5  bg-yellow-200 p-4 mx-auto rounded-2xl">
        <Image source={product.imagem} className="w-[200px] h-[200px] " />
      </View>

      <View className="flex flex-row my-5 mx-4 w-[30%] items-center justify-between p-4 bg-yellow-200 rounded-full">
          <TouchableOpacity className="" onPress={diminuirQuantidade}>
            <FaPlus />
          </TouchableOpacity>
          <TouchableOpacity>

          </TouchableOpacity>
          
      </View>

      <View className="flex flex-col p-4 ">
        <Text className="text-lg font-bold mb-2">Descrição</Text>
        <Text>{product.descricao}</Text>

        <View>
          <Text className="text-lg font-bold mb-2 mt-4">Ingredientes</Text>
          {product.ingredientes.map((ingrediente, index) => (
            <Text key={index}>- {ingrediente}</Text>
          ))}
        </View>

      </View>

      <View>

      </View>
    </View>
  )
}