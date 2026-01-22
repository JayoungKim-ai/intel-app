import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";

export default function App() {
  // 사진 데이터
  const photos = [
    {
      id: 1,
      title: "바다 풍경",
      location: "제주도",
      image: "https://picsum.photos/400/300?random=1",
    },
    {
      id: 2,
      title: "산 정상",
      location: "설악산",
      image: "https://picsum.photos/400/300?random=2",
    },
    {
      id: 3,
      title: "도시 야경",
      location: "서울",
      image: "https://picsum.photos/400/300?random=3",
    },
    {
      id: 4,
      title: "숲속 오솔길",
      location: "경기도",
      image: "https://picsum.photos/400/300?random=4",
    },
  ];

  // 사진 클릭 핸들러
  const handlePhotoPress = (photo) => {
    Alert.alert(photo.title, `📍 촬영 장소: ${photo.location}`, [
      { text: "닫기", style: "cancel" },
      { text: "좋아요 ❤️", onPress: () => Alert.alert("좋아요를 눌렀습니다!") },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📷 나의 갤러리</Text>
        <Text style={styles.headerSubtitle}>사진을 터치해보세요</Text>
      </View>

      {/* 사진 목록 */}
      <ScrollView
        horizontal={true}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {photos.map((photo) => (
          <TouchableOpacity
            key={photo.id}
            style={styles.photoCard}
            activeOpacity={0.8}
            onPress={() => handlePhotoPress(photo)}
          >
            <Image source={{ uri: photo.image }} style={styles.photo} />
            <View style={styles.photoInfo}>
              <Text style={styles.photoTitle}>{photo.title}</Text>
              <Text style={styles.photoLocation}>📍 {photo.location}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    padding: 20,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 15,
    gap: 15,
  },
  photoCard: {
    backgroundColor: "white",
    borderRadius: 16,
    overflow: "hidden",
    // iOS 그림자
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Android 그림자
    elevation: 4,
    width: 250,
    height: 300,
  },
  photo: {
    width: "100%",
    height: 200,
  },
  photoInfo: {
    padding: 15,
  },
  photoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  photoLocation: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
});
