import React from "react";
import {View, Text, Image, TouchableOpacity} from "react-native";
import { Product } from "../../types/product";
import styles from "./styles";

interface Props {
  product: Product;
  onAdd: (product: Product) => void;
  onPress: (product: Product) => void;
}

export default function ProductCard({product, onAdd, onPress,}: Props) {
  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity onPress={() => onPress(product)}>
        <View style={styles.card}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <Text style={styles.name}> {product.name} </Text>
          <Text style={styles.item_code}> {product.item_code} </Text>
          <Text style={styles.price}> ฿ {product.price.toLocaleString()}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}