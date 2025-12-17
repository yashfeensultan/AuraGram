import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Services() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <Text style={styles.heading}> My Services </Text>

      {/* Web Design */}
      <TouchableOpacity style={styles.box} onPress={() => router.push("/services/uidesigner")}>
        <View style={styles.iconWrapper}>
          <Ionicons name="globe-outline" size={36} color="#00e6b8" />
        </View>
        <View>
          <Text style={styles.boxTitle}>Web Design</Text>
          <Text style={styles.boxDesc}>UI/UX, Frontend Development</Text>
        </View>
      </TouchableOpacity>

      {/* Video Editing */}
      <TouchableOpacity style={styles.box} onPress={() => router.push("/services/mobileappdeveloper")}>
        <View style={styles.iconWrapper}>
          <Ionicons name="videocam-outline" size={36} color="#00e6b8" />
        </View>
        <View>
          <Text style={styles.boxTitle}>Video Editing</Text>
          <Text style={styles.boxDesc}>Reels, Shorts, Ads</Text>
        </View>
      </TouchableOpacity>

      {/* Graphic Design */}
      <TouchableOpacity style={styles.box} onPress={() => router.push("/services/graphicdesigner")}>
        <View style={styles.iconWrapper}>
          <Ionicons name="brush-outline" size={36} color="#00e6b8" />
        </View>
        <View>
          <Text style={styles.boxTitle}>Graphic Designing</Text>
          <Text style={styles.boxDesc}>Logos, Posters, Branding</Text>
        </View>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor:"#e6f7f7", padding: 20 },

  heading: { 
    color: "#00e6b8",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#00e6b8",
    paddingBottom: 5
  },

  box: {
    flexDirection: "row",
    backgroundColor: "#15b39d",
    padding: 20,
    borderRadius: 12,
    marginBottom: 18,
    alignItems: "center",
    shadowColor: "#fff9fcf3",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#8c9895ff"
  },

  iconWrapper: {
    backgroundColor: "#e6f7f7",
    borderRadius: 50,
    padding: 10,
    marginRight: 15,
    borderWidth: 1,
    borderColor: "#8c9d9aff",
  },

  boxTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  boxDesc: { color: "#f4f0f0ff", fontSize: 14, marginTop: 3 },
});
