import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function ProductDetailScreen({ route, cart, setCart }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      
      <Image
        source={typeof item.image === "string" ? { uri: item.image } : item.image}
        style={styles.image}
      />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyText}>Comprar ahora</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => {
            setCart([...cart, item]);
          }}
        >
          <Text style={styles.cartText}>Agregar al carrito</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E7",
  },
  image: {
    width: "100%",
    height: 250,
  },
  infoContainer: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: -20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
  },
  price: {
    fontSize: 22,
    color: "#4ECDC4",
    marginTop: 10,
    fontWeight: "bold",
  },
  description: {
    marginTop: 20,
    fontSize: 16,
    color: "#555",
  },
  buyButton: {
    marginTop: 25,
    backgroundColor: "#5DA9E9",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    elevation: 4,
  },
  buyText: {
    color: "#fff",
    fontWeight: "bold",
  },
  cartButton: {
    marginTop: 15,
    backgroundColor: "#FF6B6B",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    elevation: 4,
  },
  cartText: {
    color: "#fff",
    fontWeight: "bold",
  },
});