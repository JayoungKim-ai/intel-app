import { useState } from "react";
import {
  FlatList,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("1");

  const categories = [
    { id: "1", name: "전체", emoji: "📱" },
    { id: "2", name: "음식", emoji: "🍔" },
    { id: "3", name: "여행", emoji: "✈️" },
    { id: "4", name: "쇼핑", emoji: "🛍️" },
    { id: "5", name: "운동", emoji: "💪" },
    { id: "6", name: "음악", emoji: "🎵" },
    { id: "7", name: "영화", emoji: "🎬" },
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item.id && styles.selectedCategory,
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={styles.categoryEmoji}>{item.emoji}</Text>
      <Text
        style={[
          styles.categoryName,
          selectedCategory === item.id && styles.selectedCategoryName,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const selectedName = categories.find((c) => c.id === selectedCategory)?.name;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📂 카테고리 선택</Text>

      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        // horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
      />

      <View style={styles.content}>
        <Text style={styles.contentText}>선택된 카테고리: {selectedName}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    padding: 16,
    backgroundColor: "white",
  },
  categoryList: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: "white",
  },
  categoryButton: {
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
  },
  selectedCategory: {
    backgroundColor: "#2196F3",
  },
  categoryEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 12,
    color: "#666",
  },
  selectedCategoryName: {
    color: "white",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  contentText: {
    fontSize: 18,
    color: "#333",
  },
});
