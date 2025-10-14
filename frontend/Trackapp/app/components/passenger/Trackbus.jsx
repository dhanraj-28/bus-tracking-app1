import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const buses = [
  { id: "1", number: "18Ax", from: "Marina beach", to: "Central", arrival: "8:10 AM", expected: "8:45 AM" },
  { id: "2", number: "21A", from: "Marina beach", to: "Central", arrival: "8:30 AM", expected: "9:10 AM" },
  { id: "3", number: "3B", from: "Marina beach", to: "Central", arrival: "8:45 AM", expected: "9:20 AM" },
  { id: "4", number: "18Ax", from: "Marina beach", to: "Central", arrival: "8:10 AM", expected: "8:45 AM" },
  { id: "5", number: "18Ax", from: "Marina beach", to: "Central", arrival: "8:10 AM", expected: "8:45 AM" },
];

export function Trackbus() {
  const [from, setFrom] = useState("Marina beach");
  const [to, setTo] = useState("Central");
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Blue Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Track Bus</Text>
        <View style={styles.inputRow}>
          <TextInput
            value={from}
            onChangeText={setFrom}
            placeholder="From"
            placeholderTextColor="#999"
            style={styles.input}
          />
          <Text style={styles.arrow}>⇄</Text>
          <TextInput
            value={to}
            onChangeText={setTo}
            placeholder="To"
            placeholderTextColor="#999"
            style={styles.input}
          />
        </View>
        <Text style={styles.headerText}>{'\n'}Distance: 10km</Text>

      </View>

      {/* Bus List */}
      <FlatList
        data={buses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: "/BusDetailScreen", params: item })}
          >
            <Text style={styles.busNumber}>Bus Number: {item.number}</Text>
            <View style={styles.routeRow}>
              <View style={styles.routeIndicator}>
                <Text>●</Text>
                <View style={{ height: 12 }} />
                <Text>●</Text>
              </View>
              <View style={styles.routeText}>
                <Text>{item.from}</Text>
                <Text>{item.to}</Text>
              </View>
              <View style={styles.timing}>
                <Text>Arrival: {item.arrival}</Text>
                <Text>Expected: {item.expected}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

export function BusDetailScreen({ route }) {
  const { number, from, to, arrival, expected } = route.params;

  return (
    <View style={styles.detailContainer}>
      <Text style={styles.detailTitle}>Bus Number: {number}</Text>
      <Text style={styles.detailText}>From: {from}</Text>
      <Text style={styles.detailText}>To: {to}</Text>
      <Text style={styles.detailText}>Arrival: {arrival}</Text>
      <Text style={styles.detailText}>Expected: {expected}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#7A73D1",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    padding: 30,
    alignItems: "center",
  },
  headerText: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 8,
    marginHorizontal: 5,
    width: 120,
    textAlign: "center",
    fontSize: 16,
  },
  arrow: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 12,
    elevation: 4,
    padding: 15,
  },
  busNumber: { fontWeight: "bold", fontSize: 16, marginBottom: 10 },
  routeRow: { flexDirection: "row", alignItems: "center" },
  routeIndicator: { alignItems: "center", marginRight: 10 },
  routeText: { flex: 1, fontSize: 15 },
  timing: { alignItems: "flex-end" },
});


export default Trackbus;