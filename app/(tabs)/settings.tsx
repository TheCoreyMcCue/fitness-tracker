import { useAuth } from "@/stores/auth";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Settings() {
  const signOut = useAuth((s) => s.signOut);
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold mb-6">⚙️ Settings</Text>
      <Pressable
        className="bg-gray-900 px-4 py-3 rounded-xl"
        onPress={() => {
          signOut();
          router.replace("/(auth)/sign-in");
        }}
      >
        <Text className="text-white font-semibold">Sign out</Text>
      </Pressable>
    </View>
  );
}
