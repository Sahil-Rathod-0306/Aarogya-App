import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Image,
} from "react-native";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import ChatBot from "../components/ChatBot"; // Floating chatbot

// Multi-language support
const LANG = {
  en: {
    title: "Aarogya Sahayak",
    tagline: "Your Health Companion",
    rolePatient: "For Patients",
    roleAsha: "For ASHA Workers",
    roleDoctor: "For Doctors",
    keyFeatures: "Key Features",
    feature1: "Track Vitals",
    feature1Desc: "Monitor BP, Sugar, Weight with trends",
    feature2: "Connect with ASHA",
    feature2Desc: "Call, message or schedule visits",
    feature3: "Health Education",
    feature3Desc: "Learn health management in your language",
    feature4: "Emergency Support",
    feature4Desc: "24/7 emergency contact and support",
    getStarted: "Get Started →",
  },
  hi: {
    title: "आरोग्य सहायक",
    tagline: "स्वास्थ्य का सहारा",
    rolePatient: "रोगियों के लिए",
    roleAsha: "आशा कार्यकर्ताओं के लिए",
    roleDoctor: "डॉक्टरों के लिए",
    keyFeatures: "मुख्य विशेषताएँ",
    feature1: "स्वास्थ्य माप",
    feature1Desc: "बीपी, शुगर, वजन की निगरानी",
    feature2: "आशा से संपर्क करें",
    feature2Desc: "कॉल, मैसेज या विज़िट शेड्यूल करें",
    feature3: "स्वास्थ्य शिक्षा",
    feature3Desc: "अपनी भाषा में स्वास्थ्य सीखें",
    feature4: "आपातकालीन सहायता",
    feature4Desc: "24/7 आपातकालीन संपर्क",
    getStarted: "शुरू करें →",
  },
};

export default function Home({ navigation }) {
  const [lang, setLang] = useState("en");
  const t = LANG[lang];

  return (
    <LinearGradient colors={["#E3F2FD", "#E8F5E9"]} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        {/* Header */}
        <LinearGradient colors={["#2E7D32", "#81C784"]} style={styles.header}>
          <Text style={styles.headerTitle}>{t.title}</Text>
          <Text style={styles.headerTagline}>{t.tagline}</Text>
          <TouchableOpacity
            style={styles.langBtn}
            onPress={() => setLang(lang === "en" ? "hi" : "en")}
          >
            <Text style={styles.langText}>{lang === "en" ? "हिंदी" : "EN"}</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Role Cards */}
        <View style={styles.cardRow}>
          <RoleCard
            bg="#E3F2FD"
            iconBg="#BBDEFB"
            icon={<FontAwesome5 name="user-injured" size={28} color="#1976D2" />}
            title={t.rolePatient}
            desc="Track your health, connect with ASHA workers"
            onPress={() => navigation.navigate("Login", { role: "patient" })}
          />
          <RoleCard
            bg="#E8F5E9"
            iconBg="#C8E6C9"
            icon={<Ionicons name="md-heart" size={28} color="#388E3C" />}
            title={t.roleAsha}
            desc="Manage patients, schedule visits"
            onPress={() => navigation.navigate("Login", { role: "asha" })}
          />
          <RoleCard
            bg="#FFF3E0"
            iconBg="#FFE0B2"
            icon={<MaterialCommunityIcons name="stethoscope" size={28} color="#F4511E" />}
            title={t.roleDoctor}
            desc="Monitor patients, provide guidance"
            onPress={() => navigation.navigate("Login", { role: "doctor" })}
          />
        </View>

        {/* Key Features */}
        <Text style={styles.sectionHeader}>{t.keyFeatures}</Text>
        <View style={styles.featuresRow}>
          <Feature
            icon={<Ionicons name="pulse" size={28} color="#1976D2" />}
            title={t.feature1}
            desc={t.feature1Desc}
          />
          <Feature
            icon={<Ionicons name="chatbox-ellipses" size={28} color="#1976D2" />}
            title={t.feature2}
            desc={t.feature2Desc}
          />
          <Feature
            icon={<Ionicons name="book" size={28} color="#1976D2" />}
            title={t.feature3}
            desc={t.feature3Desc}
          />
          <Feature
            icon={<Ionicons name="shield-checkmark" size={28} color="#1976D2" />}
            title={t.feature4}
            desc={t.feature4Desc}
          />
        </View>
      </ScrollView>

      {/* Floating Chatbot */}
      <ChatBot />
    </LinearGradient>
  );
}

/* --- Subcomponents --- */
function RoleCard({ bg, iconBg, icon, title, desc, onPress }) {
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: bg }]} onPress={onPress}>
      <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>{icon}</View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{desc}</Text>
      <Text style={styles.cardLink}>Get Started →</Text>
    </TouchableOpacity>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <View style={styles.featureBox}>
      <View style={styles.featureIcon}>{icon}</View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{desc}</Text>
    </View>
  );
}

/* --- Styles --- */
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 40,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: "center",
  },
  headerTitle: { fontSize: 28, fontWeight: "bold", color: "#fff", textAlign: "center" },
  headerTagline: { fontSize: 16, color: "#fff", marginTop: 4, textAlign: "center" },
  langBtn: {
    marginTop: 10,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 12,
  },
  langText: { fontWeight: "600", color: "#fff" },

  cardRow: { marginVertical: 30, paddingHorizontal: 20 },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginTop: 6 },
  cardDesc: { fontSize: 14, color: "#555", marginTop: 4 },
  cardLink: { marginTop: 10, color: "#1976D2", fontWeight: "600" },

  sectionHeader: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#1976D2", paddingHorizontal: 20 },
  featuresRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", paddingHorizontal: 20 },
  featureBox: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  featureIcon: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  featureTitle: { fontSize: 16, fontWeight: "bold", marginTop: 4 },
  featureDesc: { fontSize: 13, color: "#666", marginTop: 2 },
});