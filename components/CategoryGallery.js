import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import React from "react";
import { useState } from "react";

const CategoryGallery = () => {
  const photoData = [
    {
      id: 1,
      title: "제주도 바다",
      location: "제주시 애월읍",
      date: "2024.08.15",
      image: "https://picsum.photos/400/300?random=1",
      liked: false,
    },
    {
      id: 2,
      title: "설악산 일출",
      location: "강원도 속초시",
      date: "2024.07.20",
      image: "https://picsum.photos/400/300?random=2",
      liked: true,
    },
    {
      id: 3,
      title: "서울 야경",
      location: "서울 남산타워",
      date: "2024.06.10",
      image: "https://picsum.photos/400/300?random=3",
      liked: true,
    },
    {
      id: 4,
      title: "부산 해운대",
      location: "부산 해운대구",
      date: "2024.05.05",
      image: "https://picsum.photos/400/300?random=4",
      liked: false,
    },
    {
      id: 5,
      title: "경주 불국사",
      location: "경북 경주시",
      date: "2024.04.01",
      image: "https://picsum.photos/400/300?random=5",
      liked: false,
    },
  ];

  const [photos, setPhotos] = useState(photoData);
  const photoCnt = photos.length;
  const likeCnt = photos.filter((photo) => photo.liked).length;

  const handleLike = (id) => {
    setPhotos((prevPhotos) =>
      prevPhotos.map((photo) => {
        if (photo.id === id) {
          return { ...photo, liked: !photo.liked };
        }
        return photo;
      })
    );
  };

  const handleDelete = (id) => {
    Alert.alert("사진 삭제", "정말 삭제하시겠습니까?", [
      {
        text: "취소",
        style: "cancel",
      },
      {
        text: "삭제",
        style: "destrictive",
        onPress: () => {
          setPhotos((prevPhotos) =>
            prevPhotos.filter((photo) => photo.id !== id)
          );
        },
      },
    ]);
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>📷 나의 갤러리</Text>
        <Text style={styles.subText}>
          {photoCnt}장의 사진 ♥️{likeCnt}
        </Text>
      </View>
      <ScrollView
        style={styles.gallery}
        contentContainerStyle={styles.galleryContent}
        showsVerticalScrollIndicator={false}
      >
        {photos.map((photo) => (
          <View style={styles.photoCard} key={photo.id}>
            <TouchableOpacity
              onLongPress={() => {
                handleDelete(photo.id);
              }}
            >
              <Image source={{ uri: photo.image }} style={styles.image} />
            </TouchableOpacity>
            <View style={styles.photoInfo}>
              <View>
                <Text style={styles.photoTitle}>{photo.title}</Text>
                <Text style={styles.photoLocation}>📍{photo.location}</Text>
                <Text style={styles.photoDate}>📅{photo.date}</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  handleLike(photo.id);
                }}
              >
                <Text style={styles.isLiked}>{photo.liked ? "♥️" : "🩶"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default CategoryGallery;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#eee",
    flex: 1,
    paddingTop: 50,
  },
  header: {
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
  },
  subText: {
    fontSize: 16,
    color: "#777",
    marginTop: 5,
  },
  gallery: {
    // backgroundColor: "#999",
  },
  galleryContent: {
    // backgroundColor: "#999",
    padding: 20,
    gap: 20,
    flex: 1,
  },
  photoCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 200,
  },
  photoInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  photoTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  photoLocation: {
    fontSize: 14,
    color: "#777",
  },
  photoDate: {
    fontSize: 14,
    color: "#4e7c93ff",
  },
  isLiked: {
    fontSize: 20,
  },
});
