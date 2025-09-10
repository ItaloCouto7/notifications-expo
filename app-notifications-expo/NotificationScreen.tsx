import React, { useEffect, useRef } from "react";
import { Button, View, Text, StyleSheet, Image } from "react-native";
import * as Notifications from "expo-notifications";
import Logo from "./assets/logo.png";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true, 
    shouldShowList: true,  
  }),
});


export default function App() {
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("📩 Notificação recebida:", notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("👉 Resposta da notificação:", response);
      });

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(
          notificationListener.current
        );
      }
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  async function enviarAgora() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🚀 Lembrete",
        body: "Esta é uma notificação enviada agora!",
      },
      trigger: null,
    });
  }

  async function agendar5s() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⏱ Agendada",
        body: "Disparada após 5 segundos!",
      },
      trigger: {
    type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
    seconds: 5,
    repeats: false,
  },
    });
  }

  async function cancelarAgendadas() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

return (
  <View style={styles.container}>
    <Image source={Logo} style={{width: 300, height: 300, marginBottom: 80}}/>
    <Text style={styles.title}>📱 App Notificações (Expo + TS)</Text>

    <View style={styles.btn}>
      <Button title="Enviar agora" color={"#fff"} onPress={enviarAgora} />
    </View>

    <View style={styles.btn}>
      <Button title="Agendar (5s)" color={"#fff"} onPress={agendar5s} />
    </View>

    <View style={styles.btn}>
      <Button title="Cancelar agendadas" color={"#fff"} onPress={cancelarAgendadas} />
    </View>
  </View>
);
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 25,
  },
  btn: {
    width: "80%",
    marginVertical: 8,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    color: "#fff",
    backgroundColor: "#EF4136",
  },
});

