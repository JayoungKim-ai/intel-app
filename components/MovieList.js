import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";

const MovieList = () => {
  const genres = [
    { id: "0", genre: "전체" },
    { id: "1", genre: "SF" },
    { id: "2", genre: "액션" },
    { id: "3", genre: "드라마" },
    { id: "4", genre: "스릴러" },
    { id: "5", genre: "공포" },
  ];

  const [selectedGenre, setSelectedGenre] = useState("전체");

  const movies = [
    { id: "1", title: "인셉션", year: 2010, rating: 8.8, genre: "SF" },
    { id: "2", title: "인터스텔라", year: 2014, rating: 8.6, genre: "SF" },
    { id: "3", title: "다크나이트", year: 2008, rating: 9.0, genre: "액션" },
    { id: "4", title: "기생충", year: 2019, rating: 8.5, genre: "드라마" },
    { id: "5", title: "올드보이", year: 2003, rating: 8.4, genre: "스릴러" },
    { id: "6", title: "괴물", year: 2006, rating: 7.9, genre: "공포" },
    { id: "7", title: "아바타", year: 2009, rating: 7.8, genre: "SF" },
    { id: "8", title: "어벤져스", year: 2012, rating: 8.0, genre: "액션" },
  ];

  const getFilteredMovies = () => {
    if (selectedGenre === "전체") {
      return movies;
    }
    return movies.filter((movie) => movie.genre === selectedGenre);
  };

  const filteredMovies = getFilteredMovies();

  const renderItem = ({ item }) => {
    return (
      <View style={styles.movie}>
        <Text style={styles.movieTitle}>{item.title}</Text>
        <View style={styles.movieInfo}>
          <Text style={styles.movieYear}>{item.year}</Text>
          <Text style={styles.movieGenre}>{item.genre}</Text>
          <Text style={styles.movieRating}>⭐{item.rating}</Text>
        </View>
      </View>
    );
  };
  const listHeader = () => {
    return (
      <View style={styles.listHeader}>
        <Text style={styles.listHeaderText}>
          {filteredMovies.length}개의 영화가 있습니다.
        </Text>
      </View>
    );
  };
  const listSeparator = () => {
    return <View style={styles.separator}></View>;
  };

  const renderGenre = ({ item }) => {
    const isSelected = item.genre === selectedGenre;
    return (
      <TouchableOpacity
        onPress={() => {
          setSelectedGenre(item.genre);
        }}
      >
        <View style={[styles.genre, isSelected && styles.genreSelected]}>
          <Text
            style={[styles.genreText, isSelected && styles.genreSelectedText]}
          >
            {item.genre}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>🎬 영화목록</Text>
      </View>
      <View>
        <FlatList
          data={genres}
          renderItem={renderGenre}
          keyExtractor={(item) => item.id}
          horizontal={true}
          contentContainerStyle={styles.genreList}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <FlatList
        data={filteredMovies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={listHeader}
        ItemSeparatorComponent={listSeparator}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default MovieList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    flex: 1,
    paddingTop: 50,
  },
  movie: {
    backgroundColor: "#fff",
    padding: 20,
  },
  movieInfo: {
    flexDirection: "row",
    marginTop: 10,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },

  movieYear: {
    width: 60,
    fontSize: 14,
    color: "#777",
  },
  movieGenre: {
    width: 60,
    fontSize: 14,
    color: "#777",
  },
  movieRating: {
    width: 60,
    fontSize: 14,
    color: "#777",
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 24,
  },
  genre: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 10,
    borderRadius: 20,
    elevation: 3,
  },
  genreText: {
    fontSize: 18,
    width: 60,
    textAlign: "center",
  },
  genreList: {
    gap: 10,
    marginHorizontal: 10,
  },
  genreSelected: {
    backgroundColor: "#29315cff",
  },
  genreSelectedText: {
    fontWeight: "600",
    color: "#fff",
  },
  listHeader: {
    backgroundColor: "#29315cff",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  listHeaderText: {
    fontSize: 14,
    color: "#fff",
  },
});
