import React, { useEffect, useState } from "react";
import { View, Image, Text, StyleSheet } from "react-native";
import { magnetometer, SensorTypes, setUpdateIntervalForType } from "react-native-sensors";

export default function App() {
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    setUpdateIntervalForType(SensorTypes.magnetometer, 100);
    const subscription = magnetometer.subscribe(({ x, y }) => {
      const angle = Math.atan2(y, x) * (180 / Math.PI);
      setHeading(angle >= 0 ? angle : angle + 360);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/compass.png")}
        style={[styles.compass, { transform: [{ rotate: `${-heading}deg` }] }]}
      />
      <Text style={styles.text}>Heading: {heading.toFixed(0)}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  compass: { width: 200, height: 200 },
  text: { marginTop: 20, fontSize: 18 },
});
