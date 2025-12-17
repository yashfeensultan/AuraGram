import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Platform, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function TabLayout() {
  return (
    <SafeAreaView style={styles.safe}>
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,

          // THEME COLORS
          tabBarActiveTintColor: "#15b39d",
          tabBarInactiveTintColor: "#4f6f6a",

          tabBarStyle: {
            backgroundColor: "#e6f7f7",
            borderTopColor: "#c5e6e3",
            height: 62,
            paddingBottom: 8,
            paddingTop: 6,
          },

          // ICONS BASED ON ROUTE NAME
          tabBarIcon: ({ color, size }) => {
            if (route.name === "home") {
              return <Ionicons name="home-outline" size={size} color={color} />;
            } 
            if (route.name === "Services/index") {
              return <Ionicons name="build-outline" size={size} color={color} />;
            } 
            if (route.name === "profile") {
              return <Ionicons name="person-circle-outline" size={size} color={color} />;
            }
          },
        })}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="Services" />
        <Tabs.Screen name="Profile" />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#e6f7f7",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
