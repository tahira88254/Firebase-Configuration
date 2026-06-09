import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#E0F2F1"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#00695C",
    marginBottom: 20,
    textAlign: "center"
  },

  input: {
    borderWidth: 1,
    borderColor: "#009688",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: "#ffffff"
  },

  button: {
    backgroundColor: "#009688",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center"
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  },

  link: {
    marginTop: 15,
    color: "#00796B",
    textAlign: "center"
  },

  emailText: {
    fontSize: 18,
    marginVertical: 10,
    textAlign: "center",
    color: "#004D40"
  }
});