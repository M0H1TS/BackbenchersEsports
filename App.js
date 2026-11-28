import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  const tournaments = [
    { id: 1, title: 'BGMI Daily Scrims', prize: '₹1,000', time: 'Aaj, 6 PM', slots: '12/48 Slots' },
    { id: 2, title: 'Free Fire Max Cup', prize: '₹500', time: 'Kal, 4 PM', slots: '20/48 Slots' },
    { id: 3, title: 'BGMI Mega Showdown', prize: '₹5,000', time: 'Sunday, 7 PM', slots: '5/100 Slots' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>BACKBENCHERS</Text>
        <Text style={styles.subLogo}>ESPORTS</Text>
        <Text style={styles.tagline}>Play. Win. Repeat.</Text>
      </View>

      <ScrollView style={styles.list}>
        <Text style={styles.sectionTitle}>Upcoming Tournaments</Text>
        {tournaments.map((t) => (
          <View key={t.id} style={styles.card}>
            <Text style={styles.cardTitle}>{t.title}</Text>
            <Text style={styles.cardText}>🏆 Prize: {t.prize}</Text>
            <Text style={styles.cardText}>🕒 {t.time}</Text>
            <Text style={styles.cardText}>👥 {t.slots}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Join Now</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  header: { padding: 20, alignItems: 'center', backgroundColor: '#1A1A1A' },
  logo: { color: '#FFD700', fontSize: 28, fontWeight: 'bold' },
  subLogo: { color: '#fff', fontSize: 18, letterSpacing: 5 },
  tagline: { color: '#aaa', marginTop: 5 },
  list: { padding: 15 },
  sectionTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  card: { backgroundColor: '#1E1E1E', padding: 15, borderRadius: 12, marginBottom: 12 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cardText: { color: '#ccc', marginTop: 4 },
  button: { backgroundColor: '#FFD700', padding: 10, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  buttonText: { fontWeight: 'bold', color: '#000' },
});