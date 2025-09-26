import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import các screen
import HomeScreen from './Screens/HomeScreen';
import LoginScreen from './Screens/LoginScreen';
import RegisterScreen from './Screens/RegisterScreen';
// import OrderScreen from './Screens/HomeTabs/OrderTab';
// import OffersScreen from './Screens/HomeTabs/OffersTab';
// import WaiterScreen from './Screens/HomeTabs/WaiterTab';

// Định nghĩa kiểu tham số cho stack
export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  // Order: undefined;
  // Offers: undefined;
  // Waiter: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function Index() {
  return (
      <Stack.Navigator
        initialRouteName="Login"   // Có thể để Login làm màn hình đầu tiên
        screenOptions={{
          headerShown: false, // Ẩn header nếu muốn
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        {/* Nếu muốn thêm:
        <Stack.Screen name="Order" component={OrderScreen} />
        <Stack.Screen name="Offers" component={OffersScreen} />
        <Stack.Screen name="Waiter" component={WaiterScreen} />
        */}
      </Stack.Navigator>
  );
}

===================Index

C:\Program Files\Microsoft\jdk-17.0.16.8-hotspot\ 
C:\Program Files\Microsoft\jdk-17.0.16.8-hotspot\bin


import axios, { AxiosResponse } from 'axios'; 
import AsyncStorage from '@react-native-async-storage/async-storage';


let API_URL = "http://192.168.1.4:8080/api";


async function getToken() { 
return await AsyncStorage.getItem('jwt-token'); 
} 
export async function callApi(endpoint: string, method: string, data: any = null): Promise<AxiosResponse<any>> { 
    const token = await getToken(); 
    return axios({ 
    method, 
    url: `${API_URL}/${endpoint}`, 
    data, 
    headers: { 
                'Authorization': token ? `Bearer ${token}` : '', // Include token if available 
        } 
        }); 
    } 
export function GET_ALL(endpoint: string): Promise<AxiosResponse<any>> { 
return callApi (endpoint, "GET"); 
} 
export function GET_PAGE (endpoint: string, page: number = 0, size: number = 10, categoryId: string | null = null): Promise<AxiosResponse <any>> { 
    let url = `${endpoint}?page=${page}&size=${size}`; 
        if (categoryId !== null) { 
        url += `&categoryId=${categoryId}`; 
} 
return callApi(url, "GET"); 
} 
export function GET_ID(endpoint: string, id: string | number): Promise<AxiosResponse<any>> { 
    return callApi(`${endpoint}/${id}`, "GET"); 
} 
export function POST_ADD (endpoint: string, data: any): Promise<AxiosResponse<any>> { 
    return callApi(endpoint, "POST", data); 
} 
export function PUT_EDIT (endpoint: string, data: any): Promise<AxiosResponse<any>> { 
    return callApi(endpoint, "PUT", data); 
} 
export function DELETE_ID (endpoint: string, id: string | number): Promise<AxiosResponse<any>> { 
    return callApi(`${endpoint}/${id}`, "DELETE"); 
} 
export function GET_IMG(endpoint: string, imgName: string): string { 
//http://localhost:8080/api/public/products/image/bcff5da9-7714-45eb-99b5-625ca8835341.png 
    return `${API_URL}/public/${endpoint}/image/${imgName}`; 
} 
export async function POST_LOGIN(email: string, password: string): Promise<boolean> { 
try { 
    const response = await axios.post(`${API_URL}/login`, { email, password }); 
    const token = response.data["jwt-token"]; 
if (token) { 
    await AsyncStorage.setItem("jwt-token", token); 
    await AsyncStorage.setItem("user-email", email); 
    console.log("user-email", email); 

const userResponse = await GET_ID(`public/users/email`, encodeURIComponent (email)); const cartId = userResponse.data.cart.cartId; 
await AsyncStorage.setItem("cart-id", String(cartId)); 
return true; 
    } else { 
        return false; 
    } 
} catch (error) { 
console.error("Login error:", error); 
return false; 
} 
}
================Item
// ItemScreen.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { GET_ALL } from "@/API/APIService";

type RootStackParamList = {
  Feed: undefined;
  ItemScreen: { productId: number };
};

type ItemScreenRouteProp = RouteProp<RootStackParamList, "ItemScreen">;
type ItemScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "ItemScreen"
>;

type Props = {
  route: ItemScreenRouteProp;
  navigation: ItemScreenNavigationProp;
};

const ItemScreen: React.FC<Props> = ({ route, navigation }) => {
  const { productId } = route.params;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await GET_ALL(`public/products/${productId}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Error fetching product detail:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6347" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy sản phẩm</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={28} color="#333" />
      </TouchableOpacity>

      {/* Product Image */}
      <Image
        style={styles.productImage}
        source={{
          uri: `http://localhost:8080/api/public/products/image/${product.image}`,
        }}
      />

      {/* Product Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{product.productName}</Text>
        <Text style={styles.categoryName}>{product.category?.categoryName}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.specialPrice}>Special: ${product.specialPrice}</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>

      {/* Add to Cart Button */}
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Thêm vào giỏ hàng</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ItemScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backButton: { padding: 15 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  productImage: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  infoContainer: { padding: 20 },
  productName: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  categoryName: { fontSize: 16, color: "#888", marginBottom: 10 },
  price: { fontSize: 20, color: "#000", fontWeight: "600" },
  specialPrice: { fontSize: 18, color: "#ff6347", marginBottom: 15 },
  description: { fontSize: 14, color: "#555", lineHeight: 20 },
  addButton: {
    backgroundColor: "#ff6347",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  addButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
=========Item Cũ
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';

const screenWidth = Dimensions.get('window').width;

export default function ProductDetails() {
  const route = useRoute();
  const navigation = useNavigation();
  const { name, img } = route.params as { name: string; img: any };

  const [size, setSize] = useState<'Nhỏ' | 'Trung Bình' | 'Lớn'>('Lớn');
  const [shots, setShots] = useState(1);
  const [milkType, setMilkType] = useState('2% Sữa Bò');
  const [topping, setTopping] = useState('Quế');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
        <View style={styles.headerIcons}>
          <Text style={styles.icon}>🌐</Text>
          <Text style={styles.icon}>🔔</Text>
          <Text style={styles.icon}>📍</Text>
        </View>
      </View>

      {/* Product Image + Name */}
      <Image
        source={typeof img === 'string' ? { uri: img } : img}
        style={styles.productImage}
      />
      <Text style={styles.productName}>{name}</Text>

      {/* Size Selector */}
      <Text style={styles.sectionTitle}>Size</Text>
      <View style={styles.sizeRow}>
        {['Nhỏ', 'Trung Bình', 'Lớn'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.sizeItem, size === item && styles.activeSize]}
            onPress={() => setSize(item as 'Nhỏ' | 'Trung Bình' | 'Lớn')}
          >
            <Text style={[styles.sizeText, size === item && styles.activeSizeText]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Milk */}
      <Text style={styles.sectionTitle}>Tùy chỉnh thành phần</Text>
      <View style={styles.optionRow}>
        <Text style={styles.optionLabel}>Sữa</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={milkType}
            onValueChange={(itemValue) => setMilkType(itemValue)}
            style={styles.picker}
            dropdownIconColor="#a0733a"
          >
            <Picker.Item label="2% Sữa Bò" value="2% Sữa Bò" />
            <Picker.Item label="5% Sữa Bò" value="5% Sữa Bò" />
            <Picker.Item label="10% Sữa Bò" value="10% Sữa Bò" />
          </Picker>
        </View>
      </View>

      {/* Espresso Shots */}
      <View style={styles.optionRow}>
        <Text style={styles.optionLabel}>Espresso Shots</Text>
        <View style={styles.counter}>
          <TouchableOpacity onPress={() => setShots(Math.max(1, shots - 1))}>
            <Text style={styles.counterButton}>➖</Text>
          </TouchableOpacity>
          <Text style={styles.counterValue}>{shots}</Text>
          <TouchableOpacity onPress={() => setShots(shots + 1)}>
            <Text style={styles.counterButton}>➕</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Toppings */}
      <View style={styles.optionRow}>
        <Text style={styles.optionLabel}>Toppings</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={topping}
            onValueChange={(itemValue) => setTopping(itemValue)}
            style={styles.picker}
            dropdownIconColor="#a0733a"
          >
            <Picker.Item label="Cinnamon" value="Cinnamon" />
            <Picker.Item label="Oat" value="Oat" />
            <Picker.Item label="Almond" value="Almond" />
          </Picker>
        </View>
      </View>

      {/* Add to order button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('OrderDetails')}
      >
        <Text style={styles.addButtonText}>Thêm vào đặt hàng</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    width: 70,
    height: 24,
    resizeMode: 'contain',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  icon: {
    marginLeft: 8,
    fontSize: 14,
  },
  productImage: {
    width: screenWidth * 0.45,
    height: screenWidth * 0.45,
    borderRadius: screenWidth * 0.225,
    alignSelf: 'center',
    marginVertical: 10,
  },
  productName: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: '#333',
    marginBottom: 8,
  },
  sectionTitle: {
    marginTop: 14,
    fontWeight: '700',
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
  },
  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  sizeItem: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
  activeSize: {
    backgroundColor: '#f4e3d0',
    borderWidth: 1,
    borderColor: '#a0733a',
  },
  sizeText: {
    fontSize: 12,
    color: '#333',
  },
  activeSizeText: {
    color: '#a0733a',
    fontWeight: '700',
  },
  optionRow: {
    marginTop: 10,
  },
  optionLabel: {
    fontSize: 12,
    color: '#333',
    marginBottom: 4,
  },
  pickerWrapper: {
    backgroundColor: '#f4e3d0',
    borderRadius: 8,
    overflow: 'hidden',
    height: 40,
    justifyContent: 'center',
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#a0733a',
    fontSize: 13,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  counterButton: {
    fontSize: 18,
    paddingHorizontal: 10,
    color: '#a0733a',
  },
  counterValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 6,
  },
  addButton: {
    backgroundColor: '#f68b1e',
    borderRadius: 22,
    paddingVertical: 10,
    marginTop: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

