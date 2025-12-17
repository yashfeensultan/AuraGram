import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function VideoDetails() {
  return (
    <View style={styles.container}>
      {/* Icon */}
      <Ionicons name="videocam-outline" size={70} color="#00e6b8" style={styles.icon} />

      {/* Title */}
      <Text style={styles.title}>Video Editing</Text>

      {/* Description */}
      <Text style={styles.text}>
        I edit reels, short videos, ad videos, and cinematic edits.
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
