import React, { useContext, useState } from "react";
import { TouchableOpacity, StyleSheet, View, Text } from "react-native";

import Button from "../../components/Button";

import { Context as AuthContext } from "../../context/authContext";
import { Icon, Input } from "react-native-elements";
import { BASE_URL, PORT } from "@env";

export default function PinChangeScreen({ navigation }) {
  const { state, signout } = useContext(AuthContext);

  const [pin, setPin] = useState("");
  const [pin1, setPin1] = useState("");

  const handlePinChange = async () => {
    if (pin === pin1) {
      const requestOptions = {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: state.username, pin: pin }),
      };

      const response = await fetch(
        `http://${BASE_URL}:${PORT}/users/pin`,
        requestOptions
      );

      if (response.status === 200) {
        alert("Uspešna sprememba PIN");
        setPin("");
        setPin1("");
        navigation.goBack();
      } else {
        alert("Prislo je do napake na strezniku");
      }
    } else {
      alert("PIN kodi se ne ujemata");
    }
  };
  return (
    <View style={styles.background}>
      <View style={styles.container}>
        <Input
          placeholder="PIN"
          onChangeText={setPin}
          value={pin}
          style={{ color: "white", marginLeft: 10 }}
          keyboardType="numeric"
          leftIcon={
            <Icon name="key" type="font-awesome" size={24} color="white" />
          }
          secureTextEntry
        />
        <Input
          placeholder="Ponovi PIN"
          onChangeText={setPin1}
          value={pin1}
          style={{ color: "white", marginLeft: 10 }}
          keyboardType="numeric"
          leftIcon={
            <Icon name="key" type="font-awesome" size={24} color="white" />
          }
          secureTextEntry
        />
        <Button mode="contained" onPress={handlePinChange}>
          Spremeni PIN
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    backgroundColor: "rgba(24,21,21,1)",
  },
  maintext: {
    textAlign: "center",
    fontSize: 22,
    margin: 10,
    color: "white",
  },
  container: {
    flex: 1,
    padding: 20,
    width: "100%",
    maxWidth: 340,
    alignSelf: "center",
    alignItems: "center",
    //justifyContent: "center",
  },
});
