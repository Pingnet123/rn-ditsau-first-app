import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        title: " หน้าหลัก",
        headerStyle: { backgroundColor: "#010dfafe" },
        headerTitleStyle: { color: "white" },
        headerTitleAlign: "center",
        headerBackButtonDisplayMode: "minimal", // คือ ซ่อนตัวหนังสือกลับของ ios
      }}
    >
      <Stack.Screen
        name="index"
        //options={{
        //  title: " หน้าหลัก",
        //  headerStyle: { backgroundColor: "#010dfafe" },
        //  headerTitleStyle: { color: "white" },
        //  headerTitleAlign: "center",
        //}}
      />
      <Stack.Screen
        name="about"
        //options={{ headerStyle: { backgroundColor: "#fc0303fe" } }}
        //options={{
        //  title: " เกี่ยวกับ",
        //headerStyle: { backgroundColor: "#010dfafe" },
        //  headerTitleStyle: { color: "white" },
        //  headerTitleAlign: "center",
        //}}
      />
      <Stack.Screen
        name="contact"
        //options={{
        //  title: " ติดต่อ",
        //  headerStyle: { backgroundColor: "#010dfafe" },
        //  headerTitleStyle: { color: "white" },
        //  headerTitleAlign: "center",
        //}}
      />
    </Stack>
  );
}
