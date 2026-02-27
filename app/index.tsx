import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: "https://media.licdn.com/dms/image/v2/D4D03AQGdRovznxkGIQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1724971993619?e=2147483647&v=beta&t=2Y_fYzF2PTn-LTw0Mz6f42TGPzxDgZY6AtXP5Ogh1kI" }}
        style={styles.avatar}
      />

      <Text style={styles.name}>
        Nickolas Costa Bulla
      </Text>

      <Text style={styles.username}>
        NickolasBulla · he/him
      </Text>

      <View style={styles.statusBox}>
        <Text style={styles.statusText}>Definir seu status</Text>
      </View>

      <Text style={styles.bio}>
        PHP | JS | TS | HTML | CSS | SCSS
      </Text>

      <Text style={styles.info}>Athus Idiomas Brasil</Text>
      <Text style={styles.info}>nickolasbulla01@gmail.com</Text>
      <Text style={styles.info}>in/nickolas-bulla</Text>
      <Text style={styles.info}>nickolasbulla</Text>

      <Text style={styles.follow}>
        1 seguidor • 3 seguindo
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
    padding: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 15,
  },
  name: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  username: {
    color: "#8b949e",
    marginBottom: 15,
  },
  statusBox: {
    backgroundColor: "#161b22",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
  statusText: {
    color: "#8b949e",
  },
  bio: {
    color: "#c9d1d9",
    marginBottom: 15,
  },
  info: {
    color: "#c9d1d9",
    marginBottom: 5,
  },
  follow: {
    color: "#8b949e",
    marginTop: 10,
  },
});