import FilterModal from "@/components/FilterModal";
import { cards, categories } from "@/constants/data";
import icons from "@/constants/icons";
import { developersAPI, unitsAPI, zonesAPI } from "@/lib/api";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilter, setShowFilter] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<any>(null);
  const [units, setUnits] = useState<any[]>([]);
  const [developers, setDevelopers] = useState<any[]>([]);
  const [zones, setZones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDeveloper, setSelectedDeveloper] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading) {
      fetchUnits();
    }
  }, [selectedDeveloper, selectedZone, searchQuery]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [unitsRes, devsRes, zonesRes] = await Promise.all([
        unitsAPI.getAll(),
        developersAPI.getAll(),
        zonesAPI.getAll(),
      ]);

      if (unitsRes.success) setUnits(unitsRes.units || []);
      if (devsRes.success) setDevelopers(devsRes.developers || []);
      if (zonesRes.success) setZones(zonesRes.zones || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnits = async () => {
    try {
      const filters: any = {};
      if (searchQuery) filters.search = searchQuery;
      
      const response = await unitsAPI.getAll(filters);
      if (response.success) {
        let filteredUnits = response.units || [];
        
        // Filter by developer
        if (selectedDeveloper) {
          const developer = developers.find(d => d.id === selectedDeveloper);
          if (developer) {
            filteredUnits = filteredUnits.filter((u: any) => 
              u.projectName?.includes(developer.name)
            );
          }
        }
        
        // Filter by zone  
        if (selectedZone) {
          const zone = zones.find(z => z.id === selectedZone);
          if (zone) {
            filteredUnits = filteredUnits.filter((u: any) =>
              u.location?.latitude >= zone.coordinates.latitude - 0.1 &&
              u.location?.latitude <= zone.coordinates.latitude + 0.1 &&
              u.location?.longitude >= zone.coordinates.longitude - 0.1 &&
              u.location?.longitude <= zone.coordinates.longitude + 0.1
            );
          }
        }
        
        setUnits(filteredUnits);
      }
    } catch (error) {
      console.error("Error fetching units:", error);
    }
  };

  const filteredCards = units.filter((unit) => {
    if (selectedCategory !== "All") {
      return unit.type?.toLowerCase() === selectedCategory.toLowerCase();
    }
    return true;
  });

  return (
    <SafeAreaView className="bg-white flex-1">
      <View className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-4 pb-3">
          <TouchableOpacity onPress={() => router.back()}>
            <Image source={icons.backArrow} style={{ width: 24, height: 24 }} />
          </TouchableOpacity>
          <Text className="text-black-300 text-xl font-rubik-bold flex-1 text-center">
            Search for Your Ideal Home
          </Text>
          <TouchableOpacity>
            <Image source={icons.bell} style={{ width: 24, height: 24 }} />
            <View className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="px-5 mb-3">
          <View className="bg-gray-100 rounded-full px-4 py-3 flex-row items-center">
            <Image source={icons.search} style={{ width: 20, height: 20, marginRight: 12 }} />
            <TextInput
              className="flex-1 font-rubik text-black-300"
              placeholder="Search something"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
            />
            <TouchableOpacity onPress={() => setShowFilter(true)}>
              <Image source={icons.filter} style={{ width: 20, height: 20 }} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Filters */}
        <View className="px-5 mb-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {/* Developer Filter */}
            <View className="mr-3">
              <Text className="text-gray-500 text-xs font-rubik mb-1">Developer</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity
                  className={`px-3 py-2 rounded-full mr-2 ${
                    !selectedDeveloper ? "bg-blue-500" : "bg-gray-100"
                  }`}
                  onPress={() => setSelectedDeveloper(null)}
                >
                  <Text
                    className={`font-rubik text-xs ${
                      !selectedDeveloper ? "text-white" : "text-gray-700"
                    }`}
                  >
                    All
                  </Text>
                </TouchableOpacity>
                {developers.map((dev) => (
                  <TouchableOpacity
                    key={dev.id}
                    className={`px-3 py-2 rounded-full mr-2 ${
                      selectedDeveloper === dev.id ? "bg-blue-500" : "bg-gray-100"
                    }`}
                    onPress={() => setSelectedDeveloper(dev.id)}
                  >
                    <Text
                      className={`font-rubik text-xs ${
                        selectedDeveloper === dev.id ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {dev.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
            
            {/* Zone Filter */}
            <View>
              <Text className="text-gray-500 text-xs font-rubik mb-1">Zone</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity
                  className={`px-3 py-2 rounded-full mr-2 ${
                    !selectedZone ? "bg-blue-500" : "bg-gray-100"
                  }`}
                  onPress={() => setSelectedZone(null)}
                >
                  <Text
                    className={`font-rubik text-xs ${
                      !selectedZone ? "text-white" : "text-gray-700"
                    }`}
                  >
                    All
                  </Text>
                </TouchableOpacity>
                {zones.map((zone) => (
                  <TouchableOpacity
                    key={zone.id}
                    className={`px-3 py-2 rounded-full mr-2 ${
                      selectedZone === zone.id ? "bg-blue-500" : "bg-gray-100"
                    }`}
                    onPress={() => setSelectedZone(zone.id)}
                  >
                    <Text
                      className={`font-rubik text-xs ${
                        selectedZone === zone.id ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {zone.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </ScrollView>
        </View>

        {/* Category Filters - Made Smaller */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 5, paddingBottom: 8, height: 38, alignItems: 'center' }}
          style={{ maxHeight: 38, minHeight: 38 }}
        >
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={index}
              style={{
                marginRight: 8,
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 999,
                backgroundColor: selectedCategory === cat.category ? "#0061FF" : "#F3F4F6",
                minHeight: 30,
                alignItems: "center",
                justifyContent: "center",
                height: 30,
              }}
              onPress={() => setSelectedCategory(cat.category)}
            >
              <Text
                style={{
                  fontFamily: "Rubik-Medium",
                  fontSize: 13,
                  color: selectedCategory === cat.category ? "#FFFFFF" : "#191d31",
                  textAlign: "center",
                }}
              >
                {cat.title}
              </Text>
            </TouchableOpacity>
          ))}
        {/* End of category filter bar */}
        </ScrollView>

        {/* Results Count */}
        <View className="px-5 mb-3">
          <Text className="text-black-300 text-base font-rubik-bold">
            Found {filteredCards.length} {selectedCategory === "All" ? "Properties" : selectedCategory}
          </Text>
        </View>

        {/* Property List */}
        <ScrollView 
          className="flex-1 px-5" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {loading ? (
            <View className="items-center justify-center py-10">
              <ActivityIndicator size="large" color="#0061FF" />
              <Text className="text-gray-500 mt-2 font-rubik">Loading units...</Text>
            </View>
          ) : (
            <View className="flex-row flex-wrap justify-between">
              {filteredCards.length > 0 ? (
                filteredCards.map((unit, index) => (
                  <TouchableOpacity
                    key={unit.id}
                    className="mb-4 rounded-2xl overflow-hidden bg-white"
                    style={{ width: "48%", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}
                    onPress={() => router.push(`/(root)/properties/${unit.id}` as any)}
                  >
                    <View style={{ position: "relative" }}>
                      <Image
                        source={
                          unit.images?.[0]
                            ? { uri: unit.images[0] }
                            : cards[index % cards.length].image
                        }
                        style={{ width: "100%", height: 160 }}
                        resizeMode="cover"
                      />
                      <View style={{ position: "absolute", top: 8, right: 8, backgroundColor: "#0061FF", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, flexDirection: "row", alignItems: "center" }}>
                        <Text style={{ color: "#FFFFFF", fontSize: 12, fontFamily: "Rubik-Bold" }}>{unit.bedrooms}BR</Text>
                      </View>
                      <TouchableOpacity style={{ position: "absolute", bottom: 8, right: 8 }}>
                        <Image source={icons.heart} style={{ width: 20, height: 20 }} />
                      </TouchableOpacity>
                    </View>
                    <View style={{ padding: 12 }}>
                      <Text className="text-black-300 text-base font-rubik-bold mb-1" numberOfLines={1}>
                        {unit.unitNumber}
                      </Text>
                      <Text className="text-gray-500 text-sm font-rubik mb-2" numberOfLines={1}>
                        {unit.projectName}
                      </Text>
                      <Text className="text-blue-500 text-lg font-rubik-bold">
                        ${unit.price?.toLocaleString()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <View className="w-full items-center py-8">
                  <Text className="text-gray-500 font-rubik">No units found</Text>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </View>

      {/* Filter Modal */}
      <FilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(filters) => {
          setAppliedFilters(filters);
          // Apply filters logic here
        }}
      />
    </SafeAreaView>
  );
}
