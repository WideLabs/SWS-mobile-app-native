import * as React from "react";

import { StyleSheet, Text, View } from "react-native";
import { IconButton } from "react-native-paper";
import { useCameraDevices } from "react-native-vision-camera";
import { Camera, FrameProcessorPlugin } from "react-native-vision-camera";

import { useScanBarcodes, BarcodeFormat } from "vision-camera-code-scanner";
import Button from "./Button";

export default function Scanner({ onScan }) {
  const [hasPermission, setHasPermission] = React.useState(true);
  const [isScanning, setIsScanning] = React.useState(false);
  const devices = useCameraDevices();
  const device = devices.back;

  const [frameProcessor, barcodes] = useScanBarcodes([BarcodeFormat.QR_CODE], {
    checkInverted: true,
  });

  React.useEffect(() => {
    async function requestCameraPermission() {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === "authorized");
    }

    requestCameraPermission();
  }, []);

  React.useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === "authorized");
    })();
  }, []);

  React.useEffect(() => {
    if (barcodes.length > 0 && isScanning) {
      onScan(barcodes[0].displayValue);
    }
  }, [barcodes, onScan]);

  const handlePress = () => {
    setIsScanning(!isScanning);
  };

  return (
    device != null &&
    hasPermission && (
      <>
        <Camera
          style={styles.camera}
          device={device}
          isActive={true}
          frameProcessor={frameProcessor}
          frameProcessorFps={2}
        />
        <View style={{ marginTop: 20, alignItems: "center" }}>
          <IconButton
            icon="camera"
            iconColor={!isScanning ? "orange" : "green"}
            size={40}
            mode="outlined"
            onPress={handlePress}
          />
        </View>
      </>
    )
  );
}

const styles = StyleSheet.create({
  barcodeTextURL: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  camera: {
    height: 250,
    width: 250,
    alignSelf: "center",
  },
  button: {
    width: 150,
    fontSize: 16,
    color: "white",
  },
});
