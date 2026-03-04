import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hybrid Search Shell</Text>
        <Text style={styles.subtitle}>Google in a Native Container</Text>
      </View>

      <WebView source={{ uri: "https://www.google.com" }} style={styles.webview} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.08)",
    backgroundColor: "#fff",
  },
  title: { fontSize: 16, fontWeight: "700" },
  subtitle: { marginTop: 2, fontSize: 12, color: "#666" },
  webview: { flex: 1 },
});