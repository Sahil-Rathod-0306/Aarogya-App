import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from '@react-native-picker/picker';
import axios from "axios";


export default function Register({ navigation }) {
  const [patient, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [role, setRole] = useState("patient"); // default role

  // Define roleColors here
  const roleColors = {
    patient: "#1976D2",
    asha: "#388E3C",
    doctor: "#F4511E",
  };

  const handleRegister = async () => {
    if (!patient || !email || !phone || !village || !district || !role) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (phone.length < 10) {
      Alert.alert("Error", "Enter a valid 10-digit phone number");
      return;
    }
    
    
    try {
      const response = await axios.post("http://localhost:8000/api/v1/user/register", {
        patient,
        email,
        phone,
        village,
        district,
        role,
      });
  
      Alert.alert("Success", "Registration successful. Please login with OTP.");
  
      // Navigate to Login and pass role
      navigation.navigate("Login", { role });
      } catch (error) {

       console.error("Registration Error:", error);
    Alert.alert("Error", error.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : null}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>

        {/* Name */}
        <View style={styles.inputWrapper}>
          <Ionicons name="person-outline" size={20} color="#1976D2" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={patient}
            onChangeText={setName}
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={20} color="#1976D2" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Phone */}
        <View style={styles.inputWrapper}>
          <Ionicons name="call-outline" size={20} color="#1976D2" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* Village */}
        <View style={styles.inputWrapper}>
          <Ionicons name="home-outline" size={20} color="#1976D2" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Village"
            value={village}
            onChangeText={setVillage}
          />
        </View>

        {/* District */}
        <View style={styles.inputWrapper}>
          <Ionicons name="location-outline" size={20} color="#1976D2" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="District"
            value={district}
            onChangeText={setDistrict}
          />
        </View>

        {/* Role Picker */}
        <View style={[styles.inputWrapper, { paddingHorizontal: 0 }]}>
          <Ionicons name="person-circle-outline" size={20} color="#1976D2" style={{ marginLeft: 10, marginRight: 8 }} />
          <Picker
            selectedValue={role}
            style={{ flex: 1 }}
            onValueChange={(itemValue) => setRole(itemValue)}
          >
            <Picker.Item label="Patient" value="patient" />
            <Picker.Item label="ASHA" value="asha" />
            <Picker.Item label="Doctor" value="doctor" />
          </Picker>
        </View>

        <TouchableOpacity style={[styles.btn, { backgroundColor: roleColors[role] }]} onPress={handleRegister}>
          <Text style={styles.btnText}>Register</Text>
        </TouchableOpacity>

        {/* Login Link */}
        <TouchableOpacity onPress={() => navigation.navigate("Login", { role })} style={{ marginTop:15 }}>
          <Text style={styles.loginText}>
            Already have an account? <Text style={{ color: roleColors[role], fontWeight:"bold" }}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#E3F2FD",
    padding:20
  },
  card: {
    width:"100%",
    backgroundColor:"#fff",
    borderRadius:16,
    padding:25,
    alignItems:"center",
    elevation:5,
    shadowColor:"#000",
    shadowOpacity:0.1,
    shadowRadius:10,
    shadowOffset:{ width:0, height:5 }
  },
  title: {
    fontSize:26,
    fontWeight:"bold",
    color:"#1976D2",
    marginBottom:20
  },
  inputWrapper: {
    flexDirection:"row",
    alignItems:"center",
    width:"100%",
    borderWidth:1,
    borderColor:"#ccc",
    borderRadius:12,
    marginBottom:15,
    paddingHorizontal:10,
    backgroundColor:"#f9f9f9"
  },
  icon: { marginRight:8 },
  input: { flex:1, paddingVertical:12, fontSize:16 },
  btn: { width:"100%", padding:16, borderRadius:12, alignItems:"center", marginTop:10, elevation:3 },
  btnText: { color:"#fff", fontWeight:"bold", fontSize:16 },
  loginText: { fontSize:14, color:"#555" }
});