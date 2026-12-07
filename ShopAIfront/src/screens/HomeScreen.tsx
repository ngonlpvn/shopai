import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import ProductIcon from '../components/ProductIcon';
import { useCart } from '../context/CartContext';

// Dữ liệu gốc
const DATA = [
  { id: '1', name: 'iPhone 16 Pro Max', price: '29.990.000đ', icon: 'phone-portrait-outline' },
  { id: '2', name: 'MacBook Pro M3', price: '39.990.000đ', icon: 'laptop-outline' },
  { id: '3', name: 'Laptop Gaming Acer Nitro5', price: '18.500.000đ', icon: 'laptop-outline' },
  { id: '4', name: 'Samsung S24 Ultra', price: '28.000.000đ', icon: 'phone-portrait-outline' },
];

// LƯU Ý: Phải có { navigation } ở đây để không bị lỗi 'not handled'
export default function HomeScreen({ navigation }: any) {
  const [searchText, setSearchText] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(DATA);
  const { addToCart } = useCart(); 

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text.trim() === '') {
      setFilteredProducts(DATA);
    } else {
      const filtered = DATA.filter(item => 
        item.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* 1. Header ShopTech (Mang đậm phong cách IUH) */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoTextMain}>SHOP</Text>
            <Text style={styles.logoTextSub}>TECH</Text>
          </View>
          <Text style={styles.tagline}>Mang Công Nghệ Tới Chơi</Text>
        </View>

        {/* 2. Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerText}>SIÊU SALE ĐỒ CÔNG NGHỆ</Text>
          <Text style={styles.bannerSubText}>GIẢM ĐẾN 50% - CHỈ TRONG HÔM NAY</Text>
        </View>

        {/* 3. Tìm kiếm */}
        <View style={styles.searchSection}>
          <TextInput 
            style={styles.searchInput} 
            placeholder="Tìm Laptop Gaming, iPhone..." 
            value={searchText}
            onChangeText={handleSearch}
          />
        </View>

        {/* 4. Sản phẩm */}
        <View style={styles.productSection}>
          <Text style={styles.sectionTitle}>Sản phẩm bán chạy 🔥</Text>
          <View style={styles.grid}>
            {filteredProducts.map((item) => (
              <View key={item.id} style={styles.card}>
                {/* NHẤN VÀO VÙNG NÀY ĐỂ XEM THÔNG SỐ */}
                <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { item })}>
                  <View style={styles.imgWrapper}>
                    <ProductIcon name={item.icon} size={78} style={styles.productImg} />
                  </View>
                  <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.productPrice}>{item.price}</Text>
                </TouchableOpacity>

                {/* NÚT MUA NGAY RIÊNG BIỆT */}
                <TouchableOpacity 
                  style={styles.buyBtn} 
                  onPress={() => {
                    addToCart(item);
                    Alert.alert("Thành công", `Đã thêm ${item.name} vào giỏ hàng!`);
                  }}
                >
                  <Text style={styles.buyBtnText}>MUA NGAY</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  header: { padding: 25, backgroundColor: '#fff', alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 3 },
  logoContainer: { flexDirection: 'row' },
  logoTextMain: { fontSize: 30, fontWeight: '900', color: '#1A1A1A' },
  logoTextSub: { fontSize: 30, fontWeight: '300', color: '#004a99' },
  tagline: { fontSize: 11, color: '#888', marginTop: 5, fontStyle: 'italic' },
  banner: { height: 130, backgroundColor: '#D32F2F', margin: 15, borderRadius: 20, justifyContent: 'center', padding: 20 },
  bannerText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  bannerSubText: { color: '#FFCDD2', fontSize: 12 },
  searchSection: { paddingHorizontal: 15, marginBottom: 15 },
  searchInput: { backgroundColor: '#fff', padding: 15, borderRadius: 15, borderWidth: 1, borderColor: '#E0E0E0' },
  productSection: { paddingHorizontal: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#fff', padding: 12, borderRadius: 20, marginBottom: 15, elevation: 4 },
  imgWrapper: { backgroundColor: '#F5F5F5', borderRadius: 15, padding: 10, marginBottom: 10 },
  productImg: { width: '100%', height: 110 },
  productName: { fontSize: 13, fontWeight: 'bold', height: 40 },
  productPrice: { color: '#D32F2F', fontWeight: '900', fontSize: 15, marginTop: 5 },
  buyBtn: { backgroundColor: '#004a99', padding: 8, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buyBtnText: { color: '#fff', fontSize: 11, fontWeight: 'bold' }
});