import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";

export default function CartScreen({ cart, setCart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeFromCart = (indexToRemove) => {
    const newCart = cart.filter((item, index) => index !== indexToRemove);
    setCart(newCart);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi carrito</Text>

      <FlatList
        data={cart}
        keyExtractor={(item, index) => index.toString()}

        renderItem={({ item, index }) => (
          <View style={styles.itemContainer}>
            
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>${item.price}</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeFromCart(index)}
            >
              <Text style={styles.deleteText}>Eliminar</Text>
            </TouchableOpacity>

          </View>
        )}

        ListEmptyComponent={
          <Text style={styles.emptyText}>Tu carrito está vacío</Text>
        }

        contentContainerStyle={styles.listContainer}
      />

      <Text style={styles.total}>Total: ${total}</Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => setCart([])}
      >
        <Text style={styles.buttonText}>Vaciar carrito</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    marginBottom: 18,
    textAlign: "center",
  },

  itemContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    padding: 15,
    alignItems: "center",
    justifyContent: "space-between", // 👈 separa
    elevation: 3,
  },

  itemInfo: {
    flex: 1,
  },

  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },

  itemPrice: {
    fontSize: 14,
    color: "#2ecc71",
    marginTop: 5,
  },

  deleteButton: {
    backgroundColor: "#e74c3c",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },

  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },

  emptyText: {
    fontSize: 16,
    color: "#777",
    textAlign: "center",
    marginTop: 40,
  },

  listContainer: {
    paddingBottom: 20,
  },

  total: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 14,
    color: "#111",
  },

  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});