import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function WebDetails() {
  return (
    <View style={styles.container}>
      <Ionicons name="globe-outline" size={70} color="#00e6b8" style={styles.icon} />
      <Text style={styles.title}>Web Design</Text>
      <Text style={styles.text}>
        I create modern, responsive websites using React, Tailwind CSS, and clean UI/UX principles.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#e6f7f7", 
    padding: 20, 
    alignItems: "center",
    justifyContent: "center"
  },

  icon: { 
    marginBottom: 20 
  },

  title: { 
    fontSize: 28, 
    color: "#00e6b8", 
    marginBottom: 10, 
    fontWeight: "bold"
  },

  text: { 
    color: "#b3b3b3", 
    fontSize: 16, 
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 20
  },
});
