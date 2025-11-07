import { settings } from "@/constants/data";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await signOut();
            router.replace("/sign-in");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="bg-white flex-1">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-4 pb-6">
          <Text className="text-black-300 text-2xl font-rubik-bold">Profile</Text>
          <TouchableOpacity>
            <Image source={icons.bell} className="w-6 h-6" />
            <View className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full" />
          </TouchableOpacity>
        </View>

        {/* User Info */}
        <View className="items-center mb-8">
          <View className="relative">
            <Image
              source={images.avatar}
              className="w-24 h-24 rounded-full"
              resizeMode="cover"
            />
            <TouchableOpacity className="absolute bottom-0 right-0 bg-blue-500 p-2 rounded-full">
              <Image source={icons.edit} className="w-4 h-4" />
            </TouchableOpacity>
          </View>
          <Text className="text-black-300 text-xl font-rubik-bold mt-4">
            {user?.name || "Adrian Hajdin"}
          </Text>
        </View>

        {/* Settings Menu */}
        <View className="px-5 mb-6">
          {settings.map((setting, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center justify-between py-4 border-b border-gray-100"
            >
              <View className="flex-row items-center flex-1">
                <Image source={setting.icon} className="w-6 h-6 mr-4" />
                <Text className="text-black-300 text-base font-rubik-medium">
                  {setting.title}
                </Text>
              </View>
              <Image source={icons.rightArrow} className="w-5 h-5" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View className="px-5 mb-8">
          <TouchableOpacity
            className="flex-row items-center justify-between py-4"
            onPress={handleLogout}
          >
            <View className="flex-row items-center flex-1">
              <Image source={icons.logout} className="w-6 h-6 mr-4" />
              <Text className="text-red-500 text-base font-rubik-medium">Logout</Text>
            </View>
            <Image source={icons.rightArrow} className="w-5 h-5" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
