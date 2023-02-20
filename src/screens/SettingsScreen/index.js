import React, { useContext, useState } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  View,
  ProgressViewIOSComponent,
} from "react-native";

import { Context as AuthContext } from "../../context/authContext";
import { Modal, Portal, Provider, Text } from "react-native-paper";
import Button from "../../components/Button";

export default function SettingsScreen({ navigation }) {
  const { state, signout } = useContext(AuthContext);

  const [visible, setVisible] = useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const containerStyle = {
    backgroundColor: "black",
    padding: 20,
    margin: 20,
  };
  return (
    <Provider>
      <View style={styles.background}>
        <View></View>
        <View style={styles.container}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate("Zamenjava PIN")}
          >
            Sprememba PIN kode
          </Button>

          <Portal>
            <Modal
              visible={visible}
              onDismiss={hideModal}
              contentContainerStyle={containerStyle}
            >
              <Text
                style={{ color: "white", textAlign: "center", fontSize: 18 }}
              >
                Ste prepričani da se želite odjaviti?
              </Text>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  margin: 10,
                }}
              >
                <View style={{ padding: 5 }}>
                  <Button mode="contained" onPress={() => signout()}>
                    Da
                  </Button>
                </View>
                <View style={{ padding: 5 }}>
                  <Button
                    mode="contained"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                    }}
                    onPress={() => hideModal()}
                  >
                    Ne
                  </Button>
                </View>
              </View>
            </Modal>
          </Portal>
          <Button mode="contained" onPress={showModal}>
            Odjava
          </Button>
        </View>
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    backgroundColor: "rgba(24,21,21,1)",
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
  button: { backgroundColor: "orange", margin: 10 },
});
