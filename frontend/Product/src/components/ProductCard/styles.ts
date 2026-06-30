import { StyleSheet } from "react-native";

export default StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 8,
    borderRadius: 12,
    padding: 12,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },
  
  name: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
  },

   
  item_code: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: "bold",
    color: "#2e7d32",
  },

  button: {
    marginTop: 12,
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});