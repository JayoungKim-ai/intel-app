import { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

const CONTACTS = [
  {
    id: "1",
    name: "김민수",
    phone: "010-1111-1111",
    email: "minsu@email.com",
    company: "삼성전자",
  },
  {
    id: "2",
    name: "이영희",
    phone: "010-2222-2222",
    email: "younghee@email.com",
    company: "LG전자",
  },
  {
    id: "3",
    name: "박지훈",
    phone: "010-3333-3333",
    email: "jihoon@email.com",
    company: "네이버",
  },
  {
    id: "4",
    name: "최수진",
    phone: "010-4444-4444",
    email: "sujin@email.com",
    company: "카카오",
  },
  {
    id: "5",
    name: "김다은",
    phone: "010-5555-5555",
    email: "daeun@email.com",
    company: "쿠팡",
  },
  {
    id: "6",
    name: "강호준",
    phone: "010-6666-6666",
    email: "hojun@email.com",
    company: "배달의민족",
  },
  {
    id: "7",
    name: "윤서연",
    phone: "010-7777-7777",
    email: "seoyeon@email.com",
    company: "토스",
  },
  {
    id: "8",
    name: "임재현",
    phone: "010-8888-8888",
    email: "jaehyun@email.com",
    company: "당근마켓",
  },
  {
    id: "9",
    name: "김서현",
    phone: "010-9999-9999",
    email: "seohyun@email.com",
    company: "라인",
  },
  {
    id: "10",
    name: "한지민",
    phone: "010-1010-1010",
    email: "jimin@email.com",
    company: "현대자동차",
  },
];

const getInitial = (name) => name.charAt(0);

const getAvatarColor = (name) => {
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FFEAA7",
    "#DDA0DD",
    "#98D8C8",
    "#F7DC6F",
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export default function App() {
  const [contacts, setContacts] = useState(CONTACTS);
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selectedContact, setSelectedContact] = useState(null);

  // 정렬 함수
  const handleSort = (type) => {
    setSortBy(type);
    const sorted = [...contacts].sort((a, b) => {
      if (type === "name") {
        return a.name.localeCompare(b.name, "ko");
      } else {
        return a.phone.localeCompare(b.phone);
      }
    });
    setContacts(sorted);
  };

  // 검색 + 필터링
  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchText.toLowerCase()) ||
      contact.phone.includes(searchText)
  );

  // 연락처 터치 핸들러
  const handleContactPress = (contact) => {
    if (selectedContact?.id === contact.id) {
      setSelectedContact(null);
    } else {
      setSelectedContact(contact);
    }
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>📞 내 연락처</Text>
        <Text style={styles.count}>{filteredContacts.length}명</Text>
      </View>

      {/* 검색창 */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="🔍 이름 또는 전화번호 검색"
          placeholderTextColor="#999"
        />
        {searchText.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => setSearchText("")}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 정렬 버튼 */}
      <View style={styles.sortContainer}>
        <TouchableOpacity
          style={[
            styles.sortButton,
            sortBy === "name" && styles.sortButtonActive,
          ]}
          onPress={() => handleSort("name")}
        >
          <Text
            style={[
              styles.sortButtonText,
              sortBy === "name" && styles.sortButtonTextActive,
            ]}
          >
            이름순
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.sortButton,
            sortBy === "phone" && styles.sortButtonActive,
          ]}
          onPress={() => handleSort("phone")}
        >
          <Text
            style={[
              styles.sortButtonText,
              sortBy === "phone" && styles.sortButtonTextActive,
            ]}
          >
            전화번호순
          </Text>
        </TouchableOpacity>
      </View>

      {/* 선택된 연락처 상세 정보 */}
      {selectedContact && (
        <View style={styles.detailCard}>
          <View style={styles.detailHeader}>
            <View
              style={[
                styles.detailAvatar,
                { backgroundColor: getAvatarColor(selectedContact.name) },
              ]}
            >
              <Text style={styles.detailAvatarText}>
                {getInitial(selectedContact.name)}
              </Text>
            </View>
            <Text style={styles.detailName}>{selectedContact.name}</Text>
          </View>
          <View style={styles.detailBody}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>📱 전화</Text>
              <Text style={styles.detailValue}>{selectedContact.phone}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>📧 이메일</Text>
              <Text style={styles.detailValue}>{selectedContact.email}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>🏢 회사</Text>
              <Text style={styles.detailValue}>{selectedContact.company}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedContact(null)}
          >
            <Text style={styles.closeButtonText}>닫기</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 연락처 목록 */}
      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleContactPress(item)}>
            <View
              style={[
                styles.contactItem,
                selectedContact?.id === item.id && styles.contactItemSelected,
              ]}
            >
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: getAvatarColor(item.name) },
                ]}
              >
                <Text style={styles.avatarText}>{getInitial(item.name)}</Text>
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.phone}>{item.phone}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>검색 결과가 없습니다</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 50,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  count: {
    fontSize: 16,
    color: "#666",
  },
  // 검색창 스타일
  searchContainer: {
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  clearButton: {
    position: "absolute",
    right: 24,
    padding: 8,
  },
  clearButtonText: {
    color: "#999",
    fontSize: 16,
  },
  // 정렬 버튼 스타일
  sortContainer: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    gap: 8,
  },
  sortButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
  },
  sortButtonActive: {
    backgroundColor: "#007AFF",
  },
  sortButtonText: {
    color: "#666",
    fontWeight: "600",
  },
  sortButtonTextActive: {
    color: "#fff",
  },
  // 상세 정보 카드 스타일
  detailCard: {
    backgroundColor: "#fff",
    margin: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  detailHeader: {
    alignItems: "center",
    marginBottom: 16,
  },
  detailAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  detailAvatarText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
  },
  detailName: {
    fontSize: 22,
    fontWeight: "bold",
  },
  detailBody: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: "row",
    paddingVertical: 8,
  },
  detailLabel: {
    width: 80,
    color: "#666",
  },
  detailValue: {
    flex: 1,
    fontWeight: "500",
  },
  closeButton: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    alignItems: "center",
  },
  closeButtonText: {
    color: "#666",
    fontWeight: "600",
  },
  // 연락처 목록 스타일
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  contactItemSelected: {
    backgroundColor: "#E8F4FD",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  contactInfo: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
  },
  phone: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  arrow: {
    fontSize: 24,
    color: "#ccc",
  },
  // 검색 결과 없음 스타일
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    color: "#999",
    fontSize: 16,
  },
});
