// src/components/AIAssistant.tsx

import React, { useState } from 'react';
import {
StyleSheet,
View,
Text,
TouchableOpacity,
Modal,
TextInput,
FlatList,
KeyboardAvoidingView,
Platform
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';
import { askGemini } from '../api/chat';

export default function AIAssistant() {

const { isAIVisible, setIsAIVisible } = useCart();

const [messages, setMessages] = useState([
{
id: '1',
text: 'Chào bạn! Tôi là ShopTech AI. Tôi có thể giúp gì cho bạn?',
sender: 'bot'
}
]);

const [inputText, setInputText] = useState('');
const [loading, setLoading] = useState(false);

const handleSend = async () => {

if (loading || inputText.trim() === '') return;

const userMsg = {
id: Date.now().toString(),
text: inputText,
sender: 'user'
};

setMessages(prev => [...prev, userMsg]);

const userMessage = inputText;

setInputText('');

setLoading(true);

try{

const aiReply = await askGemini(userMessage);

const botMsg = {
id: (Date.now()+1).toString(),
text: aiReply,
sender: 'bot'
};

setMessages(prev => [...prev, botMsg]);

}catch(error){

const botMsg = {
id: (Date.now()+2).toString(),
text: error instanceof Error ? error.message : 'AI đang bận. Vui lòng thử lại sau.',
sender: 'bot'
};

setMessages(prev => [...prev, botMsg]);

}

setLoading(false);

};

return (

<>

<TouchableOpacity
style={styles.floatingBtn}
onPress={() => setIsAIVisible(true)}
>

<Ionicons name="logo-android" size={30} color="#fff" />

</TouchableOpacity>

<Modal visible={isAIVisible} animationType="slide" transparent={true}>

<View style={styles.modalOverlay}>

<KeyboardAvoidingView
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
style={styles.chatContainer}
>

<View style={styles.chatHeader}>

<Text style={styles.headerTitle}>
Trợ lý ShopTech AI
</Text>

<TouchableOpacity onPress={() => setIsAIVisible(false)}>

<Ionicons name="close" size={25} color="#fff" />

</TouchableOpacity>

</View>

<FlatList
data={messages}
keyExtractor={item => item.id}
renderItem={({ item }) => (

<View
style={[
styles.msgBox,
item.sender === 'user'
? styles.userMsg
: styles.botMsg
]}
>

<Text style={{
color: item.sender === 'user'
? '#fff'
: '#333'
}}>

{item.text}

</Text>

</View>

)}
style={{ padding: 15 }}
/>

{loading && (

<Text style={{padding:10,textAlign:"center"}}>
AI đang trả lời...
</Text>

)}

<View style={styles.inputArea}>

<TextInput
style={styles.input}
placeholder="Hỏi cấu hình máy..."
maxLength={2000}
value={inputText}
onChangeText={setInputText}
/>

<TouchableOpacity onPress={handleSend}>

<Ionicons name="send" size={20} color="#004a99" />

</TouchableOpacity>

</View>

</KeyboardAvoidingView>

</View>

</Modal>

</>

);

}

const styles = StyleSheet.create({

floatingBtn:{
position:'absolute',
bottom:90,
right:20,
backgroundColor:'#004a99',
width:60,
height:60,
borderRadius:30,
justifyContent:'center',
alignItems:'center',
elevation:10,
zIndex:999
},

modalOverlay:{
flex:1,
backgroundColor:'rgba(0,0,0,0.5)',
justifyContent:'flex-end'
},

chatContainer:{
height:'80%',
backgroundColor:'#fff',
borderTopLeftRadius:25,
borderTopRightRadius:25
},

chatHeader:{
backgroundColor:'#004a99',
padding:20,
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center'
},

headerTitle:{
color:'#fff',
fontWeight:'bold',
fontSize:18
},

msgBox:{
padding:12,
borderRadius:15,
marginBottom:10,
maxWidth:'80%'
},

userMsg:{
alignSelf:'flex-end',
backgroundColor:'#004a99'
},

botMsg:{
alignSelf:'flex-start',
backgroundColor:'#f0f0f0'
},

inputArea:{
flexDirection:'row',
padding:15,
borderTopWidth:1,
borderTopColor:'#eee',
alignItems:'center'
},

input:{
flex:1,
backgroundColor:'#f8f9fa',
borderRadius:20,
paddingHorizontal:15,
height:40,
marginRight:10
}

});
