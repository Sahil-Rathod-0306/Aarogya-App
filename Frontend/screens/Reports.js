import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LineChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";

const vitalsData = [
  { id: "1", name: "Rahul Patil", bp: "120/80", sugar: 98, weight: 65, pulse: 74, temp: 36.9, date: "2025-09-14" },
  { id: "2", name: "Asha Deshmukh", bp: "130/90", sugar: 110, weight: 72, pulse: 80, temp: 37.1, date: "2025-09-14" },
  { id: "3", name: "Ramesh Kulkarni", bp: "125/82", sugar: 102, weight: 70, pulse: 76, temp: 36.8, date: "2025-09-15" },
  { id: "4", name: "Suman Pawar", bp: "118/78", sugar: 95, weight: 60, pulse: 72, temp: 36.7, date: "2025-09-15" },
  { id: "5", name: "Vijay Shinde", bp: "135/88", sugar: 115, weight: 80, pulse: 82, temp: 37.2, date: "2025-09-16" },
  { id: "6", name: "Priya Jadhav", bp: "122/79", sugar: 100, weight: 55, pulse: 70, temp: 36.5, date: "2025-09-16" },
  { id: "7", name: "Sunil Patankar", bp: "140/95", sugar: 128, weight: 85, pulse: 90, temp: 37.5, date: "2025-09-17" },
  { id: "8", name: "Meena Bhosale", bp: "119/80", sugar: 99, weight: 62, pulse: 75, temp: 36.6, date: "2025-09-17" },
  { id: "9", name: "Arun Khedekar", bp: "126/85", sugar: 105, weight: 77, pulse: 78, temp: 36.9, date: "2025-09-18" },
  { id: "10", name: "Neha More", bp: "121/81", sugar: 97, weight: 58, pulse: 73, temp: 36.7, date: "2025-09-18" },
  { id: "11", name: "Suresh Kadam", bp: "128/89", sugar: 112, weight: 68, pulse: 79, temp: 37.0, date: "2025-09-19" },
  { id: "12", name: "Anita Chavan", bp: "124/84", sugar: 101, weight: 63, pulse: 74, temp: 36.8, date: "2025-09-19" },
];

const screenWidth = Dimensions.get("window").width;

export default function Reports() {
  const [filter, setFilter] = useState("7d");

  const sugarData = {
    labels: vitalsData.slice(0, 7).map((d) => d.date.split("-")[2]),
    datasets: [{ data: vitalsData.slice(0, 7).map((d) => d.sugar), color: () => "#1976D2" }],
  };

  const getCardColor = (sugar) => {
    if (sugar > 120) return "#FFCDD2"; // High
    if (sugar > 100) return "#FFE0B2"; // Medium
    return "#C8E6C9"; // Normal
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reports & History</Text>

      {/* Filter Buttons */}
      <View style={styles.filterRow}>
        {["7d", "30d", "6m"].map((f) => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)}>
            <LinearGradient
              colors={filter === f ? ["#2E7D32", "#81C784"] : ["#eee", "#eee"]}
              style={styles.filterBtn}
            >
              <Text style={[styles.filterText, filter === f && { color: "#fff" }]}>
                {f === "7d" ? "7 Days" : f === "30d" ? "30 Days" : "6 Months"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Blood Sugar Chart */}
      <Text style={styles.sectionTitle}>Blood Sugar Trend</Text>
      <LineChart
        data={sugarData}
        width={screenWidth - 30}
        height={220}
        chartConfig={{
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: () => "#1976D2",
          labelColor: () => "#555",
          propsForDots: { r: "4", strokeWidth: "2", stroke: "#1976D2" },
        }}
        bezier
        style={{ borderRadius: 12, marginVertical: 10 }}
      />

      {/* Vitals History */}
      <Text style={styles.sectionTitle}>Vitals History</Text>
      <FlatList
        data={vitalsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: getCardColor(item.sugar) }]}>
            <Ionicons name="person-circle" size={30} color="#1976D2" />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.details}>
                BP: {item.bp} | Sugar: {item.sugar} mg/dL | Wt: {item.weight} kg
              </Text>
              <Text style={styles.details}>
                Pulse: {item.pulse} bpm | Temp: {item.temp}°C
              </Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f7", padding: 15 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#2E7D32" },
  filterRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  filterBtn: { borderRadius: 12, paddingVertical: 8, paddingHorizontal: 14, elevation: 2 },
  filterText: { color: "#000", fontWeight: "600", textAlign: "center" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 10, color: "#1976D2" },
  card: { flexDirection: "row", borderRadius: 12, padding: 12, marginBottom: 10, elevation: 2, alignItems: "center" },
  name: { fontWeight: "bold", fontSize: 16 },
  details: { fontSize: 14, color: "#555" },
  date: { fontSize: 12, color: "#999", marginTop: 2 },
});
