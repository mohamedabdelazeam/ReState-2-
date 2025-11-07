import icons from "@/constants/icons";
import images from "@/constants/images";
import { unitsAPI } from "@/lib/api";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function PropertyDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [unit, setUnit] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUnitDetails();

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [id]);

  const fetchUnitDetails = async () => {
    try {
      setLoading(true);
      const response = await unitsAPI.getById(id as string);
      if (response.success && response.unit) {
        setUnit(response.unit);
      }
    } catch (error) {
      console.error("Error fetching unit details:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="bg-white flex-1">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#0061FF" />
          <Text className="text-gray-500 mt-2 font-rubik">Loading unit details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!unit) {
    return (
      <SafeAreaView className="bg-white flex-1">
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500 font-rubik">Unit not found</Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="mt-4 bg-blue-500 px-6 py-3 rounded-full"
          >
            <Text className="text-white font-rubik-bold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const mapRegion = {
    latitude: unit.location?.latitude || 25.1972,
    longitude: unit.location?.longitude || 55.2744,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <SafeAreaView className="bg-white flex-1">
      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header Image */}
          <View className="relative">
            <Image
              source={unit.images?.[0] ? { uri: unit.images[0] } : images.newYork}
              className="w-full h-80"
              resizeMode="cover"
            />
            <View className="absolute top-12 left-0 right-0 flex-row items-center justify-between px-5">
              <TouchableOpacity
                className="bg-white/80 p-2 rounded-full"
                onPress={() => router.back()}
              >
                <Image source={icons.backArrow} className="w-5 h-5" />
              </TouchableOpacity>
              <View className="flex-row">
                <TouchableOpacity className="bg-white/80 p-2 rounded-full mr-2">
                  <Image source={icons.heart} className="w-5 h-5" />
                </TouchableOpacity>
                <TouchableOpacity className="bg-white/80 p-2 rounded-full">
                  <Image source={icons.send} className="w-5 h-5" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="px-5">
            {/* Title & Details */}
            <View className="pt-4 pb-3">
              <Text className="text-black-300 text-3xl font-rubik-bold mb-2">
                {unit.unitNumber}
              </Text>
              <View className="flex-row items-center mb-3">
                <View className="bg-blue-500 px-3 py-1 rounded-lg mr-3">
                  <Text className="text-white text-xs font-rubik-bold">
                    {unit.type?.toUpperCase()}
                  </Text>
                </View>
                <View className="bg-green-500 px-3 py-1 rounded-lg">
                  <Text className="text-white text-xs font-rubik-bold">
                    {unit.status}
                  </Text>
                </View>
              </View>

              {/* Property Details */}
              <View className="flex-row items-center mb-4">
                <View className="flex-row items-center mr-6">
                  <Image source={icons.bed} className="w-5 h-5 mr-2" />
                  <Text className="text-black-300 font-rubik-medium">
                    {unit.bedrooms} Beds
                  </Text>
                </View>
                <View className="flex-row items-center mr-6">
                  <Image source={icons.bath} className="w-5 h-5 mr-2" />
                  <Text className="text-black-300 font-rubik-medium">
                    {unit.bathrooms} Bath
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Image source={icons.area} className="w-5 h-5 mr-2" />
                  <Text className="text-black-300 font-rubik-medium">
                    {unit.area} sqft
                  </Text>
                </View>
              </View>
            </View>

            {/* Project Info */}
            <View className="py-4 border-t border-gray-100">
              <Text className="text-black-300 text-xl font-rubik-bold mb-2">
                Project Information
              </Text>
              <View className="flex-row items-center mb-2">
                <Image source={icons.star} className="w-4 h-4 mr-2" />
                <Text className="text-gray-500 font-rubik">
                  Project: <Text className="text-black-300 font-rubik-bold">{unit.projectName}</Text>
                </Text>
              </View>
              {unit.floor > 0 && (
                <View className="flex-row items-center mb-2">
                  <Image source={icons.area} className="w-4 h-4 mr-2" />
                  <Text className="text-gray-500 font-rubik">
                    Floor: <Text className="text-black-300 font-rubik-bold">{unit.floor}</Text>
                  </Text>
                </View>
              )}
              {unit.view && (
                <View className="flex-row items-center">
                  <Image source={icons.star} className="w-4 h-4 mr-2" />
                  <Text className="text-gray-500 font-rubik">
                    View: <Text className="text-black-300 font-rubik-bold">{unit.view}</Text>
                  </Text>
                </View>
              )}
            </View>

            {/* Features */}
            {unit.features && unit.features.length > 0 && (
              <View className="py-4 border-t border-gray-100">
                <Text className="text-black-300 text-xl font-rubik-bold mb-4">
                  Features
                </Text>
                <View className="flex-row flex-wrap">
                  {unit.features.map((feature: string, index: number) => (
                    <View
                      key={index}
                      className="bg-blue-100 rounded-full px-4 py-2 mr-2 mb-2"
                    >
                      <Text className="text-blue-700 font-rubik">{feature}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Location Map */}
            <View className="py-4 border-t border-gray-100">
              <Text className="text-black-300 text-xl font-rubik-bold mb-4">
                Location
              </Text>
              <View className="rounded-2xl overflow-hidden mb-3" style={{ height: 200 }}>
                <MapView
                  provider={PROVIDER_GOOGLE}
                  style={{ flex: 1 }}
                  initialRegion={mapRegion}
                  scrollEnabled={false}
                  zoomEnabled={false}
                >
                  <Marker
                    coordinate={{
                      latitude: unit.location?.latitude || 25.1972,
                      longitude: unit.location?.longitude || 55.2744,
                    }}
                    title={unit.unitNumber}
                    description={unit.projectName}
                  />
                </MapView>
              </View>
              <View className="flex-row items-center">
                <Image source={icons.location} className="w-5 h-5 mr-2" />
                <Text className="text-gray-500 font-rubik flex-1">
                  Lat: {unit.location?.latitude?.toFixed(4)}, Lng: {unit.location?.longitude?.toFixed(4)}
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Bar */}
          <View className="px-5 py-4 border-t border-gray-200 bg-white">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-gray-500 text-xs font-rubik mb-1">PRICE</Text>
                <Text className="text-blue-500 text-2xl font-rubik-bold">
                  ${unit.price?.toLocaleString()}
                </Text>
              </View>
              <TouchableOpacity className="bg-blue-500 px-8 py-4 rounded-full">
                <Text className="text-white text-base font-rubik-bold">Contact Agent</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}
