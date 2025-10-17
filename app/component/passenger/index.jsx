import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import BusPassForm from "./BusPassForm";

export default function Home() {
  const router = useRouter();
  return (
    <BusPassForm/>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
  btn: { backgroundColor: "#6A5ACD", padding: 15, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold" },
});
