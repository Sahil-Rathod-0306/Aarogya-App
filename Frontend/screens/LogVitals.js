import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Animated } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function LogVitals() {
  const [bp, setBp] = useState("");
  const [sugar, setSugar] = useState("");
  const [weight, setWeight] = useState("");
  const [pulse, setPulse] = useState("");
  const [temp, setTemp] = useState("");

  const handleSave = () => {
    if (!bp || !sugar || !weight || !pulse || !temp) {
      Alert.alert("Incomplete", "Please fill all fields before saving.");
      return;
    }
    Alert.alert("Saved ✅", "Your vitals have been recorded successfully.");
  };

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

  const createScaleAnimation = () => {
    const scale = new Animated.Value(1);
    const onPressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
    const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
    return { scale, onPressIn, onPressOut };
  };

  const micAnim = createScaleAnimation();
  const scanAnim = createScaleAnimation();

  return (
    <ScrollView style={styles.bg} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Log Today’s Vitals</Text>
      <Text style={styles.subtitle}>Fill manually or use quick tools</Text>

      {/* Input fields */}
      <View style={styles.form}>
        <View style={styles.inputRow}>
          <MaterialCommunityIcons name="heart-pulse" size={24} color="#e53935" />
          <TextInput
            style={styles.input}
            placeholder="Blood Pressure (e.g. 120/80)"
            keyboardType="numeric"
            value={bp}
            onChangeText={setBp}
          />
        </View>

        <View style={styles.inputRow}>
          <MaterialCommunityIcons name="syringe" size={22} color="#1976D2" />
          <TextInput
            style={styles.input}
            placeholder="Blood Sugar (mg/dL)"
            keyboardType="numeric"
            value={sugar}
            onChangeText={setSugar}
          />
        </View>

        <View style={styles.inputRow}>
          <Ionicons name="fitness" size={22} color="#388E3C" />
          <TextInput
            style={styles.input}
            placeholder="Weight (kg)"
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
          />
        </View>

        <View style={styles.inputRow}>
          <Ionicons name="pulse" size={22} color="#ff7b1c" />
          <TextInput
            style={styles.input}
            placeholder="Pulse (bpm)"
            keyboardType="numeric"
            value={pulse}
            onChangeText={setPulse}
          />
        </View>

        <View style={styles.inputRow}>
          <MaterialCommunityIcons name="thermometer" size={22} color="#9C27B0" />
          <TextInput
            style={styles.input}
            placeholder="Temperature (°C)"
            keyboardType="numeric"
            value={temp}
            onChangeText={setTemp}
          />
        </View>
      </View>

      {/* Quick Tools */}
      <Text style={styles.sectionTitle}>Quick Tools</Text>
      <View style={styles.toolsRow}>
        <AnimatedTouchable
          style={[styles.toolBtn, { transform: [{ scale: micAnim.scale }] }]}
          onPressIn={micAnim.onPressIn}
          onPressOut={micAnim.onPressOut}
        >
          <Ionicons name="mic" size={26} color="#fff" />
          <Text style={styles.toolText}>Voice Input</Text>
        </AnimatedTouchable>

        <AnimatedTouchable
          style={[styles.toolBtn, { backgroundColor: "#1976D2", transform: [{ scale: scanAnim.scale }] }]}
          onPressIn={scanAnim.onPressIn}
          onPressOut={scanAnim.onPressOut}
        >
          <Ionicons name="camera" size={26} color="#fff" />
          <Text style={styles.toolText}>Scan Report</Text>
        </AnimatedTouchable>
      </View>

      {/* Save Button */}
      <TouchableOpacity onPress={handleSave}>
        <LinearGradient colors={["#2E7D32", "#81C784"]} style={styles.saveBtn}>
          <Text style={styles.saveText}>Save Vitals</Text>
        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: "#f0f4f7" },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", color: "#2E7D32", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 15 },
  form: { marginVertical: 10 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    elevation: 3,
  },
  input: { flex: 1, marginLeft: 10, fontSize: 15 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 14, color: "#1976D2" },
  toolsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 25 },
  toolBtn: {
    flex: 0.48,
    flexDirection: "row",
    backgroundColor: "#ff7b1c",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  toolText: { color: "#fff", fontWeight: "600", marginLeft: 10 },
  saveBtn: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    elevation: 3,
  },
  saveText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
