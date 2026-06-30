import { StyleSheet } from "react-native";

export default StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    flexDirection: "row",
    margin: 10,
    padding: 12,
    backgroundColor: "#FFF",
    borderRadius: 12,
    elevation: 3,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 12,
  },

  bin: {
    width: 40,
    height: 40,
    borderRadius: 3,
    marginTop: 20,
    marginLeft: 10,
  },

  binAll: {
    width: 50,
    height: 50,
    borderRadius: 3,
    marginRight: 20,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    marginTop: 8,
    color: "green",
    fontWeight: "bold",
    fontSize: 18,
  },

  footer: {
    backgroundColor: "#FFF",
    padding: 20,
  },

  footerRow: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  
  total: {
    fontSize: 18,
  },

  totalPrice: {
    fontSize: 26,
    fontWeight: "bold",
    marginVertical: 10,
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    height:80
  },

  buttonDeleteAll: {
    backgroundColor: "#ff0000",
    padding: 30,
    borderRadius: 10,
    alignItems: "center",
    height: 80,
    marginRight: 20
  },

  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    alignItems: "center",
  },

  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 12,
    paddingHorizontal: 0
  },

  qtyButton: {
    fontSize: 30,
    width: 40,
    textAlign: "center"
  },

  qty: {
    fontSize: 20,
    width: 40,
    textAlign: "center"
  },

});