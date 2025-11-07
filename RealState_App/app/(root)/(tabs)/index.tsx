import { cards, categories, featuredCards } from "@/constants/data";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { useAuth } from "@/contexts/AuthContext";
import { unitsAPI } from "@/lib/api";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [units, setUnits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch units from backend
  useEffect(() => {
    fetchUnits();
  }, []);

  const fetchUnits = async () => {
    try {
      setLoading(true);
      const response = await unitsAPI.getAll();
      if (response.success && response.units) {
        setUnits(response.units);
      }
    } catch (error) {
      console.error("Error fetching units:", error);
      // Fallback to mock data if API fails
      setUnits([]);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <SafeAreaView className="bg-white flex-1">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
          <View className="flex-row items-center flex-1">
            <Image
              source={images.avatar}
              className="w-12 h-12 rounded-full mr-3"
              resizeMode="cover"
            />
            <View>
              <Text className="text-gray-500 text-sm font-rubik">
                {getGreeting()}
              </Text>
              <Text className="text-black-300 text-xl font-rubik-bold">
                {user?.name || "Adrian Hajdin"}
              </Text>
            </View>
          </View>
          <TouchableOpacity>
            <Image source={icons.bell} className="w-6 h-6" />
            <View className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="px-5 mb-4">
          <TouchableOpacity
            className="bg-gray-100 rounded-full px-4 py-3 flex-row items-center"
            onPress={() => router.push("/(root)/(tabs)/explore")}
          >
            <Image source={icons.search} className="w-5 h-5 mr-3" />
            <Text className="text-gray-500 font-rubik flex-1">Search something</Text>
            <Image source={icons.filter} className="w-5 h-5" />
          </TouchableOpacity>
        </View>

        {/* Featured Section */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between px-5 mb-3">
            <Text className="text-black-300 text-2xl font-rubik-bold">Featured</Text>
            <TouchableOpacity>
              <Text className="text-blue-500 font-rubik-medium">See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-5">
            {featuredCards.map((card, index) => (
              <TouchableOpacity
                key={index}
                className="mr-4 rounded-2xl overflow-hidden"
                style={{ width: 300 }}
                onPress={() => router.push(`/(root)/properties/${index + 1}` as any)}
              >
                <Image
                  source={card.image}
                  className="w-full h-64"
                  resizeMode="cover"
                />
                <View className="absolute top-4 right-4 bg-blue-500 px-2 py-1 rounded-lg flex-row items-center">
                  <Image source={icons.star} className="w-4 h-4 mr-1" />
                  <Text className="text-white text-xs font-rubik-bold">{card.rating}</Text>
                </View>
                <View className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <Text className="text-white text-2xl font-rubik-bold mb-1">{card.title}</Text>
                  <Text className="text-white/80 text-sm font-rubik mb-2">{card.location}</Text>
                  <Text className="text-white text-xl font-rubik-bold">${card.price}</Text>
                </View>
                <TouchableOpacity className="absolute bottom-4 right-4">
                  <Image source={icons.heart} className="w-6 h-6" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Our Recommendation Section */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between px-5 mb-3">
            <Text className="text-black-300 text-2xl font-rubik-bold">Our Recommendation</Text>
            <TouchableOpacity>
              <Text className="text-blue-500 font-rubik-medium">See All</Text>
            </TouchableOpacity>
          </View>

          {/* Category Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 16 }}
          >
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  marginRight: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 999,
                  backgroundColor: selectedCategory === cat.category ? "#0061FF" : "#F3F4F6",
                }}
                onPress={() => setSelectedCategory(cat.category)}
              >
                <Text
                  style={{
                    fontFamily: "Rubik-Medium",
                    color: selectedCategory === cat.category ? "#FFFFFF" : "#191d31",
                  }}
                >
                  {cat.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Property Grid */}
          <View className="px-5">
            {loading ? (
              <View className="items-center justify-center py-10">
                <ActivityIndicator size="large" color="#0061FF" />
                <Text className="text-gray-500 mt-2 font-rubik">Loading units...</Text>
              </View>
            ) : units.length > 0 ? (
              <View className="flex-row flex-wrap justify-between">
                {units.map((unit, index) => (
                  <TouchableOpacity
                    key={unit.id}
                    className="mb-4 rounded-2xl overflow-hidden bg-white shadow-sm"
                    style={{ width: "48%" }}
                    onPress={() => router.push(`/(root)/properties/${unit.id}` as any)}
                  >
                    <View className="relative">
                      <Image
                        source={
                          unit.images?.[0]
                            ? { uri: unit.images[0] }
                            : cards[index % cards.length].image
                        }
                        className="w-full h-40"
                        resizeMode="cover"
                      />
                      <View className="absolute top-2 right-2 bg-blue-500 px-2 py-1 rounded-lg">
                        <Text className="text-white text-xs font-rubik-bold">
                          {unit.bedrooms}BR
                        </Text>
                      </View>
                      <TouchableOpacity className="absolute bottom-2 right-2">
                        <Image source={icons.heart} className="w-5 h-5" />
                      </TouchableOpacity>
                    </View>
                    <View className="p-3">
                      <Text className="text-black-300 text-base font-rubik-bold mb-1" numberOfLines={1}>
                        {unit.unitNumber} - {unit.type}
                      </Text>
                      <Text className="text-gray-500 text-sm font-rubik mb-1" numberOfLines={1}>
                        {unit.projectName}
                      </Text>
                      <Text className="text-gray-400 text-xs font-rubik mb-2" numberOfLines={1}>
                        {unit.bedrooms} Bed • {unit.bathrooms} Bath • {unit.area} sqft
                      </Text>
                      <Text className="text-blue-500 text-lg font-rubik-bold">
                        ${unit.price?.toLocaleString()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View className="flex-row flex-wrap justify-between">
                {cards.map((card, index) => (
                  <TouchableOpacity
                    key={index}
                    className="mb-4 rounded-2xl overflow-hidden bg-white shadow-sm"
                    style={{ width: "48%" }}
                    onPress={() => router.push(`/(root)/properties/${index + 1}` as any)}
                  >
                    <View className="relative">
                      <Image
                        source={card.image}
                        className="w-full h-40"
                        resizeMode="cover"
                      />
                      <View className="absolute top-2 right-2 bg-blue-500 px-2 py-1 rounded-lg flex-row items-center">
                        <Image source={icons.star} className="w-3 h-3 mr-1" />
                        <Text className="text-white text-xs font-rubik-bold">{card.rating}</Text>
                      </View>
                      <TouchableOpacity className="absolute bottom-2 right-2">
                        <Image source={icons.heart} className="w-5 h-5" />
                      </TouchableOpacity>
                    </View>
                    <View className="p-3">
                      <Text className="text-black-300 text-base font-rubik-bold mb-1" numberOfLines={1}>
                        {card.title}
                      </Text>
                      <Text className="text-gray-500 text-sm font-rubik mb-2" numberOfLines={1}>
                        {card.location}
                      </Text>
                      <Text className="text-blue-500 text-lg font-rubik-bold">
                        {card.price}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
