import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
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

export default function NotificationScreen() {
  const [mensagem, setMensagem] = useState("");
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Notificação recebida:", notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("Resposta da notificação:", response);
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

  async function agendar3Min() {
    if (!mensagem.trim()) {
      Alert.alert("Atenção", "Digite uma mensagem personalizada!");
      return;
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⏰ Lembrete Automático",
        body: mensagem,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 180,
        repeats: true,
      },
    });

    Alert.alert(
      "✅ Notificações agendadas",
      "Serão disparadas a cada 3 minutos."
    );
  }

  async function cancelarAgendadas() {
    await Notifications.cancelAllScheduledNotificationsAsync();
    Alert.alert(
      "🛑 Notificações canceladas",
      "Todas as notificações foram removidas."
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Image
        source={Logo}
        style={{ width: 200, height: 200, marginBottom: 40 }}
      />

      <Text style={styles.title}>🔔 Lembretes Automáticos</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Digite sua mensagem personalizada"
          value={mensagem}
          onChangeText={setMensagem}
        />
      </View>

      <View style={styles.btn}>
        <Button
          title="Agendar (3 em 3 min)"
          color="#fff"
          onPress={agendar3Min}
        />
      </View>

      <View style={styles.btn}>
        <Button
          title="Cancelar agendadas"
          color="#fff"
          onPress={cancelarAgendadas}
        />
      </View>
    </KeyboardAvoidingView>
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
    textAlign: "center",
  },
  inputContainer: {
    width: "80%",
    marginBottom: 15,
    borderColor: "#EF4136",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 9,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  btn: {
    width: "80%",
    marginVertical: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#EF4136",
  },
});
