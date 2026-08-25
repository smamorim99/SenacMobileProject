import { View, Image, Text, Touchable, TouchableOpacity } from "react-native";
import { ProductDetailProps } from "./interface";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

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
        <Image source={product.imagem} className="w-[250px] h-[250px] " />
      </View>

      <View className="flex flex-row items-center my-5 mx-6 justify-between">

        <View className="flex flex-row  w-[40%] items-center justify-between p-4 bg-yellow-200 rounded-full">
          <TouchableOpacity onPress={diminuirQuantidade}>
            <Ionicons name="remove" size={24} color="black" />
          </TouchableOpacity>

          <Text className="text-lg font-bold">{quantidade}</Text>
          <TouchableOpacity onPress={aumentarQuantidade}>
            <Ionicons name="add" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <View>
          <Text className="text-xl font-bold">R$ {(product.preco * quantidade).toFixed(2)}</Text>
        </View>
      </View>

      <View className="flex flex-col mb-6 mx-6">
        <Text className="text-lg font-bold mb-2">Descrição</Text>
        <Text className="text-md">{product.descricao}</Text>

        <View>
          <Text className="text-lg font-bold mb-2 mt-4">Ingredientes</Text>
          {product.ingredientes.map((ingrediente, index) => (
            <Text className="text-md" key={index}> {ingrediente}</Text>
          ))}
        </View>
      </View>

      <View className="flex flex-row justify-between items-center my-5 mx-5 gap-2">
        <TouchableOpacity className="w-1/2 bg-yellow-200 p-4 rounded-full items-center">
          <Text className="text-lg font-bold">Adicionar ao Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity className="w-1/2 bg-gray-200 p-4 rounded-full items-center">
          <Text className="text-lg font-bold">Comprar Agora</Text>
        </TouchableOpacity>
      </View>
    </View>
  )}