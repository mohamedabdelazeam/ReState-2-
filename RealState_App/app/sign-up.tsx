
import icons from "@/constants/icons";
import images from "@/constants/images";
import { useAuth } from "@/contexts/AuthContext";
import { Redirect, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Dimensions, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  const router = useRouter();
  const { signUp, signInWithGoogle, isAuthenticated, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Redirect if already authenticated
  if (isAuthenticated && !authLoading) {
    return <Redirect href="/(root)/(tabs)" />;
  }

  const handleSignUp = async () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }

    try {
      setLoading(true);
      await signUp(formData.email, formData.password, formData.name);
      router.replace("/(root)/(tabs)");
    } catch (error: any) {
      console.error("Sign up error:", error);
      Alert.alert("Error", error.message || "Failed to sign up. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();
      router.replace("/(root)/(tabs)");
    } catch (error: any) {
      console.error("Google sign up error:", error);
      Alert.alert("Error", error.message || "Failed to sign up with Google. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const { width, height } = Dimensions.get("window");
  const imageHeight = height * 0.4;

  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center items-center px-10">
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

          <View className="w-full mt-4">
            <Text className="text-base text-center uppercase font-rubik text-black-200">
              Create Account
            </Text>

            <Text className="text-3xl font-rubik-bold text-black-300 text-center mt-2">
              Sign Up to Get Started {"\n"}
              <Text className="text-blue-500">With Real Estate</Text>
            </Text>

            {/* Name Input */}
            <View className="mt-8">
              <Text className="text-black-300 font-rubik-medium mb-2">Full Name</Text>
              <TextInput
                className="bg-gray-100 rounded-full px-4 py-3 font-rubik text-black-300"
                placeholder="Enter your full name"
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholderTextColor="#999"
                editable={!loading}
              />
            </View>

            {/* Email Input */}
            <View className="mt-4">
              <Text className="text-black-300 font-rubik-medium mb-2">Email</Text>
              <TextInput
                className="bg-gray-100 rounded-full px-4 py-3 font-rubik text-black-300"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                placeholderTextColor="#999"
                editable={!loading}
              />
            </View>

            {/* Password Input */}
            <View className="mt-4">
              <Text className="text-black-300 font-rubik-medium mb-2">Password</Text>
              <TextInput
                className="bg-gray-100 rounded-full px-4 py-3 font-rubik text-black-300"
                placeholder="Enter your password"
                secureTextEntry
                value={formData.password}
                onChangeText={(text) => setFormData({ ...formData, password: text })}
                placeholderTextColor="#999"
                editable={!loading}
              />
            </View>

            {/* Confirm Password Input */}
            <View className="mt-4">
              <Text className="text-black-300 font-rubik-medium mb-2">Confirm Password</Text>
              <TextInput
                className="bg-gray-100 rounded-full px-4 py-3 font-rubik text-black-300"
                placeholder="Confirm your password"
                secureTextEntry
                value={formData.confirmPassword}
                onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
                placeholderTextColor="#999"
                editable={!loading}
              />
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              className="bg-blue-500 rounded-full w-full py-4 mt-6"
              style={{ opacity: loading ? 0.6 : 1 }}
              activeOpacity={0.8}
              onPress={handleSignUp}
              disabled={loading}
            >
              <Text className="text-white font-rubik-bold text-lg text-center">
                {loading ? "Creating Account..." : "Sign Up"}
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center mt-6 mb-4">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500 font-rubik">OR</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Google Sign Up Button */}
            <TouchableOpacity
              className="bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-2"
              style={{ opacity: loading ? 0.6 : 1 }}
              activeOpacity={0.8}
              onPress={handleGoogleSignUp}
              disabled={loading}
            >
              <View className="flex-row items-center justify-center">
                <Image
                  source={icons.google}
                  className="w-5 h-5"
                  resizeMode="contain"
                />
                <Text className="text-black-300 font-rubik-medium ml-2 text-lg">
                  {loading ? "Signing Up..." : "Continue with Google"}
                </Text>
              </View>
            </TouchableOpacity>

            {/* Sign In Link */}
            <View className="flex-row items-center justify-center mt-6 mb-4">
              <Text className="text-gray-500 font-rubik">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/sign-in")} disabled={loading}>
                <Text className="text-blue-500 font-rubik-bold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
