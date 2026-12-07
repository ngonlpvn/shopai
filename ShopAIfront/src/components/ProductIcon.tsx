import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ProductIcon({
  name,
  size,
  style,
}: {
  name: string;
  size: number;
  style: StyleProp<ViewStyle>;
}) {
  return (
    <View accessible={false} style={[styles.icon, style]}>
      <Ionicons name={name} size={size} color="#004a99" />
    </View>
  );
}

const styles = StyleSheet.create({
  icon: { alignItems: 'center', justifyContent: 'center' },
});
