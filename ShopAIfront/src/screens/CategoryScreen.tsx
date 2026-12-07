import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import ProductIcon from '../components/ProductIcon';
import { useCart } from '../context/CartContext'; 

const CATEGORIES = ['Tất cả', 'Điện thoại', 'Laptop', 'Máy tính bảng'];

const PRODUCTS = [
  { id: '1', name: 'iPhone 16 Pro Max', cat: 'Điện thoại', price: '29.990.000đ', icon: 'phone-portrait-outline' },
  { id: '2', name: 'MacBook Pro M3', cat: 'Laptop', price: '39.990.000đ', icon: 'laptop-outline' },
  { id: '3', name: 'Acer Nitro 5', cat: 'Laptop', price: '18.500.000đ', icon: 'laptop-outline' },
  { id: '4', name: 'Samsung S24 Ultra', cat: 'Điện thoại', price: '28.000.000đ', icon: 'phone-portrait-outline' },
];

export default function CategoryScreen({ navigation }: any) {
  const [selectedCat, setSelectedCat] = useState('Tất cả');
  const { addToCart } = useCart(); 

  const displayedProducts = selectedCat === 'Tất cả' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.cat === selectedCat);

  const handleBuy = (item: any) => {
    addToCart(item); 
    Alert.alert("Thông báo", `Đã thêm ${item.name} vào giỏ hàng!`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh mục sản phẩm</Text>
      
      <View style={styles.catList}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity 
            key={cat} 
            style={[styles.catBtn, selectedCat === cat && styles.activeBtn]}
            onPress={() => setSelectedCat(cat)}
          >
            <Text style={[styles.catText, selectedCat === cat && styles.activeText]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={displayedProducts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.productRow}>
            {/* THAY ĐỔI: Bọc vùng ảnh và chữ bằng TouchableOpacity để xem thông số */}
            <TouchableOpacity 
              style={styles.productInfoArea} 
              onPress={() => navigation.navigate('ProductDetail', { item })}
            >
              <ProductIcon name={item.icon} size={35} style={styles.tinyImg} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>

            {/* Giữ nguyên nút Mua riêng biệt */}
            <TouchableOpacity 
              style={styles.buyBtn} 
              onPress={() => handleBuy(item)} 
            >
              <Text style={{color:'white', fontWeight: 'bold'}}>Mua</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 20 },
  catList: { flexDirection: 'row', marginBottom: 20 },
  catBtn: { padding: 10, marginRight: 10, borderRadius: 20, backgroundColor: '#f0f0f0' },
  activeBtn: { backgroundColor: '#004a99' },
  catText: { color: '#333' },
  activeText: { color: '#fff', fontWeight: 'bold' },
  productRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, padding: 10, backgroundColor: '#f9f9f9', borderRadius: 10, elevation: 1 },
  // THÊM: Style cho vùng nhấn xem chi tiết để dàn hàng ngang
  productInfoArea: { flexDirection: 'row', flex: 1, alignItems: 'center' },
  tinyImg: { width: 60, height: 60 },
  info: { flex: 1, marginLeft: 15 },
  name: { fontWeight: 'bold', fontSize: 16 },
  price: { color: '#D32F2F', marginTop: 5 },
  buyBtn: { backgroundColor: '#004a99', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 }
});