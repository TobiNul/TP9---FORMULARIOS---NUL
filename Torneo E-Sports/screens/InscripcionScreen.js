import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

import CampoFormulario from "../components/CampoFormulario";
import styles from "/styles/styles";

export default function InscripcionScreen() {
  const [formulario, setFormulario] = useState({
    nombreEquipo: "",
    nombreCapitan: "",
    email: "",
    telefono: "",
    categoria: "",
  });

  const actualizarCampo = (campo, valor) => {
    setFormulario({
      ...formulario,
      [campo]: valor,
    });
  };

  const errores = {
    nombreEquipo:
      formulario.nombreEquipo.trim() === ""
        ? "Campo obligatorio"
        : formulario.nombreEquipo.length < 3 ||
          formulario.nombreEquipo.length > 20
        ? "Debe tener entre 3 y 20 caracteres"
        : "",

    nombreCapitan:
      formulario.nombreCapitan.trim() === ""
        ? "Campo obligatorio"
        : "",

    email:
      formulario.email.trim() === ""
        ? "Campo obligatorio"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.email)
        ? "Email inválido"
        : "",

    telefono:
      formulario.telefono.trim() === ""
        ? "Campo obligatorio"
        : !/^[0-9]+$/.test(formulario.telefono)
        ? "Solo números"
        : "",

    categoria:
      formulario.categoria === ""
        ? "Seleccioná una categoría"
        : "",
  };

  const formularioValido =
    Object.values(errores).every((e) => e === "");

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Text style={styles.titulo}>
        Inscripción al Torneo
      </Text>

      <CampoFormulario
        label="Nombre del Equipo"
        value={formulario.nombreEquipo}
        onChangeText={(t) =>
          actualizarCampo("nombreEquipo", t)
        }
        placeholder="Equipo"
        error={errores.nombreEquipo}
      />

      <CampoFormulario
        label="Nombre del Capitán"
        value={formulario.nombreCapitan}
        onChangeText={(t) =>
          actualizarCampo("nombreCapitan", t)
        }
        placeholder="Capitán"
        error={errores.nombreCapitan}
      />

      <CampoFormulario
        label="Email"
        value={formulario.email}
        keyboardType="email-address"
        onChangeText={(t) =>
          actualizarCampo("email", t)
        }
        placeholder="email@mail.com"
        error={errores.email}
      />

      <CampoFormulario
        label="Teléfono"
        value={formulario.telefono}
        keyboardType="phone-pad"
        onChangeText={(t) =>
          actualizarCampo("telefono", t)
        }
        placeholder="1122334455"
        error={errores.telefono}
      />

      <Text style={styles.label}>
        Categoría
      </Text>

      <View style={styles.botonesCategoria}>
        <TouchableOpacity
          style={[
            styles.botonCategoria,
            formulario.categoria === "Sub-16" &&
              styles.botonSeleccionado,
          ]}
          onPress={() =>
            actualizarCampo("categoria", "Sub-16")
          }
        >
          <Text>Sub-16</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botonCategoria,
            formulario.categoria === "Libre" &&
              styles.botonSeleccionado,
          ]}
          onPress={() =>
            actualizarCampo("categoria", "Libre")
          }
        >
          <Text>Libre</Text>
        </TouchableOpacity>
      </View>

      {errores.categoria !== "" && (
        <Text style={styles.error}>
          {errores.categoria}
        </Text>
      )}

      <TouchableOpacity
        disabled={!formularioValido}
        style={[
          styles.boton,
          !formularioValido &&
            styles.botonDeshabilitado,
        ]}
        onPress={() =>
          Alert.alert(
            "Inscripción",
            "Equipo registrado correctamente"
          )
        }
      >
        <Text style={styles.textoBoton}>
          Confirmar inscripción
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}