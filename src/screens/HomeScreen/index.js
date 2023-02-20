import React, { useState, useEffect, useContext } from "react";
import { Text, View, StyleSheet } from "react-native";

import Button from "../../components/Button";
import { BASE_URL, PORT } from "@env";
import { Context as AuthContext } from "../../context/authContext";
import { Context as OrderContext } from "../../context/orderContext";
import { getStatusString, getTakt } from "../../utils/utils";
import { TouchableOpacity } from "react-native-gesture-handler";

import Scanner from "../../components/Scanner";

export default function HomeScreen({ navigation }) {
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [orderStatus, setOrderStatus] = useState("");
  const [workOrderUser, setWorkOrderUser] = useState(null);
  const [workOrderUserName, setWorkOrderUserName] = useState("");
  const [completed, setCompleted] = useState(null);
  const [blinds, setBlinds] = useState(null);

  const [qrData, setQrData] = useState(null);

  const { state: authState } = useContext(AuthContext);

  const {
    state: orderState,
    add,
    addPieceNumber,
    remove,
  } = useContext(OrderContext);

  useEffect(() => {
    setIsScanning(false);
  }, [navigation]);

  const getStatusAndBlinds = async ({ id_column_order, id_takt }) => {
    try {
      const responseBlinds = await fetch(
        `http://${BASE_URL}:${PORT}/orders/blinds?id_column_order=${id_column_order}&id_takt=${id_takt}`
      );

      const dataBlinds = await responseBlinds.json();

      return dataBlinds;
    } catch (err) {
      console.log(err);
    }
  };

  const addNewOrderDb = async ({
    id_column_order,
    id_customer_order,
    id_takt,
    quantity,
    order_no,
  }) => {
    try {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_column_order,
          id_customer_order,
          id_takt,
          quantity,
          order_no,
        }),
      };
      const orderResponse = await fetch(
        "http://${BASE_URL}:${PORT}/orders/",
        requestOptions
      );

      console.log(orderResponse);
      const data = await orderResponse.json();
      console.log(data);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  const onStartScanning = () => {
    setIsScanning(true);
  };
  const onStopScanning = () => {
    setIsScanning(false);
  };

  console.log("order state", orderState);

  async function handleScannedData(data) {
    setScannedData(data);
    setScanned(true);
    const obj = await JSON.parse(data);

    console.log("halooo", obj);

    await add({
      id_customer_order: obj.id,
      id_column_order: obj.sid,
      id_takt: obj.t,
      order_no: obj.o,
      quantity: obj.q,
    });

    await addNewOrderDb({
      id_customer_order: obj.id,
      id_column_order: obj.sid,
      id_takt: obj.t,
      order_no: obj.o,
      quantity: obj.q,
    });

    const dataB = await getStatusAndBlinds({
      id_column_order: obj.sid,
      id_takt: obj.t,
    });
    setCompleted(dataB.totalFin);
    if (Number(dataB.totalFin) === Number(obj.q)) {
      setOrderStatus("finished");
      alert(`Delovni nalog za to pozicijo je zaključen. Skenirajte nov nalog.`);
    } else {
      const id_blind = dataB.blinds[0].id_blind;

      setOrderStatus("inProgress");
      addPieceNumber(id_blind);
    }
  }

  return (
    <View>
      {!scanned && (
        <View style={{ alignItems: "center" }}>
          {isScanning ? (
            <View style={{ marginTop: 100 }}>
              <Scanner onScan={handleScannedData} />
              <View style={{ marginTop: 100 }}>
                <Button
                  mode="contained"
                  style={styles.button}
                  onPress={onStopScanning}
                >
                  Stop
                </Button>
              </View>
            </View>
          ) : (
            <View style={{ marginTop: 100 }}>
              <Button
                mode="contained"
                style={styles.button}
                onPress={onStartScanning}
              >
                Skeniraj
              </Button>
            </View>
          )}
        </View>
      )}

      {scanned && (
        <View style={{ justifyContent: "space-between", display: "flex" }}>
          <View styles={styles.textContainer}>
            <Text style={styles.text}>
              <Text style={styles.maintext}>ID Naročila:</Text>{" "}
              {orderState.id_customer_order}
            </Text>
            <Text style={styles.text}>
              <Text style={styles.maintext}>ID Pozicije:</Text>{" "}
              {orderState.order_no}
            </Text>
            <Text style={styles.text}>
              <Text style={styles.maintext}>Število kosov:</Text>{" "}
              {orderState.quantity}
            </Text>
            <Text style={styles.text}>
              <Text style={styles.maintext}>Število končanih kosov:</Text>{" "}
              {completed}
            </Text>
            <Text style={styles.text}>
              <Text style={styles.maintext}>Takt:</Text>{" "}
              {getTakt(Number(orderState.id_takt))}
            </Text>
            <Text style={styles.text}>
              <Text style={styles.maintext}>Status:</Text>{" "}
              {getStatusString(orderStatus)}
            </Text>
          </View>
          <View style={styles.buttonsContainer}>
            <Button
              onPress={() => {
                setScanned(false);
                remove();
              }}
              mode="outlined"
              style={styles.button}
            >
              Ponovno skeniraj
            </Button>
            {orderStatus === "finished" ? (
              <></>
            ) : (
              <Button
                mode="contained"
                onPress={() => navigation.navigate("Delovni nalog")}
                style={styles.button}
              >
                Nadaljuj
              </Button>
            )}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    margin: 10,
  },
  barcodeContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  maintext: {
    color: "white",
    fontSize: 18,

    fontWeight: "bold",
  },
  text: {
    color: "white",

    fontSize: 18,
  },
  barcodebox: {
    alignItems: "center",
    justifyContent: "center",
    height: 300,
    width: 300,
    overflow: "hidden",
    borderRadius: 30,
    marginTop: 30,
  },
  button: {
    width: 300,
    fontSize: 20,
    color: "white",
  },
  buttonsContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  textContainer: {
    padding: 20,
  },
});
