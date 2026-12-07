import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import ProductIcon from '../components/ProductIcon';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen({ route, navigation }: any) {
  const { item } = route.params; // Nhận dữ liệu truyền từ HomeScreen
  const { addToCart } = useCart();

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView>
        {/* Nút quay lại */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#004a99', fontWeight: 'bold' }}>{'< Quay lại'}</Text>
        </TouchableOpacity>

        <ProductIcon name={item.icon} size={140} style={styles.detailImg} />
        
        <View style={styles.infoBox}>
          <Text style={styles.detailName}>{item.name}</Text>
          <Text style={styles.detailPrice}>{item.price}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.specTitle}>Thông số kỹ thuật chi tiết</Text>
          <View style={styles.specItem}><Text style={styles.specLabel}>Màn hình:</Text><Text>Super Retina XDR / 144Hz</Text></View>
          <View style={styles.specItem}><Text style={styles.specLabel}>CPU/GPU:</Text><Text>Chip xử lý công nghệ cao</Text></View>
          <View style={styles.specItem}><Text style={styles.specLabel}>RAM/ROM:</Text><Text>8GB / 256GB</Text></View>
          <View style={styles.specItem}><Text style={styles.specLabel}>Tính năng AI:</Text><Text>Hỗ trợ Assistant thông minh</Text></View>
        </View>
      </ScrollView>

      {/* Thanh nút mua ở dưới cùng */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.bigBuyBtn}
          onPress={() => addToCart(item)}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>THÊM VÀO GIỎ HÀNG</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backButton: { padding: 20, marginTop: 20 },
  detailImg: { width: '100%', height: 250 },
  infoBox: { padding: 20 },
  detailName: { fontSize: 22, fontWeight: 'bold' },
  detailPrice: { fontSize: 20, color: '#D32F2F', fontWeight: 'bold', marginVertical: 10 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 15 },
  specTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  specItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  specLabel: { color: '#666', fontWeight: '600' },
  bottomBar: { padding: 15, borderTopWidth: 1, borderColor: '#eee' },
  bigBuyBtn: { backgroundColor: '#004a99', padding: 15, borderRadius: 12, alignItems: 'center' }
});