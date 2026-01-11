//rnfs
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Contact() {
  return (
    <View style={styles.wee}>
      <Text style={styles.woo}>Contact Page</Text>
    </View>
  );
}

//----------------------------------------------------------------------------------------------------
//rnstyle
const styles = StyleSheet.create({
  wee: { flex: 1, justifyContent: "center", alignItems: "center" },
  woo: { color: "#f7d202ff", fontSize: 25, fontWeight: "bold" },
});
