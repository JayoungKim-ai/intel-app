import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import React, { useState } from "react";

const SalesPredict = () => {
  // 입력 상태 관리
  const [tv, setTv] = useState("");
  const [radio, setRadio] = useState("");
  const [newspaper, setNewspaper] = useState("");

  // 결과 상태 관리
  const [sales, setSales] = useState(null);
  const [loading, setLoading] = useState(null);
  const [result, setResult] = useState(null); // 결과 전체 저장용 추가

  // API URL
  // const API_URL = "http://10.0.2.2:8000/sales_predict"; // Android 에뮬레이터
  const API_URL = "http://intel-backend.onrender.com/sales_predict"; // 실제 기기 (컴퓨터 IP)

  // 예측 함수 구현
  const handlePredict = async () => {
    Keyboard.dismiss(); // 키보드 닫기
    setLoading(true); // 1. 로딩상태 시작
    setSales(null); // 2. 이전 결과 초기화
    try {
      // 3. API 호출
      const response = await fetch(API_URL, {
        method: "POST", // POST 요청
        headers: {
          "Content-Type": "application/json", // JSON 형식으로 보냄
        },
        body: JSON.stringify({
          tv: parseFloat(tv) || 0,
          radio: parseFloat(radio) || 0,
          newspaper: parseFloat(newspaper) || 0,
        }), // 객체를 JSON 문자열로 변환
      });
      if (!response.ok) {
        throw new Error("서버응답오류");
      }
      // 4. JSON으로 받은 응답을 객체로 파싱
      const data = await response.json();
      setSales(data.predicted_sales);
      setResult(data); // 서버 응답 전체 저장
    } catch (error) {
      Alert.alert("오류", "API 요청 중 오류가 발생했습니다.");
      console.error(error);
    } finally {
      setLoading(false); //5. 로딩 종료
      setTv("");
      setRadio("");
      setNewspaper("");
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.body}>
        <View style={styles.inputArea}>
          <Text style={styles.title}>판매량 예측</Text>
          <View style={styles.bar}></View>
          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>📺 TV 광고비 : </Text>
            <TextInput
              style={styles.inputBox}
              value={tv}
              onChangeText={setTv}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>📻 Radio 광고비 : </Text>
            <TextInput
              style={styles.inputBox}
              value={radio}
              onChangeText={setRadio}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>📰 Newspaper 광고비 : </Text>
            <TextInput
              style={styles.inputBox}
              value={newspaper}
              onChangeText={setNewspaper}
              keyboardType="numeric"
            />
          </View>
        </View>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <TouchableOpacity onPress={handlePredict}>
            <Text style={styles.button}>예측하기</Text>
          </TouchableOpacity>
        )}

        {sales !== null && (
          <View style={styles.outputArea}>
            <View style={styles.input}>
              <Text style={styles.inputElement}>TV 광고비</Text>
              <Text style={styles.inputValue}>{result.tv}</Text>
              <Text style={styles.inputElement}>Radio 광고비</Text>
              <Text style={styles.inputValue}>{result.radio}</Text>
              <Text style={styles.inputElement}>newspaper 광고비</Text>
              <Text style={styles.inputValue}>{result.newspaper}</Text>
            </View>
            <View style={styles.vbar}></View>
            <View style={styles.predict}>
              <Text style={styles.outputLabel}>예상 판매량</Text>
              <Text style={styles.output}>{sales.toFixed(2)}</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default SalesPredict;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#532db3",
    paddingTop: 100,
    flex: 1,
  },
  body: {
    backgroundColor: "#f5f5f5",
    flex: 1,
  },
  inputArea: {
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    margin: 10,
    padding: 10,
    borderRadius: 10,
    paddingBottom: 30,
  },
  title: {
    fontSize: 30,
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 10,
  },
  bar: {
    height: 3,
    backgroundColor: "#ddd",
    marginHorizontal: 10,
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
    marginVertical: 5,
  },
  inputLabel: {
    fontSize: 18,
    width: 190,
  },
  inputBox: {
    borderWidth: 1,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    width: 150,
    fontSize: 20,
  },
  button: {
    backgroundColor: "#532db3",
    marginHorizontal: "10",
    fontSize: 20,
    textAlign: "center",
    padding: 10,
    color: "#fff",
    borderRadius: 10,
  },
  outputArea: {
    backgroundColor: "#fff",
    marginHorizontal: 10,
    borderRadius: 10,
    marginTop: 30,
    paddingVertical: 10,
    flexDirection: "row",
  },
  input: {
    width: "40%",
    padding: 20,
  },
  inputElement: {
    fontSize: 14,
  },
  inputValue: { fontSize: 24 },
  outputLabel: {
    fontSize: 20,
    textAlign: "center",
    marginTop: 50,
  },
  output: {
    fontSize: 50,
    textAlign: "center",
  },
  predict: {
    width: "60%",
  },
  vbar: {
    height: "100%",
    borderWidth: 1,
    borderColor: "#eee",
  },
});
