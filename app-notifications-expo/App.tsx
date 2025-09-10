import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button, View, Text, StyleSheet, Image } from "react-native";
import NotificationsScreen from "./NotificationScreen"; 
import Logo from "./assets/logo.png";

type RootStackParamList = {
  Home: undefined;
  Notifications: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
        <Image source={Logo} style={{ width: 300, height: 300, marginBottom: 80 }} />
      <Text style={styles.title}>🏠 Tela Inicial</Text>
      <View style={styles.btn}>
        <Button
          title="Ir para Notificações"
          color="#fff"
          onPress={() => navigation.navigate("Notifications")}
        />
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{ title: "Notificações" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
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
    backgroundColor: "#EF4136",
  },
});
