import { View, Text, Image, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* 프로필 이미지 */}
        <Image
          source={{ uri: "https://picsum.photos/150" }}
          style={styles.avatar}
        />

        {/* 사용자 정보 */}
        <Text style={styles.name}>김개발</Text>
        <Text style={styles.role}>Frontend Developer</Text>

        {/* 소개 */}
        <View style={styles.bioContainer}>
          <Text style={styles.bio}>
            React와 React Native를 개발자입니다. {"\n"}새로운 기술을 배우는 것을
            좋아합니다.
          </Text>
        </View>

        {/* 태그 */}
        <View style={styles.tagContainer}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>React</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>React Native</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    width: "100%",
    maxWidth: 320,
    // 그림자 효과 (Android)
    elevation: 4,
    // 그림자 효과 (iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: "#667",
    marginBottom: 16,
  },
  bioContainer: {
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    width: "100%",
  },
  bio: {
    fontSize: 14,
    color: "#495057",
    lineHeight: 20,
    textAlign: "center",
  },
  tagContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  tag: {
    backgroundColor: "#e7f5ff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  tagText: {
    color: "#1971c2",
    fontSize: 12,
    fontWeight: "600",
  },
});
