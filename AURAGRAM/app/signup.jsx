import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function Signup() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#e6f7f7", "#d1f0e9"]}   // same gradient as Login
      style={styles.container}
    >
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join us by creating your profile</Text>

      <View style={styles.card}>
        
        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#7d8b8b"
          style={styles.input}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#7d8b8b"
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#7d8b8b"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.btn}
          onPress={() => router.replace("(tabs)/home")}
        >
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.push("login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
  },

  title: {
    fontSize: 32,
    color: "#0f5751",
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#4f6f6a",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#ffffffcc",
    padding: 25,
    borderRadius: 16,
    shadowColor: "#000",
    elevation: 5,
  },

  input: {
    backgroundColor: "#f2fafa",
    padding: 14,
    borderRadius: 10,
    color: "#0f5751",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#c5e6e3",
  },

  btn: {
    backgroundColor: "#15b39d",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 5,
  },

  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  link: {
    color: "#128a7f",
    textAlign: "center",
    marginTop: 20,
    fontSize: 15,
    fontWeight: "500",
  },
});
