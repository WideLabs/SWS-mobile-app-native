import React, { useState, useEffect } from "react";
import { Text, View } from "react-native";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./src/screens/HomeScreen";

import Ionicons from "react-native-vector-icons/Ionicons";

import SettingsScreen from "./src/screens/SettingsScreen";
//import WorkTimeStackScreen from "./src/components/WorkTimeStackScreen";
import { createStackNavigator } from "@react-navigation/stack";

import WorkTimeScreen from "./src/screens/WorkTimeScreen";
import Signin from "./src/screens/LoginScreen/index";
import { Provider as PaperProvider } from "react-native-paper";
import { Provider as AuthProvider } from "./src/context/authContext";
import { Provider as OrderProvider } from "./src/context/orderContext";
import { Context as AuthContext } from "./src/context/authContext";
import EndWorkTimeScreen from "./src/screens/EndWorkTimeScreen";
import PinChangeScreen from "./src/screens/PinChangeScreen";

const Tab = createBottomTabNavigator();

const navTheme = {
  //...DefaultTheme,
  dark: true,
  colors: {
    //...DefaultTheme.colors,
    primary: "rgb(252,136,32)",
    background: "rgba(24,21,21,1)",
    text: "rgb(255,255,255)",
  },
};

const WorkTimeStack = createStackNavigator();
const AuthStack = createStackNavigator();
const SettingsStack = createStackNavigator();

function WorkTimeFlow() {
  return (
    <WorkTimeStack.Navigator
    // screenOptions={{
    //   headerShown: false,
    // }}
    >
      <WorkTimeStack.Screen
        name="Skeniranje naloga"
        component={HomeScreen}
        options={{ headerLeft: null, gestureEnabled: false }}
      />
      <WorkTimeStack.Screen
        name="Delovni nalog"
        component={WorkTimeScreen}
        options={{ headerLeft: null, gestureEnabled: false }}
      />
      <WorkTimeStack.Screen
        name="Zaključi nalog"
        component={EndWorkTimeScreen}
        options={{ headerLeft: null, gestureEnabled: false }}
      />
    </WorkTimeStack.Navigator>
  );
}

function AuthFlow() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        options={{ headerShown: false }}
        name="Signin"
        component={Signin}
      />
    </AuthStack.Navigator>
  );
}

function SettingsFlow() {
  return (
    <SettingsStack.Navigator>
      <AuthStack.Screen name="Splošne nastavitve" component={SettingsScreen} />
      <AuthStack.Screen name="Zamenjava PIN" component={PinChangeScreen} />
    </SettingsStack.Navigator>
  );
}

function HomeFlow() {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  useEffect(() => {
    console.log("Active tab index changed:", activeTabIndex);
    // Perform any state updates or side effects you need here
  }, [activeTabIndex]);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Nastavitve") {
            iconName = "ios-settings-outline";
          } else if (route.name === "Delovni čas") {
            iconName = "time-outline";
          }

          // You can return any component that you like here!
          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
              style={{ paddingTop: 4 }}
            />
          );
        },
        tabBarStyle: {
          backgroundColor: "rgba(24,21,21,1)",
        },
        tabBarLabelStyle: {
          marginBottom: 4, // add a margin bottom to the label
        },
      })}
      onTabPress={({ index }) => {
        setActiveTabIndex(index);
      }}
    >
      <Tab.Screen
        name="Delovni čas"
        component={WorkTimeFlow}
        options={{ headerShown: false }}
      />

      <Tab.Screen
        name="Nastavitve"
        component={SettingsFlow}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}

const Stack = createStackNavigator();
function App() {
  const { state } = React.useContext(AuthContext);

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        {state.id_mobile_user === null ? (
          <>
            <Stack.Screen
              options={{ headerShown: false }}
              name="Auth"
              component={AuthFlow}
            />
          </>
        ) : (
          <Stack.Screen
            options={{ headerShown: false }}
            name="Home"
            component={HomeFlow}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default () => {
  return (
    <AuthProvider>
      <OrderProvider>
        <PaperProvider>
          <App />
        </PaperProvider>
      </OrderProvider>
    </AuthProvider>
  );
};
