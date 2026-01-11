import { Link } from "expo-router"; //ลิงก์เชื่อมโยงไปหน้าอื่น
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.wow}>
      <Text style={styles.wee}>Welcome to the app!</Text>
      <Text style={styles.woo}>Hello World!</Text>
      <Text style={styles.wee}>Bangkok is the capital of Thailand.</Text>
      <Link href="/about" style={styles.ab}>
        ไปหน้า About
      </Link>
      <Link href="/contact" style={styles.co}>
        ไปหน้า Contact
      </Link>
    </View>
  );
}

//----------------------------------------------------------------------------------------------------
//rnstyle
const styles = StyleSheet.create({
  co: {
    backgroundColor: "#06f546ff",
    paddingHorizontal: 10, //ซ้ายขวา
    paddingVertical: 10, //บนล่าง
    borderRadius: 10, //ความโค้งมุม,
  },
  ab: {
    borderColor: "black",
    borderWidth: 2, //เส้นขอบ
    paddingHorizontal: 10, //ซ้ายขวา
    paddingVertical: 10, //บนล่าง
    borderRadius: 10, //ความโค้งมุม,
  },
  wow: {
    flex: 1,
    justifyContent: "flex-start", // center,flex-end,space-around,space-between,space-evenly บนล่าง
    alignItems: "flex-end", // center,flex-start,flex-end,stretch ซ้ายขวา
    gap: 10, //ระยะห่างระหว่าง item
  },
  woo: { color: "#2a06f3ff", fontSize: 15, fontWeight: "bold" },
  wee: { color: "#f50202ff", fontSize: 20, fontWeight: "bold" },
});
