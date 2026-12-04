import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Inicio() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎬</Text>
      <Text style={styles.titulo}>Boas-vindas ao CineGuia!</Text>
      <Text style={styles.subtitulo}>
        Descubra e conheça seus filmes favoritos.
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/detalhes")}
      >
        <Text style={styles.botaoTexto}>Ver filme</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoSecundario]}
        onPress={() => router.push("/sobre")}
      >
        <Text style={styles.botaoTexto}>Sobre o app</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emoji: { fontSize: 72, marginBottom: 16 },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: "#cbd5e1",
    textAlign: "center",
    marginBottom: 32,
  },
  botao: {
    backgroundColor: "#e11d48",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginBottom: 12,
    width: 220,
    alignItems: "center",
  },
  botaoSecundario: { backgroundColor: "#334155" },
  botaoTexto: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});
