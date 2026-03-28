import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      <Image
        source={require("../../assets/Glogo.png")}
        style={styles.logo}
      />

      <Text style={styles.storeName}>Gears 4 Makers</Text>

      <Image
        source={{ uri: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" }}
        style={styles.banner}
      />

      <Text style={styles.sectionTitle}>Productos Destacados</Text>

      <View style={styles.productsPreview}>
        <View style={styles.productCard}>
          <Text style={styles.productText}>Herramientas</Text>
        </View>

        <View style={styles.productCard}>
          <Text style={styles.productText}>Engranajes</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ProductList")}
      >
        <Text style={styles.buttonText}>Ver catálogo</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF6FF",
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginTop: 20,
  },
  storeName: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FF6B6B",
  },
  banner: {
    width: "90%",
    height: 180,
    alignSelf: "center",
    borderRadius: 20,
    marginTop: 20,
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: 22,
    marginTop: 30,
    fontWeight: "bold",
    color: "#333",
  },
  productsPreview: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  productCard: {
    width: 120,
    height: 120,
    backgroundColor: "#FFE66D",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    elevation: 5,
  },
  productText: {
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#FF6B6B",
    margin: 30,
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});