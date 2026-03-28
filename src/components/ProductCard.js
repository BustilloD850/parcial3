import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ name, price, image, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      
      <Image
        source={typeof image === "string" ? { uri: image } : image}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>${price}</Text>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginBottom: 15,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 6,
    borderWidth: 2,
    borderColor: "#FFE66D",
  },
  image: {
    width: "100%",
    height: 150,
  },
  info: {
    padding: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  price: {
    color: "#4ECDC4",
    marginTop: 5,
    fontWeight: "bold",
  },
});