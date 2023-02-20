import React, { useState, useContext, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Input } from "react-native-elements";
import { Context as AuthContext } from "../../context/authContext";
import Logo from "../../components/Logo";
import Button from "../../components/Button";
import { BASE_URL, PORT } from "@env";
import { theme } from "../../core/Theme";
import { SelectList } from "react-native-dropdown-select-list";

import Icon from "react-native-vector-icons/MaterialIcons";

const Signin = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [users, setUsers] = useState([]);
  const { state, signin } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const response = await fetch(`http://${BASE_URL}:${PORT}/users`);

      const data = await response.json();

      const newArray = data.map((obj) => {
        return { key: obj.username, value: obj.value };
      });

      setUsers(newArray);
    } catch (err) {
      console.log(err);
    }
  };

  console.log(username);
  console.log(pin);

  return (
    <View style={styles.master}>
      <View style={{ display: "flex", alignItems: "center" }}>
        <Logo />
      </View>

      {/* <Input
        placeholder="Ime"
        onChangeText={setUsername}
        value={username}
        style={{ color: "white", marginLeft: 10 }}
      /> */}
      <SelectList
        setSelected={(val) => setUsername(val)}
        data={users}
        placeholder="Izberi uporabnika"
        save="username"
      />
      <View style={{ marginTop: 10 }}>
        <Input
          placeholder="PIN"
          onChangeText={setPin}
          value={pin}
          style={{ color: "white", marginLeft: 10 }}
          keyboardType="numeric"
          secureTextEntry
          leftIcon={<Icon name="vpn-key" size={30} color="#ffffff" />}
        />
      </View>
      <Button
        title="Login"
        type="contained"
        onPress={() => {
          signin({ username, pin });
        }}
      >
        <Text style={{ color: "black", fontSize: 22, fontWeight: "bold" }}>
          VPIS
        </Text>
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  master: {
    padding: 16,
    flex: 1,
    alignItems: "stretch",
    justifyContent: "center",
    display: "flex",
  },
  header: {
    fontSize: 32,
    marginBottom: 18,
    alignSelf: "center",
  },
  text: {
    fontSize: 16,
    marginTop: 16,
  },
  link: {
    flexDirection: "row",
    justifyContent: "center",
  },
});

const pickerSelectStyles = StyleSheet.create({
  //TODO: IOS Nism delal
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 4,
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
  inputAndroid: {
    width: "100%",
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    borderRadius: 4,
    color: "white",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
});

export default Signin;
