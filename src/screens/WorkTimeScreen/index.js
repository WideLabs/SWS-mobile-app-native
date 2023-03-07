import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, View, Text } from "react-native";

import { Context as AuthContext } from "../../context/authContext";
import { Context as OrderContext } from "../../context/orderContext";

import {
  Button as PaperButton,
  IconButton,
  Modal,
  Portal,
  Colors,
} from "react-native-paper";
import { BASE_URL, PORT } from "@env";
import { getStatusString, getTakt } from "../../utils/utils";
import Button from "../../components/Button";
import WorkCard from "../../components/workCard";

export default function WorkTimeScreen({ navigation, route }) {
  const { state: authState } = useContext(AuthContext);
  const { state: orderState } = useContext(OrderContext);

  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [status, setStatus] = useState("");

  const [visible, setVisible] = useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const containerStyle = {
    backgroundColor: "black",
    padding: 20,
    margin: 20,
  };

  /*  useEffect(() => {
    getStatus();
  }, []);

  const getStatus = async () => {
    try {
      const responseStatus = await fetch(
        `http://${BASE_URL}:${PORT}/events/blind/status/${orderState.id_blind}`
      );

      const data = await responseStatus.json();

      console.log(data);
      if (data.lastAction === "START") {
        setIsRunning(true);
      }
    } catch (err) {
      console.log(err);
    }
  }; */

  const handleStart = async () => {
    console.log("START");
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id_customer_order: orderState.id_customer_order,
        id_column_order: orderState.id_column_order,
        id_takt: orderState.id_takt,
        action: "start",
        id_mobile_user: authState.id_mobile_user,
        quantity: orderState.quantity,
        id_blind: orderState.id_blind,
        order_no: orderState.order_no,
      }),
    };

    const res = await fetch(
      `http://${BASE_URL}:${PORT}/events/`,
      requestOptions
    );
    console.log("res status", res.status);
    if (res.status !== 200) {
      return;
    } else {
      setIsRunning(true);
    }
    const data = await res.json();

    if (data.new_start) setStartTime(data.at);
  };

  const handleStop = async () => {
    console.log("STOP");
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id_customer_order: orderState.id_customer_order,
        id_column_order: orderState.id_column_order,
        id_takt: orderState.id_takt,
        action: "finish",
        id_mobile_user: authState.id_mobile_user,
        quantity: orderState.quantity,
        id_blind: orderState.id_blind,
        order_no: orderState.order_no,
      }),
    };

    const res = await fetch(
      `http://${BASE_URL}:${PORT}/events/`,
      requestOptions
    );

    const data = await res.json();

    setIsRunning(false);

    navigation.reset({
      index: 2,
      routes: [{ name: "Zaključi nalog" }],
    });
  };

  const handlePause = async () => {
    console.log("PAUSE");
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id_customer_order: orderState.id_customer_order,
        id_column_order: orderState.id_column_order,
        id_takt: orderState.id_takt,
        action: "pause",
        id_mobile_user: authState.id_mobile_user,
        quantity: orderState.quantity,
        id_blind: orderState.id_blind,
        order_no: orderState.order_no,
      }),
    };

    const res = await fetch(
      `http://${BASE_URL}:${PORT}/events/`,
      requestOptions
    );

    console.log("res status pause", res.status);
    console.log("res pause data", res);

    const data = await res.json();

    console.log(data);
    if (res.status !== 200) {
      return;
    } else {
      setIsRunning(false);
    }
  };

  return (
    <View style={styles.background}>
      <View style={styles.textcontainer}>
        <WorkCard startTime={startTime} />
      </View>
      <View style={styles.container}>
        {status !== "finished" && (
          <>
            <View style={styles.buttoncontainer}>
              {!isRunning ? (
                <IconButton
                  icon="play"
                  size={80}
                  mode="contained"
                  backgroundColor="green"
                  iconColor={"white"}
                  onPress={handleStart}
                />
              ) : (
                <>
                  <IconButton
                    icon="pause"
                    size={80}
                    mode="contained"
                    backgroundColor="orange"
                    iconColor={"white"}
                    onPress={handlePause}
                  />
                </>
              )}
            </View>
          </>
        )}
      </View>
      <View
        style={{
          justifyContent: "flex-end",
          display: "flex",
          paddingHorizontal: 20,
          paddingBottom: 10,
        }}
      >
        {isRunning ? (
          <>
            <Portal>
              <Modal
                visible={visible}
                onDismiss={hideModal}
                contentContainerStyle={containerStyle}
              >
                <Text
                  style={{ color: "white", textAlign: "center", fontSize: 18 }}
                >
                  Ste prepričani da želite zaključiti nalog?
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
                    <Button mode="contained" onPress={handleStop}>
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
            <PaperButton style={styles.stop} onPress={showModal}>
              <Text style={styles.buttontext}>Zaključi</Text>
            </PaperButton>
          </>
        ) : (
          <PaperButton
            style={styles.stopDisabled}
            onPress={() => alert("Pavziranega naloga ne morete zaključiti")}
          >
            <Text style={styles.buttontext}>Zaključi</Text>
          </PaperButton>
        )}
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
  container: {
    flex: 1,
    padding: 20,
    width: "100%",
    maxWidth: 340,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    marginTop: 5,
    fontSize: 16,
  },
  timer: {
    color: "white",
    fontSize: 36,
    margin: 16,
  },
  maintext: {
    color: "white",
    fontSize: 18,

    fontWeight: "bold",
  },
  textcontainer: {
    padding: 10,
  },
  buttoncontainer: {
    display: "flex",
    flexDirection: "row",
  },
  start: {
    backgroundColor: "green",
    paddingHorizontal: 20,
    paddingVertical: 10,
    margin: 10,
  },
  pause: {
    backgroundColor: "orange",
    paddingHorizontal: 20,
    paddingVertical: 10,
    margin: 10,
  },
  buttontext: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  stop: {
    backgroundColor: "red",
    paddingHorizontal: 10,
    paddingVertical: 5,
    margin: 5,
  },
  stopDisabled: {
    backgroundColor: "gray",
    paddingHorizontal: 10,
    paddingVertical: 5,
    margin: 5,
  },
});
