import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from "react-native";

import { Context as OrderContext } from "../../context/orderContext";

import { BASE_URL, PORT } from "@env";
import { getTakt } from "../../utils/utils";
import { List } from "react-native-paper";
import Button from "../../components/Button";
import moment from "moment";
import "moment/min/moment-with-locales";
export default function EndWorkTimeScreen({ navigation, route }) {
  const [workTime, setWorkTime] = useState("");
  const [events, setEvents] = useState([]);
  const [name, setName] = useState("");

  const { state: orderState, remove } = useContext(OrderContext);

  useEffect(() => {
    getAllData();
  }, []);

  var slLocale = require("moment/locale/sl");
  moment.updateLocale("sl", slLocale);

  const getAllData = async () => {
    const id_user = await getWorkTime();

    await getUserData(id_user);
  };

  const getWorkTime = async () => {
    try {
      const response = await fetch(
        `http://${BASE_URL}:${PORT}/events/query/all/time?id_blind=${orderState.id_blind}`
      );

      const data = await response.json();

      setWorkTime(data.total_elapsed_time_str);
      setEvents(data.results);

      return data.results[0].id_mobile_user;
    } catch (err) {
      console.log(err);
    }
  };

  const getUserData = async (id) => {
    console.log("halo");
    try {
      const response = await fetch(`http://${BASE_URL}:${PORT}/users/${id}`);

      const data = await response.json();

      console.log("data", data);

      setName(data.name);
    } catch (err) {
      console.log(err);
    }
  };

  console.log("name", name);

  return (
    <View style={styles.background}>
      <View style={styles.textcontainer}>
        <Text style={styles.text}>
          <Text style={styles.maintext}>ID Naročila:</Text>{" "}
          {orderState.id_customer_order}
        </Text>
        <Text style={styles.text}>
          <Text style={styles.maintext}>ID Pozicije:</Text>{" "}
          {orderState.order_no}
        </Text>
        <Text style={styles.text}>
          <Text style={styles.maintext}>Takt:</Text>{" "}
          {getTakt(Number(orderState.id_takt))}
        </Text>
        <Text style={styles.text}>
          <Text style={styles.maintext}>Izvajalec:</Text> {name}
        </Text>
        <Text style={styles.text}>
          <Text style={styles.maintext}>Delovni čas:</Text> {workTime}
        </Text>
        <SafeAreaView style={styles.safeContainer}>
          <ScrollView style={styles.scrollView}>
            {events &&
              events.map((e) => {
                return (
                  <List.Item
                    title={`${e.action}`}
                    description={`${moment(e.time).format("LLL")}`}
                    key={e.id_timed_event}
                    left={(props) => (
                      <View style={styles.idContainer}>
                        <Text style={styles.idText}>{e.id_timed_event}</Text>
                      </View>
                    )}
                  />
                );
              })}
          </ScrollView>
        </SafeAreaView>
        <Button
          mode="contained"
          style={{ justifyContent: "flex-end" }}
          onPress={() => {
            remove();
            navigation.navigate("Skeniranje naloga");
          }}
        >
          Domov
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
  safeContainer: {
    marginTop: 40,
    maxHeight: 300,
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
    padding: 20,
  },
  buttoncontainer: {
    display: "flex",
    flexDirection: "row",
  },
  start: {
    backgroundColor: "green",
    paddingHorizontal: 10,
    paddingVertical: 5,
    margin: 5,
  },
  stop: {
    backgroundColor: "red",
    paddingHorizontal: 10,
    paddingVertical: 5,
    margin: 5,
  },
  buttontext: {
    color: "white",
    fontWeight: "bold",
  },

  scrollView: {
    backgroundColor: "gray",
    marginHorizontal: 10,
  },
  idText: {
    fontWeight: "bold",
    fontSize: 18,
  },
  idContainer: {
    display: "flex",
    justifyContent: "center",
    marginHorizontal: 10,
  },
});
