import icons from "@/constants/icons";
import { useState } from "react";
import { Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
}

interface FilterState {
  minPrice: number;
  maxPrice: number;
  propertyTypes: string[];
  bedrooms: number;
  bathrooms: number;
  minSize: number;
  maxSize: number;
}

const propertyTypes = [
  "Apartments",
  "Townhomes",
  "Condos",
  "Duplexes",
  "Studios",
  "Homes",
];

export default function FilterModal({
  visible,
  onClose,
  onApply,
}: FilterModalProps) {
  const [filters, setFilters] = useState<FilterState>({
    minPrice: 102,
    maxPrice: 327,
    propertyTypes: ["Apartments", "Townhomes"],
    bedrooms: 2,
    bathrooms: 1,
    minSize: 1370,
    maxSize: 2720,
  });

  const togglePropertyType = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(type)
        ? prev.propertyTypes.filter((t) => t !== type)
        : [...prev.propertyTypes, type],
    }));
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 1000,
      propertyTypes: [],
      bedrooms: 0,
      bathrooms: 0,
      minSize: 0,
      maxSize: 5000,
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50">
        <View className="mt-auto bg-white rounded-t-3xl flex-1">
          {/* Header */}
          <View className="flex-row items-center justify-between px-5 py-4 border-b border-gray-100">
            <TouchableOpacity onPress={onClose}>
              <Image source={icons.backArrow} style={{ width: 24, height: 24 }} />
            </TouchableOpacity>
            <Text className="text-black-300 text-xl font-rubik-bold">Filter</Text>
            <TouchableOpacity onPress={handleReset}>
              <Text className="text-blue-500 font-rubik-medium">Reset</Text>
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
            {/* Price Range */}
            <View className="py-6">
              <Text className="text-black-300 text-lg font-rubik-bold mb-4">
                Price Range
              </Text>
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-blue-500 font-rubik-bold">
                  ${filters.minPrice}
                </Text>
                <Text className="text-blue-500 font-rubik-bold">
                  ${filters.maxPrice}
                </Text>
              </View>
              {/* Simplified slider - in production, use @react-native-community/slider */}
              <View className="bg-gray-200 h-2 rounded-full">
                <View
                  className="bg-blue-500 h-2 rounded-full"
                  style={{
                    width: `${((filters.maxPrice - filters.minPrice) / 1000) * 100}%`,
                    marginLeft: `${(filters.minPrice / 1000) * 100}%`,
                  }}
                />
              </View>
            </View>

            {/* Property Type */}
            <View className="py-6 border-t border-gray-100">
              <Text className="text-black-300 text-lg font-rubik-bold mb-4">
                Property Type
              </Text>
              <View className="flex-row flex-wrap">
                {propertyTypes.map((type) => (
                  <TouchableOpacity
                    key={type}
                    className={`px-4 py-2 rounded-full mr-2 mb-2 ${
                      filters.propertyTypes.includes(type)
                        ? "bg-blue-500"
                        : "bg-gray-100"
                    }`}
                    onPress={() => togglePropertyType(type)}
                  >
                    <Text
                      className={`font-rubik-medium ${
                        filters.propertyTypes.includes(type)
                          ? "text-white"
                          : "text-black-300"
                      }`}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Home Details */}
            <View className="py-6 border-t border-gray-100">
              <Text className="text-black-300 text-lg font-rubik-bold mb-4">
                Home Details
              </Text>

              {/* Bedrooms */}
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-black-300 font-rubik-medium">Bedrooms</Text>
                <View className="flex-row items-center">
                  <TouchableOpacity
                    className="bg-gray-100 p-2 rounded-full mr-3"
                    onPress={() =>
                      setFilters((prev) => ({
                        ...prev,
                        bedrooms: Math.max(0, prev.bedrooms - 1),
                      }))
                    }
                  >
                    <Text className="text-black-300 font-rubik-bold">-</Text>
                  </TouchableOpacity>
                  <Text className="text-black-300 font-rubik-bold text-lg w-8 text-center">
                    {filters.bedrooms}
                  </Text>
                  <TouchableOpacity
                    className="bg-gray-100 p-2 rounded-full ml-3"
                    onPress={() =>
                      setFilters((prev) => ({
                        ...prev,
                        bedrooms: prev.bedrooms + 1,
                      }))
                    }
                  >
                    <Text className="text-black-300 font-rubik-bold">+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Bathrooms */}
              <View className="flex-row items-center justify-between">
                <Text className="text-black-300 font-rubik-medium">Bathrooms</Text>
                <View className="flex-row items-center">
                  <TouchableOpacity
                    className="bg-gray-100 p-2 rounded-full mr-3"
                    onPress={() =>
                      setFilters((prev) => ({
                        ...prev,
                        bathrooms: Math.max(0, prev.bathrooms - 1),
                      }))
                    }
                  >
                    <Text className="text-black-300 font-rubik-bold">-</Text>
                  </TouchableOpacity>
                  <Text className="text-black-300 font-rubik-bold text-lg w-8 text-center">
                    {filters.bathrooms}
                  </Text>
                  <TouchableOpacity
                    className="bg-gray-100 p-2 rounded-full ml-3"
                    onPress={() =>
                      setFilters((prev) => ({
                        ...prev,
                        bathrooms: prev.bathrooms + 1,
                      }))
                    }
                  >
                    <Text className="text-black-300 font-rubik-bold">+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Building Size */}
            <View className="py-6 border-t border-gray-100">
              <Text className="text-black-300 text-lg font-rubik-bold mb-4">
                Building Size
              </Text>
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-blue-500 font-rubik-bold">
                  {filters.minSize}
                </Text>
                <Text className="text-blue-500 font-rubik-bold">
                  {filters.maxSize}
                </Text>
              </View>
              <View className="bg-gray-200 h-2 rounded-full">
                <View
                  className="bg-blue-500 h-2 rounded-full"
                  style={{
                    width: `${((filters.maxSize - filters.minSize) / 5000) * 100}%`,
                    marginLeft: `${(filters.minSize / 5000) * 100}%`,
                  }}
                />
              </View>
            </View>
          </ScrollView>

          {/* Apply Button */}
          <View className="px-5 py-4 border-t border-gray-200">
            <TouchableOpacity
              className="bg-blue-500 py-4 rounded-full items-center"
              onPress={handleApply}
            >
              <Text className="text-white text-lg font-rubik-bold">
                Set Filter
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

