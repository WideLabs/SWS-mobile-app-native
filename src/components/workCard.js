import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Card, ProgressBar, Text } from "react-native-paper";
import Icon from "react-native-paper/src/components/Icon";

import { Context } from "../context/orderContext";
import { getTakt } from "../utils/utils";

import moment from "moment";

export default function WorkCard(props) {
  const { startTime } = props;
  const { state: orderState } = useContext(Context);

  var slLocale = require("moment/locale/sl");
  moment.updateLocale("sl", slLocale);

  return (
    <Card>
      <Card.Content>
        <View style={{ margin: 5 }}>
          <Text variant="titleMedium">
            ID Naročila: {orderState.id_customer_order}
          </Text>
          <Text variant="titleMedium">ID Pozicije: {orderState.order_no}</Text>
          <Text variant="titleMedium">
            Takt: {getTakt(Number(orderState.id_takt))}
          </Text>
          <Text variant="titleMedium">
            Količina: {orderState.piece_number}/{orderState.quantity} kom.
          </Text>
          <Text variant="titleMedium">
            Začetek dela: {moment(startTime).format("HH:mm DD.MM")}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}
