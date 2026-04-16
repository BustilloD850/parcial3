import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({ navigation }) {
  const products = [
    {
      id: "1",
      name: "herramientas basicas",
      price: 499,
      image: require("../../assets/herramientas-basicas.jpg"),
      description: "herramientas basicas para cualquier proyecto",
    },
    {
      id: "2",
      name: "Set de Poleas",
      price: 899,
      image: require("../../assets/set-poleas.webp"),
      description: "paquete de cuerdas y poleas para mecanismos",
    },
    {
      id: "3",
      name: "Set de resortes",
      price: 350,
      image: require("../../assets/set-resortes.jpg"),
      description: "paquete de resortes de distintos tamaños",
    },
    {
      id: "44",
      name: "Set de engranajes",
      price: 1200,
      image: require("../../assets/set-engranajes.webp"),
      description:
        "paquete de engranajes a granel de diferentes tamaños y dentaduras",
    },
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Lista de Productos</Text>

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              name={item.name}
              price={item.price}
              image={item.image}
              onPress={() =>
                navigation.navigate("ProductDetail", { item })
              }
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={true}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, // 🔥 asegura scroll en web y móvil
    backgroundColor: "#f5f5f5",
  },

  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    marginBottom: 18,
  },

  listContainer: {
    paddingBottom: 40,
  },
});