  import React, { useState } from 'react';
  import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Linking, Alert } from 'react-native';
  const PRODUCTS = [
    { name: "Nike Air Force", type: "Shoes", durability: 92, lifespan: "3-4 years", warranty: "1 year", price: "K1,800" },
      { name: "Adidas Samba", type: "Shoes", durability: 88, lifespan: "2-3 years", warranty: "1 year", price: "K1,500" },
        { name: "Denim Jacket", type: "Clothes", durability: 90, lifespan: "5+ years", warranty: "6 months", price: "K650" },
          { name: "Leather Jacket", type: "Clothes", durability: 95, lifespan: "7+ years", warranty: "1 year", price: "K1,200" },
            { name: "Samsung Fridge", type: "Electrical", durability: 94, lifespan: "10-12 years", warranty: "2 years", price: "K9,500" },
              { name: "LG TV 43 Inch", type: "Electrical", durability: 89, lifespan: "7-8 years", warranty: "2 years", price: "K6,500" },
                { name: "Hisense Fridge", type: "Electrical", durability: 85, lifespan: "8-10 years", warranty: "1 year", price: "K7,200" },
                  { name: "Puma Sneakers", type: "Shoes", durability: 82, lifespan: "2 years", warranty: "6 months", price: "K950" },
                    { name: "Cotton T-Shirt", type: "Clothes", durability: 70, lifespan: "1-2 years", warranty: "None", price: "K180" },
                      { name: "Suit Wool", type: "Clothes", durability: 93, lifespan: "5-7 years", warranty: "1 year", price: "K2,500" },
                        { name: "Microwave Defy", type: "Electrical", durability: 86, lifespan: "6-8 years", warranty: "1 year", price: "K1,800" },
                          { name: "Kettle Russell", type: "Electrical", durability: 78, lifespan: "3-4 years", warranty: "1 year", price: "K650" },
                            { name: "School Shoes", type: "Shoes", durability: 84, lifespan: "1-2 years", warranty: "3 months", price: "K450" },
                              { name: "Jeans Levis", type: "Clothes", durability: 91, lifespan: "4-5 years", warranty: "6 months", price: "K750" },
                                { name: "Iron Philips", type: "Electrical", durability: 87, lifespan: "5 years", warranty: "2 years", price: "K900" },
                                  { name: "Hoodie", type: "Clothes", durability: 80, lifespan: "2-3 years", warranty: "None", price: "K350" },
                                    { name: "Fan Standing", type: "Electrical", durability: 83, lifespan: "5-6 years", warranty: "1 year", price: "K850" },
                                      { name: "iPhone 13", type: "Electrical", durability: 93, lifespan: "5-6 years", warranty: "1 year", price: "K8,500" },
                                        { name: "Samsung Galaxy A15", type: "Electrical", durability: 85, lifespan: "3-4 years", warranty: "1 year", price: "K3,200" },
                                          { name: "HP Laptop", type: "Electrical", durability: 90, lifespan: "5-7 years", warranty: "1 year", price: "K7,500" },
                                            { name: "Blender Von", type: "Electrical", durability: 76, lifespan: "2-3 years", warranty: "6 months", price: "K750" },
                                              { name: "Timberland Boots", type: "Shoes", durability: 94, lifespan: "5+ years", warranty: "1 year", price: "K2,200" },
                                                { name: "Vans Old Skool", type: "Shoes", durability: 83, lifespan: "2-3 years", warranty: "6 months", price: "K1,100" },
                                                  { name: "Dress Chitenge", type: "Clothes", durability: 88, lifespan: "3-4 years", warranty: "None", price: "K450" },
                                                    { name: "Shirt Formal", type: "Clothes", durability: 81, lifespan: "2-3 years", warranty: "None", price: "K300" },
                                                      { name: "Cap Nike", type: "Clothes", durability: 72, lifespan: "1-2 years", warranty: "None", price: "K250" },
                                                        { name: "Washing Machine LG", type: "Electrical", durability: 92, lifespan: "8-10 years", warranty: "2 years", price: "K8,000" },
                                                          { name: "Gas Stove 4 Plate", type: "Electrical", durability: 89, lifespan: "7-9 years", warranty: "1 year", price: "K2,800" },
                                                            { name: "Sandals Bata", type: "Shoes", durability: 68, lifespan: "1 year", warranty: "3 months", price: "K280" },
                                                              { name: "Winter Jacket", type: "Clothes", durability: 91, lifespan: "4-5 years", warranty: "6 months", price: "K900" },
                                                              ];
                                                              export default function App() {
                                                                const [search, setSearch] = useState('');
                                                                  const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
                                                                    return (
                                                                        <ScrollView style={styles.container}>
                                                                              <Text style={styles.logo}>VINKEB</Text>
                                                                                    <Text style={styles.tag}>Know Before You Buy Zambia</Text>
                                                                                          <Text style={styles.sub}>Check durability, lifespan and warranty before you pay</Text>
                                                                                                <TouchableOpacity style={styles.scanBtn} onPress={() => Alert.alert('Scanner', 'Scanner coming in next update. Type product name below.')}>
                                                                                                        <Text style={styles.scanText}>SCAN BARCODE</Text>
                                                                                                              </TouchableOpacity>
                                                                                                                    <TextInput style={styles.search} placeholder="Search Nike, fridge, jacket..." value={search} onChangeText={setSearch} />
                                                                                                                          {filtered.map((p, i) => (
                                                                                                                                  <View key={i} style={styles.card}>
                                                                                                                                            <Text style={styles.name}>{p.name} - {p.type}</Text>
                                                                                                                                                      <Text style={styles.score}>Score: {p.durability}%</Text>
                                                                                                                                                                <Text>Lifespan: {p.lifespan} | Warranty: {p.warranty}</Text>
                                                                                                                                                                          <Text style={styles.price}>Price: {p.price} {p.durability >= 85 ? 'WORTH IT' : 'CHECK CAREFULLY'}</Text>
                                                                                                                                                                                  </View>
                                                                                                                                                                                        ))}
                                                                                                                                                                                              <TouchableOpacity onPress={() => Linking.openURL('https://docs.google.com/document/d/1UJsvkRA97oiNarrIXv4HKZhWW7XRG7MLa9AWf-dz2PY/edit?usp=drivesdk')}>
                                                                                                                                                                                                      <Text style={styles.link}>Privacy Policy</Text>
                                                                                                                                                                                                            </TouchableOpacity>
                                                                                                                                                                                                                  <Text style={styles.footer}>Contact: victornkatya846@gmail.com | Made in Isoka, Zambia</Text>
                                                                                                                                                                                                                        <Text style={styles.footer}>Agrochemicals coming in next update!</Text>
                                                                                                                                                                                                                            </ScrollView>
                                                                                                                                                                                                                              );
                                                                                                                                                                                                                              }
                                                                                                                                                                                                                              const styles = StyleSheet.create({
                                                                                                                                                                                                                                container: { flex: 1, backgroundColor: '#f0f0ff', padding: 16 },
                                                                                                                                                                                                                                  logo: { fontSize: 36, fontWeight: 'bold', color: '#4a00e0', textAlign: 'center', marginTop: 20 },
                                                                                                                                                                                                                                    tag: { textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
                                                                                                                                                                                                                                      sub: { textAlign: 'center', color: '#666', marginVertical: 10 },
                                                                                                                                                                                                                                        scanBtn: { backgroundColor: '#4a00e0', padding: 16, borderRadius: 12, alignItems: 'center', marginVertical: 10 },
                                                                                                                                                                                                                                          scanText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
                                                                                                                                                                                                                                            search: { backgroundColor: 'white', padding: 12, borderRadius: 10, marginBottom: 12 },
                                                                                                                                                                                                                                              card: { backgroundColor: 'white', padding: 14, borderRadius: 12, marginBottom: 10 },
                                                                                                                                                                                                                                                name: { fontWeight: 'bold', fontSize: 16 },
                                                                                                                                                                                                                                                  score: { fontWeight: 'bold', color: '#4a00e0', marginVertical: 4 },
                                                                                                                                                                                                                                                    price: { fontWeight: 'bold', marginTop: 4 },
                                                                                                                                                                                                                                                      link: { color: '#4a00e0', textAlign: 'center', marginTop: 20, textDecorationLine: 'underline' },
                                                                                                                                                                                                                                                        footer: { textAlign: 'center', color: '#888', marginVertical: 10, fontSize: 12 },
                                                                                                                                                                                                                                                        });                                