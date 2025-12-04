import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function App() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>ร้านค้าออนไลน์</Text>
        <Text style={styles.subHeaderText}>สินค้าแนะนำ 20 ชิ้น</Text>
      </View>

      {/* สิ้นค้าชิ้นที่ 1 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={require('./assets/images/iPhone_15.jpg')} style={styles.imagePlaceholder} />
        </View>
        <Text style={styles.productName}>iPhone 15 Pro</Text>
        <Text style={styles.productDescription}>สมาร์ทโฟนรุ่นล่าสุด</Text><View style={styles.underline}></View>
        <Text style={styles.productPrice}>฿ 39,900</Text>
      </View>

      {/* สิ้นค้าชิ้นที่ 2 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={require('./assets/images/MacBook_Air_13.jpg')} style={styles.imagePlaceholder} />
        </View>
        <Text style={styles.productName}>MacBook Air M2</Text>
        <Text style={styles.productDescription}>โน๊ตบุ๊คเบาบาง ทรงพลัง</Text><View style={styles.underline}></View>
        <Text style={styles.productPrice}>฿ 42,900</Text>
      </View>

    </ScrollView>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  header: {
    backgroundColor: '#3887ffff',
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },

  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subHeaderText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
  },

  productCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 25,
    marginVertical: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  imageBox: {
    width: '100%',
    height: 300,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    justifyContent: 'center',
    marginBottom: 10,
  },

  imagePlaceholder: {
    fontSize: 60,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },

  productPrice: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3887ffff',
    maginBottom: 5,
    display: 'flex',
    justifyContent: 'end',
  },

  productDescription: {
    fontSize: 14,
    color: '#666666',
  },

  footer: {
    backgroundColor: '#333333',
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
  },

  footerText: {
    fontSize: 14,
    color: '#ffffff',
  },

  underline: {
    height: '1px',
    borderRadius: 10,
    backgroundColor: '#000000ff',
    opacity: '30%',
    width: '100%',
    marginVertical: 10,
  },
})