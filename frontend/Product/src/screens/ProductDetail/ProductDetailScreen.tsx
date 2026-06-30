import React, { useEffect, useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { ActivityIndicator, Alert, ScrollView, View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/types";
import { ProductDetail } from "../../types/productDetail";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import ProductService from "../../services/product.service";
import CartService from "../../services/cart.service";
import styles from "./styles";

type RouteProps = RouteProp<RootStackParamList, "ProductDetail">;

export default function ProductDetailScreen() {
    type ProductListNavigationProp = NativeStackNavigationProp<RootStackParamList, "ProductList">;
    const navigation = useNavigation<ProductListNavigationProp>();
    const { params } = useRoute<RouteProps>();
    const { id } = params;
    const [product, setProduct] = useState<ProductDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(0);
    const [stock, setStock] = useState(0);

    useFocusEffect(
        useCallback(() => {
            loadProduct();
        }, [id])
    );

    const loadProduct = async () => {
        try {
            const result = await ProductService.getProductDetail(id);
            setProduct(result);
            setStock(result.stock);
        } catch (e: any) {
            console.log(e);
            Alert.alert("Error", "Load Product Detail Failed");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
                <Text>No Product</Text>
            </View>
        );
    }

    const handleAddToCart = async () => {
        try {
            const body = {
                user_id: 1,
                cart_id: 0,
                product_id: product.id,
                name: product.name,
                price: product.price,
                qty: qty,
                image: product.image,
                stock: product.stock,
            };
            const res = await CartService.addToCart(body);
            await navigation.navigate("Cart", { user_id: 1 });
            console.log(res);
            
        } catch (error: any) {
            console.log(error);
            Alert.alert("Error", error.response?.data?.message || "Add To Cart Failed");
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: product.image }} style={styles.image} />
            <View style={styles.content}>
                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.name}> {product.name} </Text>
                        <Text style={styles.price}> ฿ {product.price.toLocaleString()} </Text>
                        <Text style={styles.stock}> Stock : {stock} </Text>
                    </View>

                    <Text style={styles.item_code}>({product.item_code ?? ""})</Text>
                </View>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}> Description </Text>
                <Text style={styles.description}> {product.description} </Text>
                <View style={styles.divider} />

                <View style={styles.qtyRow}/>
                    <Text style={styles.sectionTitle}> Quantity </Text>

                    <View style={styles.qtyContainer}>
                        <TouchableOpacity onPress={() => {
                            if (qty > 1) {
                                setQty(qty - 1);
                                setStock(stock + 1);
                            }
                        }}
                        >
                            <Text style={styles.qtyButton}>-</Text>
                        </TouchableOpacity>

                        <Text style={styles.qty}> {qty} </Text>

                        <TouchableOpacity onPress={() => {
                                if (qty < product.stock) {
                                    setQty(qty + 1);
                                    setStock(stock - 1);
                                }
                            }}
                        >
                            <Text style={styles.qtyButton}>+</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity style={styles.button} onPress={handleAddToCart} >
                    <Text style={styles.buttonText}> Add To Cart </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}