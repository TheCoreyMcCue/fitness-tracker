import { useAuth } from "@/stores/auth";
import { useRouter } from "expo-router";
import { Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignIn() {
  const signIn = useAuth((s) => s.signIn);
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-2 items-center justify-center">
      <Text className="text-2xl font-bold mb-6">Welcome</Text>
      <Text className="mb-8 text-center">
        Sign in to start syncing your data.
      </Text>

      <Pressable
        className="bg-black px-5 py-3 rounded-xl"
        onPress={() => {
          signIn("demo-user");
          router.replace("/(tabs)");
        }}
      >
        <Text className="text-white font-semibold">Continue</Text>
      </Pressable>
    </SafeAreaView>
  );
}
