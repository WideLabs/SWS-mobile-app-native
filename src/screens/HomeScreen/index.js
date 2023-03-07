import React, { useState, useEffect, useContext } from "react";
import { Text, View, StyleSheet } from "react-native";

import Button from "../../components/Button";
import { BASE_URL, PORT } from "@env";
import { Context as AuthContext } from "../../context/authContext";
import { Context as OrderContext } from "../../context/orderContext";
import { getStatusString, getTakt } from "../../utils/utils";
import {
  GestureHandlerRootView,
  TouchableOpacity,
} from "react-native-gesture-handler";

import Scanner from "../../components/Scanner";
import { IconButton, MD3Colors, ProgressBar } from "react-native-paper";
import OrderCard from "../../components/orderCard";
import UnfinishedBlinds from "../../components/unfinishedBlinds";

export default function HomeScreen({ navigation }) {
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [orderStatus, setOrderStatus] = useState("");
  const [workOrderUser, setWorkOrderUser] = useState(null);
  const [workOrderUserName, setWorkOrderUserName] = useState("");
  const [completed, setCompleted] = useState(null);
  const [blinds, setBlinds] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(null);
  const [recentEvents, setRecentEvents] = useState(null);

  const [qrData, setQrData] = useState(null);

  const { state: authState } = useContext(AuthContext);

  const {
    state: orderState,
    add,
    addPieceNumber,
    remove,
    addBlindId,
  } = useContext(OrderContext);

  useEffect(() => {
    setIsScanning(false);
  }, []);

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

  const getRecentEvent = async () => {
    const res = await fetch(
      `http://${BASE_URL}:${PORT}/events/recent/user/${authState.id_mobile_user}`
    );

    const data = await res.json();

    console.log("data", data);

    setBlinds(data.blinds.rows);

    return data;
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
        `http://${BASE_URL}:${PORT}/orders/`,
        requestOptions
      );

      const data = await orderResponse.json();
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

  async function handleScannedData(data) {
    setLoading(true);
    setScannedData(data);
    setScanned(true);
    const obj = await JSON.parse(data);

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
    setCompleted(Number(dataB.totalFin));
    setQuantity(Number(obj.q));
    if (Number(dataB.totalFin) === Number(obj.q)) {
      setOrderStatus("finished");
      setLoading(false);

      alert(`Delovni nalog za to pozicijo je zaključen. Skenirajte nov nalog.`);
    } else {
      const id_blind = dataB.blinds[0].id_blind;
      const piece_number = dataB.blinds[0].piece_number;

      setOrderStatus("inProgress");
      addPieceNumber(piece_number);
      addBlindId(id_blind);
      setLoading(false);
    }
  }

  const handlePressCancel = () => {
    setScanned(false);
    remove();
  };

  const handlePressContinue = () => {
    navigation.navigate("Delovni nalog");
  };

  console.log("blinds", blinds);

  return (
    <View style={{ flex: 1 }}>
      {!scanned && (
        <View style={{ alignItems: "center" }}>
          {isScanning ? (
            <View style={{ marginTop: 100 }}>
              <Scanner onScan={handleScannedData} />
              <View style={{ marginTop: 50 }}>
                <Button
                  mode="contained"
                  style={styles.button}
                  onPress={onStopScanning}
                >
                  Zapri kamero
                </Button>
              </View>
            </View>
          ) : (
            <View style={{ display: "flex", flexDirection: "column" }}>
              <View style={{ marginTop: 40 }}>
                <Button
                  icon="camera"
                  mode="contained"
                  onPress={onStartScanning}
                  textColor="white"
                  fontSize="20px"
                >
                  Odpri kamero
                </Button>
              </View>
              {/*  {blinds && (
                <UnfinishedBlinds
                  recentEvents={blinds}
                  handlePressContinue={handlePressContinue}
                />
              )} */}
            </View>
          )}
        </View>
      )}

      {scanned && !loading && (
        <View style={{ justifyContent: "space-between", display: "flex" }}>
          <View style={{ marginHorizontal: 10 }}>
            <OrderCard
              completed={completed}
              quantity={quantity}
              handlePressCancel={handlePressCancel}
              handlePressContinue={handlePressContinue}
            />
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
