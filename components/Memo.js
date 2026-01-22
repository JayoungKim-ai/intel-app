import { StyleSheet, Text, View, FlatList, TextInput } from "react-native";
import React, { useState } from "react";

const Memo = () => {
  const allMemos = [
    {
      id: "1",
      title: "회의 메모",
      content: "월요일 10시 팀 미팅",
      date: "2024-01-15",
    },
    {
      id: "2",
      title: "쇼핑 목록",
      content: "우유, 계란, 빵",
      date: "2024-01-14",
    },
    {
      id: "3",
      title: "React Native",
      content: "FlatList 공부하기",
      date: "2024-01-13",
    },
    {
      id: "4",
      title: "생일 파티",
      content: "케이크 주문, 선물 준비",
      date: "2024-01-12",
    },
    {
      id: "5",
      title: "운동 계획",
      content: "월수금 헬스장",
      date: "2024-01-11",
    },
  ];
  const [memos, setMemos] = useState(allMemos);
  const [searchText, setSearchText] = useState("");
  const selectedMemos = memos.filter(
    (memo) =>
      memo.title.toLowerCase().includes(searchText.toLowerCase()) ||
      memo.content.toLowerCase().includes(searchText.toLowerCase())
  );
  const renderItem = ({ item }) => {
    return (
      <View style={styles.memo}>
        <View>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.content}>{item.content}</Text>
        </View>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    );
  };

  const listHeader = () => {
    return (
      <View style={styles.listHeader}>
        <Text style={styles.listHeaderText}>
          총 {selectedMemos.length}개의 메모가 있습니다.
        </Text>
      </View>
    );
  };

  const listSeparator = () => {
    return <View style={styles.listSeparator}></View>;
  };

  const listFooter = () => {
    return (
      <View style={styles.listFooter}>
        <Text style={styles.listFooterText}>모든 메모를 불러왔습니다.</Text>
      </View>
    );
  };

  const listEmpty = () => {
    return (
      <View style={styles.listEmpty}>
        <Text style={styles.listEmptyText}>
          '{searchText}'에 대한 검색 결과가 없습니다.
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>📝 내 메모</Text>
        <TextInput
          style={styles.textInput}
          placeholder="🔎 메모 검색..."
          value={searchText}
          onChangeText={setSearchText} // ⭐️ 핵심: 입력된 텍스트를 바로 State에 저장
        />
      </View>
      <FlatList
        data={selectedMemos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={listHeader}
        ItemSeparatorComponent={listSeparator}
        ListFooterComponent={selectedMemos.length > 0 && listFooter}
        ListEmptyComponent={listEmpty}
      />
    </View>
  );
};

export default Memo;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    flex: 1,
    paddingTop: 50,
  },
  memo: {
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  content: {
    fontSize: 12,
    color: "#777",
  },
  date: {
    fontSize: 14,
    color: "#777",
  },
  listHeader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderBottomColor: "#eee",
    borderBottomWidth: 3,
  },
  listHeaderText: {
    fontSize: 12,
    color: "#777",
  },
  listSeparator: {
    height: 1,
    backgroundColor: "#eee",
  },
  listFooter: {
    alignItems: "center",
    padding: 10,
  },
  listFooterText: {
    color: "#777",
  },
  header: {
    backgroundColor: "#fff",
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 5,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
  },
  textInput: {
    backgroundColor: "#eee",
    borderRadius: 5,
    marginTop: 10,
    paddingLeft: 10,
  },
  listEmpty: {
    alignItems: "center",
    padding: 10,
  },
  listEmptyText: {
    color: "#777",
  },
});
