import createDataContext from "./createDataContext";

import { BASE_URL, PORT } from "@env";
import { Alert } from "react-native";

const authReducer = (state, action) => {
  switch (action.type) {
    case "signout":
      return { id_mobile_user: null, username: "", name: "" };
    case "signin":
      return {
        username: action.payload.username,
        id_mobile_user: action.payload.id_mobile_user,
        name: action.payload.name,
      };

    default:
      return state;
  }
};

const signin = (dispatch) => {
  return async ({ username, pin }) => {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username, pin: pin }),
    };

    // Do some API Request here
    const res = await fetch(
      `http://${BASE_URL}:${PORT}/users/login`,
      requestOptions
    );

    const data = await res.json();
    console.log(data);
    if (res.status === 401) {
      Alert.alert(
        "Napačen PIN",
        `Vnesli ste napačen PIN za uporabnika ${username}`,
        [{ text: "OK", onPress: () => console.log("OK Pressed") }]
      );

      dispatch({
        type: "signin",
        payload: {
          username: "",
          id_mobile_user: null,
          name: "",
        },
      });
    } else if (res.status !== 200) {
      alert("Prislo je do napake na strežniku.");

      dispatch({
        type: "signin",
        payload: {
          username: "",
          id_mobile_user: null,
          name: "",
        },
      });
    } else {
      dispatch({
        type: "signin",
        payload: {
          username: data.username,
          id_mobile_user: data.id_mobile_user,
          name: data.name,
        },
      });
    }
  };
};

const signout = (dispatch) => {
  return () => {
    dispatch({ type: "signout" });
  };
};

export const { Provider, Context } = createDataContext(
  authReducer,
  { signin, signout },
  { id_mobile_user: null, username: "", name: "" }
);
