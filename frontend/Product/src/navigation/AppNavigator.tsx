import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import ProductListScreen from "../screens/ProductList/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetail/ProductDetailScreen";
import CartScreen from "../screens/Cart/CartScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="ProductList"
                    component={ProductListScreen}
                    options={{
                        headerShown: false
                    }}
                />

                <Stack.Screen
                    name="ProductDetail"
                    component={ProductDetailScreen}
                    options={{ title: "Product Detail" }}
                />

                <Stack.Screen
                    name="Cart"
                    component={CartScreen}
                    options={{
                        title: "My Cart"
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}