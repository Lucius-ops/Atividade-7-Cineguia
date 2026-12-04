import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#0f172a" },
        headerTintColor: "#ffffff",
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: "#0f172a" },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Início", headerShown: false  }} />
      <Stack.Screen name="detalhes" options={{ title: "Detalhes", headerShown: false }} />
      <Stack.Screen name="sobre" options={{ title: "Sobre", headerShown: false }} />
    </Stack>
  );
}
