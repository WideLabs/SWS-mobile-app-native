import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Card, ProgressBar, Text } from "react-native-paper";
import Icon from "react-native-paper/src/components/Icon";

import { Context as orderContext } from "../context/orderContext";
import { Context as authContext } from "../context/authContext";
import { getTakt } from "../utils/utils";

export default function EndCard(props) {
  const { workTime } = props;
  const { state: orderState } = useContext(orderContext);
  const { state: authState } = useContext(authContext);

  return (
    <Card>
      <Card.Content>
        <View style={{ margin: 5 }}>
          <Text variant="titleMedium">
            ID Naročila: {orderState.id_customer_order}
          </Text>
          <Text variant="titleMedium">Pozicija: {orderState.order_no}</Text>
          <Text variant="titleMedium">
            Takt: {getTakt(Number(orderState.id_takt))}
          </Text>
          <Text variant="titleMedium">Izvajalec: {authState.name}</Text>
          <Text variant="titleMedium">Delovni čas: {workTime}</Text>

          <View style={{ marginVertical: 10 }}>
            {/*  <ProgressBar
              progress={orderState.piece_number / orderState.quantity}
              color={"orange"}
              style={{ height: 15 }}
            /> */}
            <Text
              style={{ textAlign: "center", marginTop: 10, fontWeight: "bold" }}
              variant="bodyLarge"
            >
              {orderState.piece_number} / {orderState.quantity} končan
            </Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}
