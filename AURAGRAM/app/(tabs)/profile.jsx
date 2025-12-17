import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("posts");

  const posts = [
    { id: 1, image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68" },
    { id: 2, image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d" },
    { id: 3, image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"},
    { id: 4, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9" },
    { id: 5, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085" },
    { id: 6, image: "https://images.unsplash.com/photo-1534081333815-ae5019106622" },
    { id: 7, image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0" },
    { id: 8, image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f" },
    { id: 9, image: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c" },
  ];

  const tagged = [
    { id: 1, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9" },
    { id: 2, image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f" },
    { id: 3, image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d" },
  ];

  const reels = [
    { id: 1, video: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { id: 2, video: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c" },
    { id: 3, video: "https://images.unsplash.com/photo-1534081333815-ae5019106622" },
  ];

  return (
    <ScrollView style={styles.container}>
      
      {/* 🔥 PROFILE SECTION */}
      <View style={styles.topSection}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=326&auto=format&fit=crop",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Yashfeen Sultan</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>200</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>

          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>

        <Text style={styles.bio}>
          Mobile App Developer | UI/UX Designer | Learner 📱✨
        </Text>

        <TouchableOpacity style={styles.followButton}>
          <Text style={styles.followButtonText}>Follow</Text>
        </TouchableOpacity>
      </View>

      {/* 🔥 TABS */}
      <View style={styles.tabRow}>
        <TouchableOpacity onPress={() => setActiveTab("posts")} style={styles.tab}>
          <Ionicons name="grid-outline" size={22} color={activeTab === "posts" ? "#15b39d" : "#4f6f6a"} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("tags")} style={styles.tab}>
          <Ionicons name="pricetag-outline" size={22} color={activeTab === "tags" ? "#15b39d" : "#4f6f6a"} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("reels")} style={styles.tab}>
          <Ionicons name="play-circle-outline" size={22} color={activeTab === "reels" ? "#15b39d" : "#4f6f6a"} />
        </TouchableOpacity>
      </View>

      {/* 🔥 POSTS GRID */}
      {activeTab === "posts" && (
        <View style={styles.gridContainer}>
          {posts.map((post) => (
            <View key={post.id} style={styles.gridItem}>
              <Image source={{ uri: post.image }} style={styles.gridImage} />
            </View>
          ))}
        </View>
      )}

      {/* 🔥 TAGGED SECTION */}
      {activeTab === "tags" && (
        <View style={styles.gridContainer}>
          {tagged.map((t) => (
            <View key={t.id} style={styles.gridItem}>
              <Image source={{ uri: t.image }} style={styles.gridImage} />
            </View>
          ))}
        </View>
      )}

      {/* 🔥 REELS SECTION */}
      {activeTab === "reels" && (
        <View style={styles.reelsContainer}>
          {reels.map((r) => (
            <View key={r.id} style={styles.reelBox}>
              <Image source={{ uri: r.video }} style={styles.reelThumb} />
              <Ionicons name="play" size={28} color="#fff" style={styles.playIcon} />
            </View>
          ))}
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#e6f7f7" 
  },

  topSection: {
    padding: 20,
    alignItems: "center",
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: "#15b39d",
    marginTop: 20,
  },

  name: {
    fontSize: 24,
    color: "#0f5751",
    fontWeight: "bold",
    marginTop: 12,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "70%",
    marginTop: 20,
  },

  statBlock: { alignItems: "center" },

  statNumber: {
    fontSize: 22,
    color: "#15b39d",
    fontWeight: "bold",
  },

  statLabel: {
    fontSize: 14,
    color: "#4f6f6a",
    marginTop: 2,
  },

  bio: {
    textAlign: "center",
    color: "#4f6f6a",
    fontSize: 15,
    marginTop: 12,
    paddingHorizontal: 30,
  },

  followButton: {
    marginTop: 22,
    paddingVertical: 10,
    paddingHorizontal: 50,
    backgroundColor: "#15b39d",
    borderRadius: 25,
  },

  followButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  /* ✨ TABS */
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#c5e6e3",
  },

  tab: { paddingVertical: 6 },

  /* ✨ POSTS GRID */
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 10,
    justifyContent: "space-between",
    marginTop: 20,
  },

  gridItem: {
    width: "32%",
    marginBottom: 12,
  },

  gridImage: {
    width: "100%",
    height: 115,
    borderRadius: 12,
    backgroundColor: "#d9d9d9",
  },

  /* ✨ REELS */
  reelsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
    marginTop: 20,
  },

  reelBox: {
    width: "48%",
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 15,
    backgroundColor: "#ccc",
    position: "relative",
  },

  reelThumb: {
    width: "100%",
    height: "100%",
  },

  playIcon: {
    position: "absolute",
    top: "42%",
    left: "42%",
  },
});
