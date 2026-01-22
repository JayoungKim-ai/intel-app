import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export default function ImageClassifier() {
  const [imageUri, setImageUri] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const SERVER_URL = "https://intel-backend.onrender.com";

  ///////////////////////
  // 이미지 선택
  ///////////////////////
  const pickImage = async () => {
    // 1. 권한 요청 (최신 버전은 실행 시 자동으로 묻기도 하지만 명시적 요청 권장)
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("사진첩 접근 권한이 필요합니다!");
      return;
    }

    // 2. 이미지 선택창 열기
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"], // 이미지 파일만 허용
      allowsEditing: true, // 사진 선택 후 편집(자르기) 허용
      aspect: [1, 1], // 자르기 비율
      quality: 1, // 이미지 품질
    });

    // 3. useState에 이미지 경로 저장
    if (!result.canceled) {
      console.log(result.assets[0].uri); // 선택된 이미지 경로
      setImageUri(result.assets[0].uri);
      classifyImage(result.assets[0].uri);
    }
  };

  ///////////////////////
  // 카메라 촬영
  ///////////////////////
  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      setResults(null);
      classifyImage(uri);
    }
  };
  ///////////////////////
  // 이미지 분류 요청
  ///////////////////////
  const classifyImage = async (uri) => {
    setLoading(true);

    try {
      // FormData 생성
      const formData = new FormData();
      formData.append("file", {
        uri: uri,
        type: "image/jpeg",
        name: "photo.jpg",
      });
      console.log(`${SERVER_URL}/classify`);
      // API 요청
      const response = await fetch(`${SERVER_URL}/classify`, {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const data = await response.json();

      if (data.success) {
        setResults(data.predictions);
        console.log(data.predictions);
      } else {
        Alert.alert("오류", "분류에 실패했습니다.");
      }
    } catch (error) {
      console.error("오류:", error);
      Alert.alert("오류", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>📸 이미지 분류 앱</Text>

      {/* 이미지 들어갈 영역 */}
      <View style={styles.imageContainer}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <Text style={styles.placeholderText}>이미지를 선택하세요</Text>
        )}
      </View>

      {/* 버튼 들어갈 영역 */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.galleryButton]}
          onPress={pickImage}
        >
          <Text style={styles.buttonText}>🖼️ 갤러리</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.cameraButton]}
          onPress={takePhoto}
        >
          <Text style={styles.buttonText}>📷 카메라 </Text>
        </TouchableOpacity>
      </View>

      {/* 분류 결과 */}
      {results && !loading && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>📊 분류 결과</Text>
          {results.map((item, index) => (
            <View key={index} style={styles.resultItem}>
              <Text style={styles.resultLabel}>
                {index + 1}. {item.label}
              </Text>
              <View style={styles.probabilityBar}>
                <View
                  style={[
                    styles.probabilityFill,
                    { width: `${item.probability}%` },
                  ]}
                />
              </View>
              <Text style={styles.probabilityText}>{item.probability}%</Text>
            </View>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  imageContainer: {
    width: 250,
    height: 250,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#666",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  resultsContainer: {
    width: "100%",
    backgroundColor: "#fff",
    marginVertical: 20,
    padding: 20,
  },

  resultsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  resultItem: {
    marginBottom: 5,
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  probabilityBar: {
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    overflow: "hidden",
  },
  probabilityFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: 10,
  },
  probabilityText: {
    fontSize: 14,
    color: "#666",
    marginTop: 3,
    textAlign: "right",
  },
  buttonRow: {
    flexDirection: "row",
  },
  galleryButton: {
    backgroundColor: "#007AFF",
    marginRight: 10,
  },
  cameraButton: {
    backgroundColor: "#34C759",
  },
});
