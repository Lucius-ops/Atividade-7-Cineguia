import { StyleSheet, Text, View } from "react-native";

const NOME_AUTOR = "Lúcius Erben"; 
const VERSAO = "1.0.0";
const DATA_VERSAO = "03/12/2026";

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>CineGuia</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Data da versão</Text>
        <Text style={styles.valor}>{DATA_VERSAO}</Text>

        <Text style={styles.label}>Número da versão</Text>
        <Text style={styles.valor}>{VERSAO}</Text>

        <Text style={styles.label}>Autor</Text>
        <Text style={styles.valor}>Made by {NOME_AUTOR}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 24 },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginVertical: 24,
  },
  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 20,
  },
  label: { fontSize: 13, color: "#94a3b8", marginTop: 12 },
  valor: { fontSize: 18, color: "#ffffff", fontWeight: "600" },
});
