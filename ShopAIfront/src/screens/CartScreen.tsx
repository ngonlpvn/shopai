import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Alert, Modal, ScrollView } from 'react-native';
import ProductIcon from '../components/ProductIcon';

import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const { cartItems, removeFromCart, updateQuantity, toggleSelect, processCheckout } = useCart();
  
  // State để quản lý việc hiển thị khung thanh toán
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'COD' hoặc 'Bank'

  // Lấy danh sách những món được chọn để thanh toán
  const selectedItems = cartItems.filter(item => item.selected);

  const totalPrice = selectedItems.reduce((sum, item) => {
    const priceNum = parseInt(item.price.replace(/\./g, '').replace('đ', ''));
    return sum + (priceNum * item.quantity);
  }, 0);

  const handleFinalCheckout = () => {
    processCheckout(paymentMethod); // Gọi hàm từ Context
    setIsModalVisible(false);
    Alert.alert("Thành công", "Đơn hàng của bạn đã được ghi nhận. Kiểm tra trong phần Tài khoản nhé!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giỏ hàng của bạn</Text>
      
      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Chưa có gì trong giỏ hết bạn ơi!</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <TouchableOpacity onPress={() => toggleSelect(item.id)} style={styles.checkbox}>
                  <View style={[styles.checkInner, item.selected && styles.checked]} />
                </TouchableOpacity>
                <ProductIcon name={item.icon} size={35} style={styles.img} />
                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.price}>{item.price}</Text>
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
                    <Text style={styles.qtyNumber}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
                  </View>
                </View>
                <TouchableOpacity onPress={() => removeFromCart(item.id)}><Text style={{ color: '#888' }}>Xóa</Text></TouchableOpacity>
              </View>
            )}
          />
          
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tổng thanh toán:</Text>
              <Text style={styles.totalValue}>{totalPrice.toLocaleString('vi-VN')}đ</Text>
            </View>
            <TouchableOpacity 
              style={[styles.checkoutBtn, selectedItems.length === 0 && { backgroundColor: '#ccc' }]}
              disabled={selectedItems.length === 0}
              onPress={() => setIsModalVisible(true)} // Mở khung thanh toán
            >
              <Text style={styles.checkoutText}>THANH TOÁN ({selectedItems.length})</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* --- KHUNG THANH TOÁN (MODAL) --- */}
      <Modal visible={isModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.payBox}>
            <Text style={styles.payHeader}>Xác nhận thanh toán</Text>
            
            <Text style={styles.paySub}>Sản phẩm thanh toán:</Text>
            <ScrollView style={{maxHeight: 150}}>
              {selectedItems.map(item => (
                <Text key={item.id} style={styles.payItem}>• {item.name} (x{item.quantity})</Text>
              ))}
            </ScrollView>

            <Text style={[styles.paySub, {marginTop: 15}]}>Phương thức thanh toán:</Text>
            <View style={styles.methodGroup}>
              <TouchableOpacity 
                style={[styles.methodBtn, paymentMethod === 'COD' && styles.activeMethod]} 
                onPress={() => setPaymentMethod('COD')}
              >
                <Text style={paymentMethod === 'COD' && {color: 'white'}}>Tiền mặt (COD)</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.methodBtn, paymentMethod === 'Bank' && styles.activeMethod]} 
                onPress={() => setPaymentMethod('Bank')}
              >
                <Text style={paymentMethod === 'Bank' && {color: 'white'}}>Chuyển khoản</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.payFooter}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsModalVisible(false)}>
                <Text>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={handleFinalCheckout}>
                <Text style={{color: 'white', fontWeight: 'bold'}}>XÁC NHẬN MUA</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 20 },
  emptyText: { textAlign: 'center', marginTop: 50, color: 'gray' },
  cartItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, padding: 12, backgroundColor: '#fff', borderRadius: 15, elevation: 2, borderWidth: 1, borderColor: '#f0f0f0' },
  checkbox: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#004a99', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  checkInner: { width: 12, height: 12, borderRadius: 6 },
  checked: { backgroundColor: '#004a99' },
  img: { width: 60, height: 60 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontWeight: 'bold', fontSize: 14 },
  price: { color: '#D32F2F', fontWeight: 'bold' },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  qtyBtn: { width: 25, height: 25, backgroundColor: '#eee', borderRadius: 5, justifyContent: 'center', alignItems: 'center' },
  qtyNumber: { marginHorizontal: 15, fontWeight: 'bold' },
  footer: { borderTopWidth: 1, borderColor: '#eee', paddingVertical: 15 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { fontSize: 16, color: '#555' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#D32F2F' },
  checkoutBtn: { backgroundColor: '#004a99', padding: 15, borderRadius: 12, alignItems: 'center' },
  checkoutText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  // Styles cho Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  payBox: { backgroundColor: 'white', borderRadius: 20, padding: 20 },
  payHeader: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#004a99' },
  paySub: { fontWeight: 'bold', marginBottom: 10 },
  payItem: { color: '#666', marginBottom: 5 },
  methodGroup: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  methodBtn: { flex: 0.48, padding: 10, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, alignItems: 'center' },
  activeMethod: { backgroundColor: '#004a99', borderColor: '#004a99' },
  payFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  cancelBtn: { padding: 15, flex: 0.3, alignItems: 'center' },
  confirmBtn: { backgroundColor: '#004a99', padding: 15, flex: 0.65, borderRadius: 10, alignItems: 'center' }
});