import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#e6f7f7", "#d1f0e9"]}   // soft aqua + grayish white background
      style={styles.container}
    >

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <View style={styles.card}>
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
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.push("signup")}>
        <Text style={styles.link}>Create a new account</Text>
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
    fontSize: 34,
    color: "#0f5751", // deep aqua green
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
    backgroundColor: "#ffffffcc", // soft white card
    padding: 25,
    borderRadius: 16,
    shadowColor: "#000",
    elevation: 5,
  },

  input: {
    backgroundColor: "#f2fafa", // very light aqua-white
    padding: 14,
    borderRadius: 10,
    color: "#0f5751",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#c5e6e3", // soft aqua border
  },

  btn: {
    backgroundColor: "#15b39d", // aqua green button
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
    color: "#128a7f", // darker aqua green link
    textAlign: "center",
    marginTop: 20,
    fontSize: 15,
    fontWeight: "500",
  },
});

