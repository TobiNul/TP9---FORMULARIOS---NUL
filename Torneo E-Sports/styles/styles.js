import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  campo: {
    marginBottom: 15,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 10,
  },

  error: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
  },

  botonesCategoria: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  botonCategoria: {
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 8,
    padding: 15,
    width: "48%",
    alignItems: "center",
  },

  botonSeleccionado: {
    backgroundColor: "#4CAF50",
  },

  boton: {
    marginTop: 20,
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  botonDeshabilitado: {
    backgroundColor: "#BDBDBD",
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});