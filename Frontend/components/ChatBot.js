import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Modal } from "react-native";

export default function ChatbotWidget() {
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState([
    { id: "1", text: "Hello! I am your AI assistant. How can I help?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const API_KEY = "AIzaSyAnz-xmBDhdkkB1Q2KdhUN7D2FsYnr3E5I";
  const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}';

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMsg = { id: Date.now().toString(), text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    const userInput = input;
    setInput("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: userInput }] }]
        })
      });
      const data = await res.json();
      const botReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response.";
      const botMsg = { id: Date.now().toString(), text: botReply, sender: "bot" };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setMessages(prev => [...prev, { id: Date.now().toString(), text: "⚠ Error contacting AI.", sender: "bot" }]);
    }
  };

  return (
    <>
      {/* Floating button */}
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          backgroundColor: "#4f46e5",
          width: 60,
          height: 60,
          borderRadius: 30,
          justifyContent: "center",
          alignItems: "center",
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 4,
        }}
      >
        <Text style={{ fontSize: 24, color: "white" }}>💬</Text>
      </TouchableOpacity>

      {/* Chat Modal */}
      <Modal visible={visible} animationType="slide" transparent={true}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "flex-end" }}>
          <View style={{ backgroundColor: "white", borderTopLeftRadius: 16, borderTopRightRadius: 16, height: "70%" }}>
            
            {/* Header */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 12, backgroundColor: "#4f46e5" }}>
              <Text style={{ color: "white", fontWeight: "bold" }}>AI Assistant</Text>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <Text style={{ color: "white", fontSize: 16 }}>✖</Text>
              </TouchableOpacity>
            </View>

            {/* Messages */}
            <FlatList
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View
                  style={{
                    alignSelf: item.sender === "user" ? "flex-end" : "flex-start",
                    backgroundColor: item.sender === "user" ? "#4f46e5" : "#e5e7eb",
                    padding: 10,
                    margin: 8,
                    borderRadius: 12,
                    maxWidth: "75%"
                  }}
                >
                  <Text style={{ color: item.sender === "user" ? "white" : "black" }}>
                    {item.text}
                  </Text>
                </View>
              )}
            />

            {/* Input */}
            <View style={{ flexDirection: "row", padding: 8, borderTopWidth: 1, borderColor: "#ddd" }}>
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Type a message..."
                style={{ flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 20, paddingHorizontal: 12 }}
              />
              <TouchableOpacity onPress={sendMessage} style={{ marginLeft: 8, backgroundColor: "#4f46e5", padding: 12, borderRadius: 20 }}>
                <Text style={{ color: "white" }}>➤</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}