import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useEffect } from "react";
import { useState, useRef } from "react";

// 샘플 데이터 (나중에 삭제할 예정)
const SAMPLE_MESSAGES = [];

const ChatbotScreen = () => {
  // 상태 추가
  const [messages, setMessages] = useState(SAMPLE_MESSAGES); // 메시지 목록
  const [inputText, setInputText] = useState(""); // 입력 텍스트
  const [isConnected, setIsConnected] = useState(false); // 서버와의 연결 상태
  const ws = useRef(null); // webSocket 참조 (리렌더링해도 유지)
  const flatListRef = useRef(null); // FlatList 참조 추가
  const SERVER_URL = "ws://intel-backend.onrender.com/ws"; // ⚠️본인의 ip주소로 변경!

  //WebSocket 연결 함수
  const connectWebSocket = () => {
    console.log("웹소켓 연결...");
    ws.current = new WebSocket(SERVER_URL);

    // 연결 성공 (onopen으로 수정)
    ws.current.onopen = () => {
      console.log("WebSocket 연결 성공");
      setIsConnected(true); // set 함수 사용
    };

    // 메시지 수신
    ws.current.onmessage = (event) => {
      console.log("받은 메시지 : ", event.data);
      const botMessage = {
        id: Date.now().toString(),
        text: event.data,
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMessage]);
    };

    ws.current.onclose = () => {
      console.log("WebSocket 연결 종료");
      setIsConnected(false);
    };

    ws.current.onerror = (error) => {
      console.error("WebSocket 에러:", error);
      Alert.alert("연결 에러", "서버에 연결할 수 없습니다.");
    };
  };

  // 컴포넌트 마운트 시 자동 연결
  useEffect(() => {
    connectWebSocket();
    // 컴포넌트 언마운트 시 연결 해제
    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);

  // 메시지 추가될 때마다 스크롤
  useEffect(() => {
    if (messages.length > 0 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  // 메시지 전송 함수
  const sendMessage = () => {
    // 빈 메시지 체크
    if (inputText.trim() === "") return;

    // 연결 상태 체크
    if (!ws.current || ws.current.readyState !== WebSocket.OPEN) {
      Alert.alert("연결안됨", "서버에 연결되지 않았습니다.");
    }

    // 새 메시지 객체 생성
    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
    };

    //메시지 목록에 추가
    setMessages((prev) => [...prev, newMessage]);

    // 서버로 전송
    ws.current.send(inputText);

    // 입력창 초기화
    setInputText("");
  };
  const renderMessage = ({ item }) => {
    const isUser = item.sender === "user";
    return (
      <View
        style={[
          styles.messageBubble,
          isUser ? styles.userBubble : styles.botBubble,
        ]}
      >
        <Text style={isUser ? styles.userMessage : styles.botMessage}>
          {item.text}
        </Text>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* 헤더 영역 */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🛒 쇼핑몰 고객센터</Text>
          <Text
            style={[
              styles.statusBadge,
              isConnected ? styles.connectedBadge : styles.disconnectedBadge,
            ]}
          >
            {isConnected ? "연결됨" : "연결안됨"}
          </Text>
        </View>

        {/* 메시지 영역 */}
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={styles.messageArea}
          ref={flatListRef} // ref 연결
        />

        {/* 입력 영역 */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="메시지를 입력하세요..."
            placeholderTextColor="#999"
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>전송</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatbotScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#007bff",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
  statusBadge: {
    backgroundColor: "#dc3545",
    paddingHorizontal: 20,
    paddingVertical: 5,
    fontSize: 14,
    color: "#fff",
    borderRadius: 15,
  },
  connectedBadge: {
    backgroundColor: "#28a745",
  },
  disconnectedBadge: { backgroundColor: "#dc3545" },
  messageArea: {
    padding: 20,
  },
  botArea: { flexDirection: "row" },
  botProfile: {
    width: 30,
    height: 30,
    backgroundColor: "yellow",
    justifyContent: "center",
    alignItems: "center",
  },
  botIcon: {
    fontSize: 20,
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
  },
  botBubble: {
    backgroundColor: "#fff",
    alignSelf: "flex-start",
  },
  botMessage: {
    fontSize: 16,
  },
  userBubble: {
    backgroundColor: "#007bff",
    alignSelf: "flex-end",
  },
  userMessage: {
    fontSize: 16,
    color: "#fff",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  textInput: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: "#ddd",
    marginRight: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    paddingLeft: 10,
  },
  sendButton: {
    backgroundColor: "#007bff",
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 25,
  },
  sendButtonText: {
    color: "#fff",
    fontWeight: "500",
    fontSize: 16,
  },
});
