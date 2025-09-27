// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
// import { Ionicons } from "@expo/vector-icons";

// export default function Login({ route, navigation }) {
//   const { role } = route.params; // "patient", "asha", "doctor"
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = () => {
//     if (!username || !password) {
//       return Alert.alert("Error", "Please enter both username and password");
//     }

//     Alert.alert("Success", "Login successful!");

//     // Redirect based on role
//     if (role === "patient") navigation.replace("PatientDashboard");
//     else if (role === "asha") navigation.replace("AshaDashboard");
//     else if (role === "doctor") navigation.replace("DoctorDashboard");
//   };

//   // Role-specific colors
//   const roleColors = {
//     patient: "#1976D2",
//     asha: "#388E3C",
//     doctor: "#F4511E",
//   };

//   const roleIcons = {
//     patient: "person-circle-outline",
//     asha: "heart-outline",
//     doctor: "medkit-outline",
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : null}
//       style={styles.container}
//     >
//       <View style={[styles.card, { borderColor: roleColors[role] }]}>
//         <Ionicons name={roleIcons[role]} size={60} color={roleColors[role]} style={{ marginBottom: 15 }} />
//         <Text style={[styles.title, { color: roleColors[role] }]}>
//           Login as {role.toUpperCase()}
//         </Text>

//         <TextInput
//           style={styles.input}
//           placeholder="Username"
//           value={username}
//           onChangeText={setUsername}
//         />

//         <TextInput
//           style={styles.input}
//           placeholder="Password"
//           secureTextEntry={true}
//           value={password}
//           onChangeText={setPassword}
//         />

//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: roleColors[role] }]}
//           onPress={handleLogin}
//         >
//           <Text style={styles.buttonText}>Login</Text>
//         </TouchableOpacity>

//         {/* Link to Register Page */}
//         <TouchableOpacity
//           onPress={() => navigation.navigate("Register")}
//           style={{ marginTop: 15 }}
//         >
//           <Text style={{ color: "#555", fontSize: 14 }}>
//             Don't have an account?{" "}
//             <Text style={{ color: roleColors[role], fontWeight: "bold" }}>Register</Text>
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex:1,
//     justifyContent:"center",
//     alignItems:"center",
//     backgroundColor:"#f0f4f7",
//     padding:20
//   },
//   card: {
//     width:"100%",
//     backgroundColor:"#fff",
//     borderRadius:16,
//     padding:25,
//     alignItems:"center",
//     elevation:5,
//     borderWidth:2
//   },
//   title: {
//     fontSize:24,
//     fontWeight:"bold",
//     marginBottom:20
//   },
//   input: {
//     width:"100%",
//     borderWidth:1,
//     borderColor:"#ccc",
//     padding:14,
//     borderRadius:10,
//     marginBottom:15,
//     backgroundColor:"#f9f9f9"
//   },
//   button: {
//     width:"100%",
//     padding:16,
//     borderRadius:10,
//     alignItems:"center",
//     marginTop:10
//   },
//   buttonText: {
//     color:"#fff",
//     fontWeight:"bold",
//     fontSize:16
//   }
// });

import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

export default function Login({ route, navigation }) {
  const { role } = route.params; 
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const roleColors = {
    patient: "#1976D2",
    asha: "#388E3C",
    doctor: "#F4511E",
  };

  const roleIcons = {
    patient: "person-circle-outline",
    asha: "heart-outline",
    doctor: "medkit-outline",
  };

 
  const handleSendOtp = async () => {
    if (!phone || phone.length < 10) {
      return Alert.alert("Error", "Enter a valid 10-digit phone number");
    }

    try {
      const response = await axios.post("http://localhost:8000/api/v1/user/login", {
        phone,
      });
      setOtpSent(true);
       setOtp(otp);
      Alert.alert("Success", "OTP sent to your phone");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) {
      return Alert.alert("Error", "Please enter OTP");
    }

    try {
      const response = await axios.post("http://localhost:8000/api/v1/user/login", {
        phone,
        otp,
        role,
      });

      Alert.alert("Success", "Login successful!");
      if (role === "patient") navigation.replace("PatientDashboard");
      else if (role === "asha") navigation.replace("AshaDashboard");
      else if (role === "doctor") navigation.replace("DoctorDashboard");

    } catch (error) {
      console.error(error);
      Alert.alert("Error", error.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : null}
      style={styles.container}
    >
      <View style={[styles.card, { borderColor: roleColors[role] }]}>
        <Ionicons name={roleIcons[role]} size={60} color={roleColors[role]} style={{ marginBottom: 15 }} />
        <Text style={[styles.title, { color: roleColors[role] }]}>
          Login as {role.toUpperCase()}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        {otpSent && (
          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            keyboardType="numeric"
            value={otp}
            onChangeText={setOtp}
          />
        )}

        {!otpSent ? (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: roleColors[role] }]}
            onPress={handleSendOtp}
          >
            <Text style={styles.buttonText}>Send OTP</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: roleColors[role] }]}
            onPress={handleVerifyOtp}
          >
            <Text style={styles.buttonText}>Verify OTP</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() => navigation.navigate("Register")}
          style={{ marginTop: 15 }}
        >
          <Text style={{ color: "#555", fontSize: 14 }}>
            Don't have an account?{" "}
            <Text style={{ color: roleColors[role], fontWeight: "bold" }}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", alignItems:"center", backgroundColor:"#f0f4f7", padding:20 },
  card: { width:"100%", backgroundColor:"#fff", borderRadius:16, padding:25, alignItems:"center", elevation:5, borderWidth:2 },
  title: { fontSize:24, fontWeight:"bold", marginBottom:20 },
  input: { width:"100%", borderWidth:1, borderColor:"#ccc", padding:14, borderRadius:10, marginBottom:15, backgroundColor:"#f9f9f9" },
  button: { width:"100%", padding:16, borderRadius:10, alignItems:"center", marginTop:10 },
  buttonText: { color:"#fff", fontWeight:"bold", fontSize:16 }
});
