import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Card, ProgressBar, Text } from "react-native-paper";
import Icon from "react-native-paper/src/components/Icon";

import { Context } from "../context/orderContext";
import { getTakt } from "../utils/utils";

export default function OrderCard(props) {
  const { completed, handlePressCancel, handlePressContinue, quantity } = props;
  const { state: orderState } = useContext(Context);

  return (
    <Card>
      <Card.Content>
        <View style={{ margin: 10 }}>
          <Text variant="titleMedium">
            ID Naročila: {orderState.id_customer_order}
          </Text>
          <Text variant="titleMedium">ID Pozicije: {orderState.order_no}</Text>
          <Text variant="titleMedium">
            Takt: {getTakt(Number(orderState.id_takt))}
          </Text>
          <Text variant="titleMedium">
            Skupno kosov: {orderState.quantity} kom.
          </Text>

          <View style={{ marginVertical: 50 }}>
            <ProgressBar
              progress={completed / quantity}
              color={"orange"}
              style={{ height: 15 }}
            />
            <Text
              style={{ textAlign: "center", marginTop: 10, fontWeight: "bold" }}
              variant="bodyLarge"
            >
              {completed} / {quantity}
            </Text>
          </View>
        </View>
      </Card.Content>
      <Card.Actions>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            flex: 1,
            marginHorizontal: 10,
            marginVertical: 10,
          }}
        >
          <Button
            mode="outlined"
            textColor="orange"
            onPress={handlePressCancel}
          >
            Ponovno skeniraj
          </Button>

          {completed / quantity != 1 ? (
            <Button
              mode="contained"
              buttonColor="orange"
              onPress={handlePressContinue}
            >
              Nadaljuj
            </Button>
          ) : (
            <></>
          )}
        </View>
      </Card.Actions>
    </Card>
  );
}
