import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text } from "react-native";

const FILME = {
  titulo: "Barbie O Quebra-Nozes (2001)",
  imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUubAoOqfBKD2P16sR1bouLChNKnsp_tMQ5qUzvWfEgGou4lt1AI0vOQIo&s=10",
  resumo:
    "Na véspera de Natal, Clara (a Barbie) ganha um quebra-nozes de presente de seu padrinho, Drosselmeyer. À noite, o brinquedo ganha vida e a leva a uma aventura. Ela encolhe e vai parar em um reino mágico, onde descobre que o Quebra-Nozes é, na verdade, um príncipe enfeitiçado. " +
    "Junto com ele, Clara enfrenta o malvado Rei dos Ratos, que quer dominar o reino. Para vencê-lo, ela precisa de coragem e de confiança nos amigos. No final, o feitiço é desfeito e a paz volta ao reino. Clara acorda em casa e fica na dúvida se tudo aquilo foi um sonho. " +
    "A história fala de coragem, amizade e acreditar em si mesma, com a música do balé como trilha sonora. " +
    "Filme dirigido por Owen Hurley, com animação do estúdio canadense Mainframe Entertainment.",
};

export default function Detalhes() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: FILME.imagem }}
        style={styles.imagem}
        contentFit="cover"
      />
      <Text style={styles.titulo}>{FILME.titulo}</Text>
      <Text style={styles.resumo}>{FILME.resumo}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  imagem: {
    width: 260,
    height: 390,
    borderRadius: 12,
    backgroundColor: "#1e293b",
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 12,
    textAlign: "center",
  },
  resumo: {
    fontSize: 16,
    color: "#cbd5e1",
    lineHeight: 24,
    textAlign: "justify",
  },
});
