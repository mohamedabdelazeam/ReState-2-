import icons from "@/constants/icons";
import images from "@/constants/images";
import { useAuth } from "@/contexts/AuthContext";
import { Redirect, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Dimensions, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignIn() {
  const router = useRouter();
  const { signIn, signInWithGoogle, isAuthenticated, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Redirect if already authenticated
  if (isAuthenticated && !authLoading) {
    return <Redirect href="/(root)/(tabs)" />;
  }

  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
      router.replace("/(root)/(tabs)");
    } catch (error: any) {
      console.error("Login error:", error);
      Alert.alert("Error", error.message || "Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();
      router.replace("/(root)/(tabs)");
    } catch (error: any) {
      console.error("Google login error:", error);
      Alert.alert("Error", error.message || "Failed to sign in with Google. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const { width, height } = Dimensions.get("window");
  const imageHeight = height * 0.4;

  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center items-center">
          <View className="w-full items-center justify-center">
            <Image
              source={images.onboarding}
              resizeMode="contain"
              style={{
                width: width * 0.85,
                height: imageHeight,
                alignSelf: "center",
              }}
            />
          </View>

          <View className="w-full px-10 mt-4">
            <Text className="text-base text-center uppercase font-rubik text-black-200">
              Welcome to Restate
            </Text>

            <Text className="text-3xl font-rubik-bold text-black-300 text-center mt-2">
              Let's Get You Closer to {"\n"}
              <Text className="text-blue-500">Your Ideal Home</Text>
            </Text>

            {/* Email Input */}
            <View className="mt-8">
              <Text className="text-black-300 font-rubik-medium mb-2">Email</Text>
              <TextInput
                className="bg-gray-100 rounded-full px-4 py-3 font-rubik text-black-300"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                placeholderTextColor="#999"
              />
            </View>

            {/* Password Input */}
            <View className="mt-4">
              <Text className="text-black-300 font-rubik-medium mb-2">Password</Text>
              <TextInput
                className="bg-gray-100 rounded-full px-4 py-3 font-rubik text-black-300"
                placeholder="Enter your password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                placeholderTextColor="#999"
              />
            </View>

            {/* Forgot Password */}
            <TouchableOpacity className="mt-2 items-end">
              <Text className="text-blue-500 font-rubik-medium text-sm">
                Forgot Password?
              </Text>
            </TouchableOpacity>

            {/* Sign In Button */}
            <TouchableOpacity
              className="bg-blue-500 rounded-full w-full py-4 mt-6"
              activeOpacity={0.8}
              onPress={handleEmailLogin}
              disabled={loading}
            >
              <Text className="text-white font-rubik-bold text-lg text-center">
                {loading ? "Signing in..." : "Sign In"}
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center mt-6 mb-4">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500 font-rubik">OR</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Google Sign In Button */}
            <TouchableOpacity
              className="bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-2"
              activeOpacity={0.8}
              onPress={handleGoogleLogin}
              disabled={loading}
            >
              <View className="flex flex-row items-center justify-center">
                <Image
                  source={icons.google}
                  className="w-5 h-5 mr-2"
                  resizeMode="contain"
                />
                <Text className="text-black-300 font-rubik-medium ml-2 text-lg">
                  {loading ? "Signing in..." : "Continue with Google"}
                </Text>
              </View>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View className="flex-row items-center justify-center mt-6">
              <Text className="text-gray-500 font-rubik">Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/sign-up")}>
                <Text className="text-blue-500 font-rubik-bold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
