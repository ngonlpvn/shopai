// src/screens/ProfileScreen.tsx
import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { useCart } from '../context/CartContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { API_BASE_URL } from '../config';

export default function ProfileScreen() {
  const { orders, userInfo, setUserInfo, setIsAIVisible } = useCart();
  
  // Trạng thái các Modal
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true); 
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  
  // Các state tạm thời để nhập liệu
  const [tempName, setTempName] = useState(userInfo.name);
  const [tempEmail, setTempEmail] = useState(userInfo.email);
  const [tempPhone, setTempPhone] = useState(userInfo.phone);
  const [tempAddress, setTempAddress] = useState(userInfo.address);
  const [tempPassword, setTempPassword] = useState(''); // THÊM: Để gửi lên Backend

  // --- HÀM KẾT NỐI BACKEND (QUAN TRỌNG NHẤT) ---
  const handleAuth = async () => {
    // 1. Kiểm tra đầu vào
    if (!tempEmail || !tempPassword) {
      Alert.alert("Lỗi", "Vui lòng nhập Email và Mật khẩu!");
      return;
    }
    if (!isLoginMode && !tempName) {
      Alert.alert("Lỗi", "Vui lòng nhập Họ tên để đăng ký!");
      return;
    }

    const endpoint = isLoginMode ? 'login' : 'register';
    const url = `${API_BASE_URL}/users/${endpoint}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: tempName,
          email: tempEmail,
          phone: tempPhone,
          password: tempPassword,
          address: tempAddress,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Nếu Backend trả về thành công, cập nhật thông tin vào App
        setUserInfo({
          ...userInfo,
          isLoggedIn: true,
          name: data.name || tempName,
          email: data.email || tempEmail,
          phone: data.phone || tempPhone,
          address: data.address || tempAddress,
        });
        setShowAuthModal(false);
        setTempPassword(''); // Xóa mật khẩu tạm sau khi xong
        Alert.alert("Thành công", isLoginMode ? "Chào mừng trở lại!" : "Tài khoản đã được lưu lên MongoDB!");
      } else {
        // Backend trả về lỗi (ví dụ: Trùng email)
        Alert.alert("Thông báo", data.message || "Có lỗi xảy ra");
      }
    } catch (error) {
      // Lỗi không gọi được server (ví dụ: quên chạy npm run start:dev)
      Alert.alert("Lỗi kết nối", "Kiểm tra máy chủ ShopAI và địa chỉ API trong cấu hình ứng dụng.");
    }
  };

  const saveAccountSettings = () => {
    setUserInfo({ ...userInfo, name: tempName, email: tempEmail, phone: tempPhone });
    setShowAccountModal(false);
    Alert.alert("Thành công", "Đã cập nhật thông tin tài khoản!");
  };

  const saveAddress = () => {
    setUserInfo({ ...userInfo, address: tempAddress });
    setShowAddressModal(false);
    Alert.alert("Thành công", "Đã cập nhật địa chỉ giao hàng!");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatarWrapper}><Ionicons name="person" size={50} color="#004a99" /></View>
        <Text style={styles.userName}>{userInfo.name}</Text>
        <Text style={styles.userEmail}>{userInfo.email}</Text>

        {!userInfo.isLoggedIn && (
          <TouchableOpacity style={styles.loginBtn} onPress={() => setShowAuthModal(true)}>
            <Text style={styles.loginBtnText}>ĐĂNG KÝ / ĐĂNG NHẬP</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.body}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Lịch sử mua hàng ({orders.length})</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>Xem tất cả</Text></TouchableOpacity>
        </View>

        {orders.length === 0 ? (
          <View style={styles.emptyOrderBox}>
            <Ionicons name="receipt-outline" size={50} color="#ccc" />
            <Text style={styles.emptyText}>Bạn chưa có đơn hàng nào.</Text>
          </View>
        ) : (
          orders.map((order: any) => (
            <View key={order.id} style={styles.orderCardUpgraded}>
              <View style={styles.orderCardHeader}>
                <View style={styles.orderIdGroup}>
                  <Ionicons name="barcode-outline" size={18} color="#004a99" />
                  <Text style={styles.orderIdText}> Đơn #{order.id.slice(-6)}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>Đang xử lý</Text>
                </View>
              </View>
              <View style={styles.orderContent}>
                <Text style={styles.orderDateText}>Thời gian: {order.date}</Text>
                <View style={styles.itemSummary}>
                  {order.items.map((item: any) => (
                    <Text key={item.id} style={styles.itemLine}>• {item.name} (x{item.quantity})</Text>
                  ))}
                </View>
              </View>
              <View style={styles.orderCardFooter}>
                <Text style={styles.payMethodText}>PTTT: {order.method}</Text>
                <View style={styles.priceGroup}>
                  <Text style={styles.totalLabel}>Tổng cộng: </Text>
                  <Text style={styles.totalPriceText}>{order.total.toLocaleString()}đ</Text>
                </View>
              </View>
            </View>
          ))
        )}

        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuRow} onPress={() => setShowAddressModal(true)}>
             <View style={styles.menuLeft}><Ionicons name="location-outline" size={22} color="#004a99" /><Text style={styles.menuText}>Địa chỉ nhận hàng</Text></View>
             <Text style={styles.subInfo} numberOfLines={1}>{userInfo.address || 'Chưa có'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuRow} onPress={() => setShowAccountModal(true)}>
             <View style={styles.menuLeft}><Ionicons name="settings-outline" size={22} color="#555" /><Text style={styles.menuText}>Cài đặt tài khoản</Text></View>
             <Ionicons name="chevron-forward" size={18} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuRow} onPress={() => setIsAIVisible(true)}>
             <View style={styles.menuLeft}><Ionicons name="chatbubble-ellipses-outline" size={22} color="#D32F2F" /><Text style={styles.menuText}>Trung tâm hỗ trợ AI</Text></View>
             <Ionicons name="chevron-forward" size={18} color="#ccc" />
          </TouchableOpacity>
        </View>

        {userInfo.isLoggedIn && (
          <TouchableOpacity style={styles.logoutBtn} onPress={() => setUserInfo({...userInfo, isLoggedIn: false})}>
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* --- MODAL ĐĂNG NHẬP / ĐĂNG KÝ (ĐÃ CẬP NHẬT GỌI API) --- */}
      <Modal visible={showAuthModal} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{isLoginMode ? 'Đăng nhập' : 'Đăng ký tài khoản'}</Text>
            
            {!isLoginMode && (
              <TextInput style={styles.input} placeholder="Họ và tên" value={tempName} onChangeText={setTempName} />
            )}
            
            <TextInput style={styles.input} placeholder="Email" value={tempEmail} onChangeText={setTempEmail} autoCapitalize="none" keyboardType="email-address" />
            <TextInput style={styles.input} placeholder="Mật khẩu" secureTextEntry value={tempPassword} onChangeText={setTempPassword} />
            
            <TouchableOpacity style={styles.btnSave} onPress={handleAuth}>
              <Text style={{color:'#fff', fontWeight: 'bold'}}>{isLoginMode ? 'ĐĂNG NHẬP' : 'TẠO TÀI KHOẢN'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setIsLoginMode(!isLoginMode)}>
              <Text style={styles.toggleText}>{isLoginMode ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnCancel} onPress={() => setShowAuthModal(false)}><Text>Đóng</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* --- CÁC MODAL KHÁC --- */}
      <Modal visible={showAddressModal} transparent animationType="fade">
        <View style={styles.modalBg}><View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Địa chỉ giao hàng</Text>
          <TextInput style={[styles.input, {height: 80}]} value={tempAddress} onChangeText={setTempAddress} multiline placeholder="Số nhà, tên đường, phường, quận..." />
          <TouchableOpacity style={styles.btnSave} onPress={saveAddress}><Text style={{color:'#fff'}}>LƯU ĐỊA CHỈ</Text></TouchableOpacity>
          <TouchableOpacity style={styles.btnCancel} onPress={() => setShowAddressModal(false)}><Text>Hủy</Text></TouchableOpacity>
        </View></View>
      </Modal>

      <Modal visible={showAccountModal} transparent animationType="fade">
        <View style={styles.modalBg}><View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Cài đặt tài khoản</Text>
          <Text style={styles.label}>Họ và tên:</Text>
          <TextInput style={styles.input} value={tempName} onChangeText={setTempName} />
          <Text style={styles.label}>Email:</Text>
          <TextInput style={styles.input} value={tempEmail} onChangeText={setTempEmail} />
          <Text style={styles.label}>Số điện thoại:</Text>
          <TextInput style={styles.input} value={tempPhone} onChangeText={setTempPhone} keyboardType="phone-pad" />
          <TouchableOpacity style={styles.btnSave} onPress={saveAccountSettings}><Text style={{color:'#fff'}}>LƯU THÔNG TIN</Text></TouchableOpacity>
          <TouchableOpacity style={styles.btnCancel} onPress={() => setShowAccountModal(false)}><Text>Hủy</Text></TouchableOpacity>
        </View></View>
      </Modal>
    </ScrollView>
  );
}

// Giữ nguyên phần styles bên dưới của bạn...
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  header: { backgroundColor: '#004a99', padding: 30, alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  avatarWrapper: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  userName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  userEmail: { color: '#dae8f5', fontSize: 13, marginBottom: 15 },
  loginBtn: { backgroundColor: '#fff', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20 },
  loginBtnText: { color: '#004a99', fontWeight: 'bold', fontSize: 12 },
  body: { padding: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  seeAllText: { fontSize: 12, color: '#004a99' },
  emptyOrderBox: { alignItems: 'center', padding: 30 },
  emptyText: { color: '#999', marginTop: 10, fontStyle: 'italic' },
  orderCardUpgraded: { backgroundColor: '#fff', borderRadius: 15, padding: 15, marginBottom: 15, elevation: 3, borderLeftWidth: 5, borderLeftColor: '#004a99' },
  orderCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', paddingBottom: 8 },
  orderIdGroup: { flexDirection: 'row', alignItems: 'center' },
  orderIdText: { fontWeight: 'bold', fontSize: 15, color: '#333' },
  statusBadge: { backgroundColor: '#e3f2fd', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  statusText: { color: '#004a99', fontSize: 10, fontWeight: 'bold' },
  orderContent: { marginBottom: 10 },
  orderDateText: { fontSize: 11, color: '#888', marginBottom: 5 },
  itemSummary: { marginTop: 5 },
  itemLine: { fontSize: 13, color: '#555', marginBottom: 2 },
  orderCardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  payMethodText: { fontSize: 11, color: '#888', fontStyle: 'italic' },
  priceGroup: { flexDirection: 'row', alignItems: 'center' },
  totalLabel: { fontSize: 13, color: '#333' },
  totalPriceText: { fontSize: 17, fontWeight: 'bold', color: '#D32F2F' },
  menuContainer: { backgroundColor: '#fff', borderRadius: 15, elevation: 2, overflow: 'hidden', marginTop: 10 },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, borderBottomWidth: 1, borderColor: '#f8f8f8' },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  menuText: { marginLeft: 15, fontSize: 15, color: '#333' },
  subInfo: { fontSize: 12, color: '#999', width: 100, textAlign: 'right' },
  logoutBtn: { marginTop: 30, padding: 15, alignItems: 'center' },
  logoutText: { color: '#ff4d4d', fontWeight: 'bold' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', borderRadius: 20, padding: 25 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#004a99' },
  label: { fontSize: 13, color: '#666', marginBottom: 5 },
  input: { backgroundColor: '#f5f5f5', borderRadius: 10, padding: 12, marginBottom: 15 },
  btnSave: { backgroundColor: '#004a99', padding: 15, borderRadius: 12, alignItems: 'center' },
  btnCancel: { marginTop: 15, alignItems: 'center' },
  toggleText: { textAlign: 'center', marginTop: 15, color: '#004a99', fontSize: 13 }
});
