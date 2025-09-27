import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const patients = [
  { id: "1", name: "Rahul Patil", age: 45, village: "Rampur", bp: "140/95", sugar: 128, risk: "High", lastVisit: "2025-09-17" },
  { id: "2", name: "Asha Deshmukh", age: 52, village: "Hardoi", bp: "130/90", sugar: 110, risk: "Medium", lastVisit: "2025-09-14" },
  { id: "3", name: "Ramesh Kulkarni", age: 39, village: "Nagpur", bp: "125/82", sugar: 102, risk: "Low", lastVisit: "2025-09-15" },
  { id: "4", name: "Suman Pawar", age: 50, village: "Kolhapur", bp: "150/100", sugar: 135, risk: "High", lastVisit: "2025-09-16" },
  { id: "5", name: "Vijay Shinde", age: 60, village: "Aurangabad", bp: "135/88", sugar: 115, risk: "Medium", lastVisit: "2025-09-16" },
  { id: "6", name: "Priya Jadhav", age: 42, village: "Satara", bp: "122/79", sugar: 100, risk: "Low", lastVisit: "2025-09-16" },
  { id: "7", name: "Sunil Patankar", age: 55, village: "Pune", bp: "145/96", sugar: 130, risk: "High", lastVisit: "2025-09-17" },
  { id: "8", name: "Meena Bhosale", age: 47, village: "Solapur", bp: "119/80", sugar: 99, risk: "Low", lastVisit: "2025-09-17" },
  { id: "9", name: "Arun Khedekar", age: 53, village: "Sangli", bp: "126/85", sugar: 105, risk: "Medium", lastVisit: "2025-09-18" },
  { id: "10", name: "Neha More", age: 36, village: "Nashik", bp: "121/81", sugar: 97, risk: "Low", lastVisit: "2025-09-18" },
  { id: "11", name: "Suresh Kadam", age: 62, village: "Mumbai", bp: "160/100", sugar: 145, risk: "High", lastVisit: "2025-09-19" },
  { id: "12", name: "Anita Chavan", age: 41, village: "Thane", bp: "124/84", sugar: 101, risk: "Low", lastVisit: "2025-09-19" },
];

export default function DoctorDashboard() {
  const [search, setSearch] = useState("");

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.village.toLowerCase().includes(search.toLowerCase())
  );

  const getRiskColor = (risk) => {
    switch (risk) {
      case "High": return "#D32F2F";
      case "Medium": return "#FF9800";
      case "Low": return "#388E3C";
      default: return "#555";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Doctor Dashboard</Text>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#555" />
        <TextInput
          style={styles.input}
          placeholder="Search patient by name or village..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Patient list */}
      <FlatList
        data={filteredPatients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={[styles.riskIndicator, { backgroundColor: getRiskColor(item.risk) }]} />
            <Ionicons name="person-circle" size={50} color="#1976D2" />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.name}>{item.name} ({item.age} yrs)</Text>
              <Text style={styles.details}>Village: {item.village}</Text>
              <Text style={styles.details}>BP: {item.bp} | Sugar: {item.sugar} mg/dL</Text>
              <Text style={styles.details}>Last Visit: {item.lastVisit}</Text>
            </View>
            <TouchableOpacity style={[styles.riskBadge, { backgroundColor: getRiskColor(item.risk) }]}>
              <Text style={styles.riskText}>{item.risk}</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#4CAF50" }]}>
          <MaterialCommunityIcons name="account-plus" size={22} color="#fff" />
          <Text style={styles.actionText}>Add Patient</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#2196F3" }]}>
          <Ionicons name="calendar-outline" size={22} color="#fff" />
          <Text style={styles.actionText}>Schedule</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#FF9800" }]}>
          <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" />
          <Text style={styles.actionText}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#9C27B0" }]}>
          <Ionicons name="document-text-outline" size={22} color="#fff" />
          <Text style={styles.actionText}>Reports</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6f9", padding: 15 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#2E7D32" },
  searchBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },
  input: { marginLeft: 10, flex: 1, fontSize: 16 },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    alignItems: "center",
    position: "relative",
  },
  riskIndicator: {
    width: 6,
    height: "100%",
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    position: "absolute",
    left: 0,
    top: 0,
  },
  name: { fontWeight: "bold", fontSize: 16 },
  details: { fontSize: 14, color: "#555" },
  riskBadge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  riskText: { color: "#fff", fontWeight: "bold" },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  actionText: { color: "#fff", fontSize: 12, marginTop: 4, fontWeight: "bold" },
});
