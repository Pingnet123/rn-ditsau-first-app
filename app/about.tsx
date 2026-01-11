//rnfs
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function About() {
  return (
    <View style={styles.wee}>
      <Text style={styles.woo}>About Page</Text>
    </View>
  );
}

//----------------------------------------------------------------------------------------------------
//rnstyle
const styles = StyleSheet.create({
  wee: { flex: 1, justifyContent: "center", alignItems: "center" },
  woo: { color: "#3702f7ff", fontSize: 25, fontWeight: "bold" },
});
