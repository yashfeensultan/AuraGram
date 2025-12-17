import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <>
      {/* GO TO SIGNUP PAGE */}
      <Button 
        title="Signup" 
        onPress={() => router.push("signup")} 
      />

      {/* GO TO HOME TABS */}
      <Button 
        title="Login" 
        onPress={() => router.replace("(tabs)/home")} 
      />
    </>
  );
}
