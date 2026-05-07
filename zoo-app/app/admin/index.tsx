import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function AdminDashboard() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.stats}>Total Visitors: 0</Text>
        <Text style={styles.stats}>Avg. Steps: 0</Text>
      </View>
      <Text>Visitor analytics and graphs will appear here.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { 
    backgroundColor: '#f0f0f0', 
    padding: 20, 
    borderRadius: 10, 
    width: '100%',
    marginBottom: 20 
  },
  stats: { fontSize: 18, marginVertical: 5 }
});