import React from "react";
import { View, Text, TextInput } from "react-native";
import styles from "/styles/styles";

export default function CampoFormulario({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  error,
}) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />

      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}
    </View>
  );
}