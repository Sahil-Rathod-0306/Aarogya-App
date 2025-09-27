import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Alert, Linking } from "react-native";
import { Ionicons, MaterialCommunityIcons, FontAwesome5, Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

// Language dictionary
const LANG = {
  en: {
    appName: "Aarogya Sahayak",
    welcome: "Hello",
    bloodPressure: "Blood Pressure",
    bloodSugar: "Blood Sugar",
    weight: "Weight",
    medications: "Medications",
    pending: "Pending",
    today: "Today",
    logVitals: "Log Vitals",
    contactAsha: "Contact ASHA",
    reports: "Reports",
    emergency: "Emergency",
    medicationReminders: "Medication Reminders",
    markAsTaken: "Mark as Taken",
    taken: "Taken ✅",
    healthFeed: "Today’s Health Feed",
    emergencyCall: "Emergency Call",
    emergencyMessage: "Do you want to call emergency services?",
    cancel: "Cancel",
    call: "Call",
    success: "Success",
    medicationSuccess: "Medication marked as taken!",
  },
  hi: {
    appName: "आरोग्य सहायक",
    welcome: "नमस्ते",
    bloodPressure: "रक्तचाप",
    bloodSugar: "रक्त शर्करा",
    weight: "वजन",
    medications: "दवाएं",
    pending: "लंबित",
    today: "आज",
    logVitals: "स्वास्थ्य माप दर्ज करें",
    contactAsha: "आशा से संपर्क करें",
    reports: "रिपोर्ट्स",
    emergency: "आपातकालीन",
    medicationReminders: "दवा अनुस्मारक",
    markAsTaken: "ले लिया गया चिह्नित करें",
    taken: "ले लिया ✅",
    healthFeed: "आज का स्वास्थ्य फ़ीड",
    emergencyCall: "आपातकालीन कॉल",
    emergencyMessage: "क्या आप आपातकालीन सेवाओं को कॉल करना चाहते हैं?",
    cancel: "रद्द करें",
    call: "कॉल करें",
    success: "सफलता",
    medicationSuccess: "दवा को लिया गया चिह्नित किया गया!",
  },
};

export default function PatientDashboard() {
  const [lang, setLang] = useState("en"); // Language state
  const [feed, setFeed] = useState([
    { id: 1, type: "reminder", text: "Take BP medicine at 8:00 AM", done: false },
    { id: 2, type: "tip", text: "Drink 8 glasses of water today 💧" },
    { id: 3, type: "appointment", text: "Doctor visit tomorrow, 10:00 AM" },
    { id: 4, type: "asha", text: "ASHA worker Sunita Devi sent you a message." },
  ]);
  const [medications, setMedications] = useState([
    { id: 1, name: "BP Tablet", time: "08:00 AM", taken: false },
    { id: 2, name: "Insulin", time: "09:00 AM", taken: false },
    { id: 3, name: "Vitamin D", time: "12:00 PM", taken: false },
  ]);
  const navigation = useNavigation();

  const t = LANG[lang]; // Get translations based on selected language

  // Quick Action Handlers
  const handleQuickAction = (action) => {
    switch (action) {
      case "logVitals":
        navigation.navigate("LogVitals");
        break;
      case "contactAsha":
        // Open the dial pad with 1234567890 pre-filled
        Linking.openURL("tel:1234567890").catch((err) =>
          Alert.alert("Error", "Unable to open dialer")
        );
        break;
      case "reports":
        navigation.navigate("Reports");
        break;
      case "emergency":
        // Open the dial pad with 108 pre-filled
        Linking.openURL("tel:108").catch((err) =>
          Alert.alert("Error", "Unable to open dialer")
        );
        break;
      default:
        break;
    }
  };

  // Mark medication as taken
  const markMedicationTaken = (id) => {
    setMedications((prev) => prev.map((m) => (m.id === id ? { ...m, taken: true } : m)));
    Alert.alert(t.success, t.medicationSuccess);
  };

  return (
    <ScrollView style={styles.bg} contentContainerStyle={styles.container}>
      {/* Header */}
      <LinearGradient colors={["#2E7D32", "#81C784"]} style={styles.header}>
        <Text style={styles.logo}>{t.appName}</Text>
        <View style={styles.headerRight}>
          <Ionicons name="notifications" size={24} color="#fff" />
          <Image source={require("../assets/snack-icon.png")} style={styles.avatar} />
        </View>
      </LinearGradient>

      {/* Language Toggle */}
      <TouchableOpacity
        style={styles.langToggle}
        onPress={() => setLang(lang === "en" ? "hi" : "en")}
      >
        <Text style={styles.langToggleText}>{lang === "en" ? "हिंदी" : "English"}</Text>
      </TouchableOpacity>

      {/* Welcome */}
      <Text style={styles.welcome}>{t.welcome}, Ramesh 👋</Text>

      {/* Health Status Grid */}
      <View style={styles.grid}>
        <LinearGradient colors={["#ffe5e5", "#fff"]} style={styles.card}>
          <MaterialCommunityIcons name="heart-pulse" size={30} color="#e53935" />
          <Text style={styles.cardTitle}>{t.bloodPressure}</Text>
          <Text style={styles.cardValue}>120/80 mmHg</Text>
          <Text style={styles.cardStatus}>Normal</Text>
        </LinearGradient>

        <LinearGradient colors={["#e3f2fd", "#fff"]} style={styles.card}>
          <FontAwesome5 name="syringe" size={28} color="#1976D2" />
          <Text style={styles.cardTitle}>{t.bloodSugar}</Text>
          <Text style={styles.cardValue}>98 mg/dL</Text>
          <Text style={styles.cardStatus}>Good</Text>
        </LinearGradient>

        <LinearGradient colors={["#e8f5e9", "#fff"]} style={styles.card}>
          <Ionicons name="fitness" size={28} color="#388E3C" />
          <Text style={styles.cardTitle}>{t.weight}</Text>
          <Text style={styles.cardValue}>65 kg</Text>
          <Text style={styles.cardStatus}>BMI: 23</Text>
        </LinearGradient>

        <LinearGradient colors={["#fff3e0", "#fff"]} style={styles.card}>
          <Ionicons name="medkit" size={28} color="#ff7b1c" />
          <Text style={styles.cardTitle}>{t.medications}</Text>
          <Text style={styles.cardValue}>
            {medications.filter((m) => !m.taken).length} {t.pending}
          </Text>
          <Text style={styles.cardStatus}>{t.today}</Text>
        </LinearGradient>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>{t.logVitals}</Text>
      <View style={styles.quickRow}>
        <TouchableOpacity
          style={[styles.quickBtn, { backgroundColor: "#C8E6C9" }]}
          onPress={() => handleQuickAction("logVitals")}
        >
          <Feather name="activity" size={26} color="#2E7D32" />
          <Text style={styles.quickText}>{t.logVitals}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickBtn, { backgroundColor: "#BBDEFB" }]}
          onPress={() => handleQuickAction("contactAsha")}
        >
          <Ionicons name="person" size={26} color="#1976D2" />
          <Text style={styles.quickText}>{t.contactAsha}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickBtn, { backgroundColor: "#FFE0B2" }]}
          onPress={() => handleQuickAction("reports")}
        >
          <Ionicons name="bar-chart" size={26} color="#ff7b1c" />
          <Text style={styles.quickText}>{t.reports}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickBtn, { backgroundColor: "#EF9A9A" }]}
          onPress={() => handleQuickAction("emergency")}
        >
          <Ionicons name="call" size={26} color="#fff" />
          <Text style={[styles.quickText, { color: "#fff" }]}>{t.emergency}</Text>
        </TouchableOpacity>
      </View>

      {/* Medication Reminders */}
      <Text style={styles.sectionTitle}>{t.medicationReminders}</Text>
      <View style={styles.feedList}>
        {medications.map((med) => (
          <LinearGradient key={med.id} colors={["#fff", "#f1f8e9"]} style={styles.feedCard}>
            <Text style={styles.feedText}>
              • {med.name} at {med.time}
            </Text>
            {!med.taken && (
              <TouchableOpacity onPress={() => markMedicationTaken(med.id)}>
                <Text style={{ color: "#2E7D32", fontWeight: "600", marginTop: 4 }}>
                  {t.markAsTaken}
                </Text>
              </TouchableOpacity>
            )}
            {med.taken && (
              <Text style={{ color: "#999", fontWeight: "600", marginTop: 4 }}>{t.taken}</Text>
            )}
          </LinearGradient>
        ))}
      </View>

      {/* Health Feed */}
      <Text style={styles.sectionTitle}>{t.healthFeed}</Text>
      <View style={styles.feedList}>
        {feed.map((item) => (
          <LinearGradient key={item.id} colors={["#fff", "#f1f8e9"]} style={styles.feedCard}>
            <Text style={styles.feedText}>• {item.text}</Text>
          </LinearGradient>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: "#f0f4f7" },
  container: { paddingBottom: 40 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 30, // Increased padding for more space inside the header
    paddingBottom: 10, // Increased padding to move the header further down
    height: 120, // Set a fixed height for the header
    borderBottomLeftRadius: 15, // Rounded corners for a better look
    borderBottomRightRadius: 15,
    elevation: 2,
    backgroundColor: "#2E7D32", // Ensure the background color is consistent
  },
  logo: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 24, // Increased font size for better visibility
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40, // Increased size for better visibility
    height: 40,
    borderRadius: 20,
    marginLeft: 12,
  },
  langToggle: {
    alignSelf: "flex-end",
    padding: 8,
    backgroundColor: "#1976D2",
    borderRadius: 8,
    margin: 10,
  },
  langToggleText: { color: "#fff", fontWeight: "bold" },
  welcome: {
    fontSize: 22, // Increased font size for better visibility
    fontWeight: "bold",
    margin: 15,
    marginTop: 5, // Added margin to push the content below the header
    color: "#333",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginHorizontal: 12 },
  card: { width: "47%", borderRadius: 14, padding: 16, marginBottom: 12, elevation: 3 },
  cardTitle: { fontSize: 15, fontWeight: "600", color: "#333", marginTop: 6 },
  cardValue: { fontSize: 17, fontWeight: "bold", color: "#222" },
  cardStatus: { fontSize: 13, color: "#555", marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginTop: 18, marginLeft: 12, color: "#1976D2" },
  quickRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around", marginVertical: 12 },
  quickBtn: { width: "22%", aspectRatio: 1, borderRadius: 14, justifyContent: "center", alignItems: "center", elevation: 3, margin: 4 },
  quickText: { fontSize: 13, textAlign: "center", marginTop: 5, fontWeight: "600", color: "#333" },
  feedList: { marginHorizontal: 12, marginTop: 10 },
  feedCard: { padding: 14, borderRadius: 14, marginVertical: 6, elevation: 2 },
  feedText: { fontSize: 15, color: "#444" },
});