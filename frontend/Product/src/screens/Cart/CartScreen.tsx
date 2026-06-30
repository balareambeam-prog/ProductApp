import React, {useEffect,useState} from "react";
import {View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, Alert} from "react-native";
import CartService from "../../services/cart.service";
import { CartItem } from "../../types/cart";
import styles from "./styles";

export default function CartScreen() {
  const [cart, setCart] = useState<CartItem>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const result = await CartService.getCart(1);
      setCart(result);

      const updatedCart = {
        ...result,
        cart_data: result.cart_data.map(item => ({
          ...item,
          stock: item.stock - item.qty,
        })),
      };

      setCart(updatedCart);
    } catch {
      Alert.alert("Error", "Load Cart Failed");
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteItem = async (
    productId: number,
    cartDetailId: number
  ) => {
    try {
      const body = {
        product_id: productId,
        cart_detail_id: cartDetailId,
      };

      console.log(body);

      const res = await CartService.DeleteItem(body);

      console.log(res);

      await loadCart();

    } catch (error: any) {
      console.log(error);

      Alert.alert("Error", error.response?.data?.message || "Delete Item Failed");
    }
  };

  const handleDeleteAll = async () => {
    try {
      const res = await CartService.DeleteAllItem({ user_id: 1 });
      console.log(res);
      await loadCart();
    } catch (error: any) {
      console.log(error);
      Alert.alert("Error", error.response?.data?.message || "Delete Cart Failed");
    }
  };

  const handleCheckout = async () => {
    try {
      const body = {
        user_id: 1,
        cart_data: cart?.cart_data.map(item => ({
          product_id: item.product_id,
          cart_detail_id: item.cart_detail_id,
          qty: item.qty,
        })) ?? [],
      };
      const res = await CartService.Checkout(body);
      console.log(res);
      await loadCart();
      Alert.alert("status", "payment success");
    } catch (error: any) {
      console.log(error);
      Alert.alert("Error", error.response?.data?.message || "Delete Cart Failed");
    }
  };

  const handleIncreaseQty = (cartDetailId: number) => {
    if (!cart) return;

    const updatedCart = {
      ...cart,
      cart_data: cart.cart_data.map(item => {
        if (item.cart_detail_id === cartDetailId) {
          if (item.stock > 0) {
            return {
              ...item,
              qty: item.qty + 1,
              stock: item.stock - 1
            };
          }
        }

        return item;
      }),
    };

    setCart(updatedCart);
  };

  const handleDecreaseQty = (cartDetailId: number) => {
    if (!cart) return;

    const updatedCart = {
      ...cart,
      cart_data: cart.cart_data.map(item => {
        if (item.cart_detail_id === cartDetailId) {
          if (item.qty > 1) {
            return {
              ...item,
              qty: item.qty - 1,
              stock: item.stock + 1
            };
          }
        }

        return item;
      }),
    };

    setCart(updatedCart);
  };

  const total = cart?.cart_data.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (loading){
    return (
      <View
        style={styles.loading}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={cart?.cart_data ?? []}
        keyExtractor={(item) => item.cart_detail_id.toString()}
        renderItem={({ item }) => (

          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}> {item.name} </Text>
              <Text style={styles.price}> ฿ {item.price.toLocaleString()} </Text>
              <Text style={styles.price}> stock: {item.stock} </Text>
            </View>

            <View style={styles.qtyContainer}>
              <TouchableOpacity onPress={() => handleDecreaseQty(item.cart_detail_id)}>
                <Text style={styles.qtyButton}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qty}> {item.qty}</Text>

              <TouchableOpacity onPress={() => handleIncreaseQty(item.cart_detail_id)}>
                <Text style={styles.qtyButton}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => handleDeleteItem(item.product_id, item.cart_detail_id)}>
              <Image source={require("../../assets/images/trash.png")} style={styles.bin} />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footerRow}>
        <View style={styles.footer}>
          <Text style={styles.total}> Total </Text>
          <Text style={styles.totalPrice}> ฿ {total?.toLocaleString() ?? 0} </Text>
        </View>

        <TouchableOpacity style={styles.buttonDeleteAll} onPress={handleDeleteAll} >
          <Text style={styles.buttonText}> Clear </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleCheckout}>
        <Text style={styles.buttonText}> Checkout </Text>
      </TouchableOpacity>
    </View>
  )
}

