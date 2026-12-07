import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons'; 

// Import Provider và các màn hình
import { CartProvider } from './src/context/CartContext'; 
import HomeScreen from './src/screens/HomeScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import CartScreen from './src/screens/CartScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import AIAssistant from './src/components/AIAssistant';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Nhóm các trang liên quan đến Trang chủ vào một Stack
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
}

function CategoryStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CategoryMain" component={CategoryScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <CartProvider> 
      <NavigationContainer>

        <Tab.Navigator 
          screenOptions={{ 
            headerShown: false, 
            tabBarActiveTintColor: '#004a99' 
          }}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeStack} 
            options={{ 
              title: 'Trang chủ',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="home-outline" color={color} size={size} />
              )
            }}
          />

          <Tab.Screen 
            name="Category" 
            component={CategoryStack} 
            options={{ 
              title: 'Danh mục',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="list-outline" color={color} size={size} />
              )
            }} 
          />

          <Tab.Screen 
            name="Cart" 
            component={CartScreen} 
            options={{ 
              title: 'Giỏ hàng',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="cart-outline" color={color} size={size} />
              )
            }} 
          />

          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{ 
              title: 'Tài khoản',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="person-outline" color={color} size={size} />
              )
            }} 
          />

        </Tab.Navigator>

        {/* AI Assistant luôn nổi trên toàn app */}
        <AIAssistant />

      </NavigationContainer>
    </CartProvider>
  );
}