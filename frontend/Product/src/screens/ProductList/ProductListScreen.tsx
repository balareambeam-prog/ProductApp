import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  Alert,
  Text,
  SafeAreaView,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { Product } from "../../types/product";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";

import styles from "../../screens/ProductList/styles";
import ProductCard from "../../components/ProductCard/ProductCard";
import ProductService from "../../services/product.service";

export default function ProductListScreen() {
  type ProductListNavigationProp = NativeStackNavigationProp<RootStackParamList, "ProductList">;
  const navigation = useNavigation<ProductListNavigationProp>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const result =
        await ProductService.getProducts();

      setProducts(result);
    }

    catch (error: any) {
      console.log(error);
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: Product) => {
    Alert.alert("Success", `${product.name} added to cart`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View style={styles.header}>
        <Text style={styles.title}>Product</Text>
      </View>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onAdd={addToCart}
            onPress={(product) =>
              navigation.navigate("ProductDetail", { id: product.id})
            }
          />
        )}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
          padding: 10,
        }}
      />
    </SafeAreaView>
  );
}