import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function Home() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Banner */}
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        }}
        style={styles.banner}
      />

      <Text style={styles.heading}>Welcome Home 🐚</Text>
      <Text style={styles.subText}>Your ocean-inspired vibe screen 🌊</Text>

      {/* Section 1 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Latest Updates</Text>
        <Text style={styles.sectionText}>
          Here you can show recent news, notifications, or new posts.
        </Text>
      </View>

      {/* Section 2 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Posts</Text>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
          }}
          style={styles.smallCard}
        />
        <Text style={styles.sectionText}>Aesthetic work inspiration ✨</Text>
      </View>

      {/* Touchable Section */}
      <TouchableOpacity
        style={styles.section}
        onPress={() => alert("More content will be added soon! 🌟")}
      >
        <Text style={styles.sectionTitle}>More Content Coming...</Text>
      </TouchableOpacity>

      <View style={{ height: 60 }} /> {/* bottom padding */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e6f7f7",
    padding: 20,
  },

  banner: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginTop: 20,
  },

  heading: {
    fontSize: 26,
    color: "#0f5751",
    marginTop: 25,
    fontWeight: "bold",
    textAlign: "center",
  },

  subText: {
    color: "#4f6f6a",
    marginTop: 6,
    fontSize: 16,
    textAlign: "center",
  },

  section: {
    marginTop: 30,
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f5751",
    marginBottom: 8,
  },

  sectionText: {
    fontSize: 15,
    color: "#4f6f6a",
  },

  smallCard: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    marginTop: 10,
  },
});
