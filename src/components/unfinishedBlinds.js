import React, { useContext } from "react";
import { StyleSheet, View, Dimensions } from "react-native";
import { Avatar, Button, Card, ProgressBar, Text } from "react-native-paper";
import Icon from "react-native-paper/src/components/Icon";

import { Context } from "../context/orderContext";
import { getTakt } from "../utils/utils";

import moment from "moment";
import Carousel from "react-native-reanimated-carousel";

export default function UnfinishedBlinds(props) {
  const { recentEvents, handlePressContinue } = props;
  const {
    state: orderState,
    add,
    addPieceNumber,
    addBlindId,
  } = useContext(Context);

  console.log("ssfdf", recentEvents);

  var slLocale = require("moment/locale/sl");
  moment.updateLocale("sl", slLocale);

  const width = Dimensions.get("window").width;

  const LeftContent = (props) => (
    <Avatar.Icon
      {...props}
      icon="alert-box"
      style={{ backgroundColor: "transparent" }}
      color="yellow"
      size={40}
    />
  );

  const handlePress = (item) => {
    add({
      id_customer_order: item.id_customer_order,
      id_column_order: item.id_column_order,
      id_takt: item.id_takt,
      order_no: item.order_no,
      quantity: item.quantity,
    });

    addPieceNumber(item.piece_number);
    addBlindId(item.id_blind);
    handlePressContinue();
  };

  return (
    <View style={{ flex: 1, marginTop: 50 }}>
      <Carousel
        loop
        width={width}
        height={width / 2}
        data={recentEvents}
        autoPlay={false}
        scrollAnimationDuration={1200}
        renderItem={({ item, index }) => {
          return (
            <View
              style={{
                flex: 1,
                marginHorizontal: 10,

                justifyContent: "center",
              }}
            >
              <Card>
                <Card.Title
                  title={`Št. ${item.id_blind}`}
                  subtitle={`Naročilo ${item.id_customer_order} `}
                  left={LeftContent}
                />
                <Card.Content></Card.Content>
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
                      onPress={() => handlePress(item)}
                    >
                      Nadaljuj
                    </Button>
                  </View>
                </Card.Actions>
              </Card>
            </View>
          );
        }}
      />
    </View>
  );
}
