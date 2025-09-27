import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import { Ionicons, MaterialCommunityIcons, FontAwesome5, Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const LandingScreen = ({ navigation }) => {
  const [lang, setLang] = useState("EN");

  const featureIcons = [
    { icon: <Feather name="activity" size={26} color="#32c787" />, title: "Track Vitals" },
    { icon: <FontAwesome5 name="book-medical" size={26} color="#ff7b1c" />, title: "Health Education" },
    { icon: <MaterialCommunityIcons name="shield" size={26} color="#e72c32" />, title: "Emergency Support" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.appName}>Aarogya Sahayak</Text>
      <Text style={styles.tagline}>स्वास्थ्य का सहारा / Your Health Companion</Text>

      {/* Language Selector */}
      <View style={styles.langRow}>
        {["EN","HI","BN","TE","TA"].map(code => (
          <TouchableOpacity key={code} onPress={() => setLang(code)} style={[styles.langButton, lang === code && styles.langActive]}>
            <Text style={[styles.langText, lang === code && { color: "#fff"}]}>{code}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hero Image */}
      <Image source={require("../assets/snack-icon.png")} style={styles.heroImage} />

      {/* Role Buttons */}
      <View style={styles.roleContainer}>
        <LinearGradient colors={["#22bb66","#2ed573"]} style={styles.roleCard}>
          <TouchableOpacity style={styles.roleInner} onPress={() => navigation.navigate("PatientDashboard")}>
            <Ionicons name="person-circle-outline" size={40} color="#fff" />
            <Text style={styles.roleText}>For Patients</Text>
          </TouchableOpacity>
        </LinearGradient>

        <LinearGradient colors={["#2186e7","#5dade2"]} style={styles.roleCard}>
          <TouchableOpacity style={styles.roleInner} onPress={() => navigation.navigate("AshaDashboard")}>
            <MaterialCommunityIcons name="account-group-outline" size={40} color="#fff" />
            <Text style={styles.roleText}>For ASHA Workers</Text>
          </TouchableOpacity>
        </LinearGradient>

        <LinearGradient colors={["#ff7b1c","#ff9b42"]} style={styles.roleCard}>
          <TouchableOpacity style={styles.roleInner} onPress={() => navigation.navigate("DoctorDashboard")}>
            <FontAwesome5 name="user-md" size={40} color="#fff" />
            <Text style={styles.roleText}>For Doctors</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Features */}
      <Text style={styles.sectionTitle}>Key Features</Text>
      {featureIcons.map((f,i)=>(
        <View key={i} style={styles.featureItem}>
          {f.icon}
          <Text style={styles.featureText}>{f.title}</Text>
        </View>
      ))}

      {/* Download Buttons */}
      <View style={styles.downloadRow}>
        <LinearGradient colors={["#2E7D32","#1B5E20"]} style={styles.downloadBtn}>
          <Ionicons name="logo-android" size={20} color="#fff" />
          <Text style={styles.downloadText}>Android</Text>
        </LinearGradient>
        <LinearGradient colors={["#333","#000"]} style={styles.downloadBtn}>
          <Ionicons name="logo-apple" size={20} color="#fff" />
          <Text style={styles.downloadText}>iOS</Text>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container:{ alignItems:"center", padding:20, backgroundColor:"#f2f6f9" },
  appName:{ fontSize:28, fontWeight:"bold", color:"#2E7D32", marginTop:15 },
  tagline:{ fontSize:16, textAlign:"center", marginVertical:8, color:"#444" },
  langRow:{ flexDirection:"row", marginVertical:12 },
  langButton:{ paddingHorizontal:12, paddingVertical:6, borderWidth:1, borderColor:"#2E7D32", borderRadius:20, marginHorizontal:4 },
  langActive:{ backgroundColor:"#2E7D32" },
  langText:{ fontSize:14, color:"#2E7D32", fontWeight:"600" },
  heroImage:{ width:180, height:180, marginVertical:20, borderRadius:90, shadowColor:"#000", shadowOpacity:0.3, shadowRadius:10, elevation:5 },
  roleContainer:{ marginVertical:15, width:"100%" },
  roleCard:{ borderRadius:12, marginVertical:8, elevation:3 },
  roleInner:{ flexDirection:"row", alignItems:"center", padding:18 },
  roleText:{ fontSize:18, fontWeight:"bold", marginLeft:12, color:"#fff" },
  sectionTitle:{ fontSize:20, fontWeight:"700", marginVertical:10, color:"#1976D2" },
  featureItem:{ flexDirection:"row", alignItems:"center", marginVertical:6, backgroundColor:"#fff", padding:12, borderRadius:10, width:"100%", elevation:2 },
  featureText:{ marginLeft:12, fontSize:16, color:"#333" },
  downloadRow:{ flexDirection:"row", marginTop:15 },
  downloadBtn:{ flexDirection:"row", padding:10, borderRadius:8, marginHorizontal:6, alignItems:"center", justifyContent:"center" },
  downloadText:{ color:"#fff", marginLeft:6, fontWeight:"600" }
});

export default LandingScreen;
