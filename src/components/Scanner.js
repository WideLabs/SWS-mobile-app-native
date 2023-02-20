import * as React from "react";

import { StyleSheet, Text } from "react-native";
import { useCameraDevices } from "react-native-vision-camera";
import { Camera, FrameProcessorPlugin } from "react-native-vision-camera";
import { useScanBarcodes, BarcodeFormat } from "vision-camera-code-scanner";

export default function Scanner({ onScan }) {
  const [hasPermission, setHasPermission] = React.useState(true);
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
    if (barcodes.length > 0) {
      onScan(barcodes[0].displayValue);
    }
  }, [barcodes, onScan]);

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
});
