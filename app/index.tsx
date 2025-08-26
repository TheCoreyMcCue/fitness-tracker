import { useAuth } from "@/stores/auth";
import { Redirect } from "expo-router";

export default function Index() {
  const userId = useAuth((s) => s.userId);
  if (userId) return <Redirect href="/(tabs)" />;
  return <Redirect href="/(auth)/sign-in" />;
}
