import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

// Language dictionary
const LANG = {
  en: {
    title: "ASHA Worker Dashboard",
    totalPatients: "Total Patients",
    visitsThisWeek: "Visits This Week",
    highPriority: "High Priority",
    searchPlaceholder: "Search patient by name or village...",
    medications: "Medications:",
    visitDue: "Visit Due",
    medicationNamePlaceholder: "Medication",
    setTime: "Set Time",
    add: "Add",
    error: "Error",
    success: "Success",
    errorMessage: "Select a patient and fill all fields",
    successMessage: "Medication reminder added!",
  },
  hi: {
    title: "आशा कार्यकर्ता डैशबोर्ड",
    totalPatients: "कुल मरीज",
    visitsThisWeek: "इस सप्ताह की यात्राएं",
    highPriority: "उच्च प्राथमिकता",
    searchPlaceholder: "नाम या गांव से मरीज खोजें...",
    medications: "दवाएं:",
    visitDue: "यात्रा लंबित",
    medicationNamePlaceholder: "दवा का नाम",
    setTime: "समय सेट करें",
    add: "जोड़ें",
    error: "त्रुटि",
    success: "सफलता",
    errorMessage: "कृपया मरीज चुनें और सभी फ़ील्ड भरें",
    successMessage: "दवा अनुस्मारक जोड़ा गया!",
  },
};

const patients = [
  { id: "1", name: "Sunita Devi", age: 48, village: "Rampur", condition: "Diabetes", risk: "High", lastCheckup: "2025-09-15", visitDue: true },
  { id: "2", name: "Ramesh Yadav", age: 52, village: "Hardoi", condition: "Hypertension", risk: "Medium", lastCheckup: "2025-09-16", visitDue: false },
  { id: "3", name: "Meena Sharma", age: 39, village: "Nagpur", condition: "Healthy", risk: "Low", lastCheckup: "2025-09-14", visitDue: false },
];

const dummyMedications = {
  "1": [{ id: 1, name: "BP Tablet", time: "08:00 AM", taken: false }],
  "2": [{ id: 2, name: "Insulin", time: "09:00 AM", taken: false }],
  "4": [{ id: 3, name: "Heart Med", time: "10:00 AM", taken: false }],
};

export default function AshaDashboard() {
  const [lang, setLang] = useState("en"); // Language state
  const [search, setSearch] = useState("");
  const [medications, setMedications] = useState(dummyMedications);
  const [newMedName, setNewMedName] = useState("");
  const [newMedTime, setNewMedTime] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const t = LANG[lang]; // Get translations based on selected language

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.village.toLowerCase().includes(search.toLowerCase())
  );

  const getRiskColor = (risk) => {
    switch (risk) {
      case "High":
        return "#D32F2F";
      case "Medium":
        return "#FF9800";
      case "Low":
        return "#388E3C";
      default:
        return "#555";
    }
  };

  const addMedicationReminder = () => {
    if (!selectedPatientId || !newMedName || !newMedTime) {
      Alert.alert(t.error, t.errorMessage);
      return;
    }
    const newMed = {
      id: Date.now(),
      name: newMedName,
      time: newMedTime,
      taken: false,
    };
    setMedications((prev) => {
      const patientMeds = prev[selectedPatientId] || [];
      return { ...prev, [selectedPatientId]: [...patientMeds, newMed] };
    });
    setNewMedName("");
    setNewMedTime("");
    Alert.alert(t.success, t.successMessage);
  };

  const handleTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const hours = selectedTime.getHours();
      const minutes = selectedTime.getMinutes();
      const formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
      setNewMedTime(formattedTime);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>{t.title}</Text>

        {/* Language Toggle */}
        <TouchableOpacity
          style={styles.langToggle}
          onPress={() => setLang(lang === "en" ? "hi" : "en")}
        >
          <Text style={styles.langToggleText}>
            {lang === "en" ? "हिंदी" : "English"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: "#e8f5e9" }]}>
          <Ionicons name="people" size={24} color="#2E7D32" />
          <Text style={styles.statValue}>45</Text>
          <Text style={styles.statLabel}>{t.totalPatients}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: "#e3f2fd" }]}>
          <Ionicons name="calendar" size={24} color="#1976D2" />
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>{t.visitsThisWeek}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: "#ffebee" }]}>
          <Ionicons name="alert-circle" size={24} color="#D32F2F" />
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>{t.highPriority}</Text>
        </View>
      </View>
      

      {/* Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#555" />
        <TextInput
          style={styles.input}
          placeholder={t.searchPlaceholder}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Patient List */}
      <FlatList
        data={filteredPatients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View
              style={[
                styles.riskIndicator,
                { backgroundColor: getRiskColor(item.risk) },
              ]}
            />
            <Ionicons name="person-circle" size={50} color="#1976D2" />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.name}>
                {item.name} ({item.age} yrs)
              </Text>
              <Text style={styles.details}>Village: {item.village}</Text>
              <Text style={styles.details}>Condition: {item.condition}</Text>
              <Text style={styles.details}>Last Checkup: {item.lastCheckup}</Text>
              {item.visitDue && (
                <Text style={styles.visitDue}>{t.visitDue}</Text>
              )}

              {/* Show patient's medications */}
              {medications[item.id] && medications[item.id].length > 0 && (
                <View style={{ marginTop: 6 }}>
                  <Text style={{ fontWeight: "bold", color: "#1976D2" }}>
                    {t.medications}
                  </Text>
                  {medications[item.id].map((med) => (
                    <TouchableOpacity key={med.id}>
                      <Text
                        style={{
                          color: med.taken ? "#999" : "#388E3C",
                          marginTop: 2,
                        }}
                      >
                        • {med.name} at {med.time} {med.taken && "✅"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Add new medication reminder for this patient */}
              <View style={styles.medicationInputContainer}>
                <TextInput
                  style={styles.medicationInput}
                  placeholder={t.medicationNamePlaceholder}
                  value={selectedPatientId === item.id ? newMedName : ""}
                  onChangeText={(text) => {
                    setSelectedPatientId(item.id);
                    setNewMedName(text);
                  }}
                />
                <TouchableOpacity
                  style={styles.timePickerButton}
                  onPress={() => setShowTimePicker(true)}
                >
                  <Text style={styles.timePickerText}>
                    {selectedPatientId === item.id && newMedTime
                      ? newMedTime
                      : t.setTime}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={addMedicationReminder}
                >
                  <Text style={styles.addButtonText}>{t.add}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Time Picker */}
      {showTimePicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          is24Hour={false}
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleTimeChange}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6f9", padding: 15 },
  headerContainer: {
    marginTop: 50, // Moves the header further down
    marginBottom: 20, // Adds space below the header
    alignItems: "center", // Centers the header content
  },
  title: {
    fontSize: 26, // Increased font size for better visibility
    fontWeight: "bold",
    color: "#2E7D32",
    textAlign: "center",
  },
  langToggle: {
    alignSelf: "flex-end",
    padding: 8,
    backgroundColor: "#1976D2",
    borderRadius: 8,
    marginBottom: 10,
  },
  langToggleText: { color: "#fff", fontWeight: "bold" },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  statCard: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 4,
    padding: 12,
    borderRadius: 10,
    elevation: 4,
  },
  statValue: { fontSize: 20, fontWeight: "bold", marginTop: 4 },
  statLabel: { fontSize: 12, color: "#444" },
  searchBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },
  input: { marginLeft: 10, flex: 1, fontSize: 16, backgroundColor: "#fff", borderRadius: 6 },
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
  visitDue: { color: "#D32F2F", fontWeight: "bold", marginTop: 2 },
  medicationInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  medicationInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 8,
    backgroundColor: "#fff",
  },
  timePickerButton: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 8,
    backgroundColor: "#fff",
  },
  timePickerText: {
    fontSize: 14,
    color: "#555",
  },
  addButton: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});