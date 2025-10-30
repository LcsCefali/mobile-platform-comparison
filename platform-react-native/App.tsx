import { useEffect, useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Magnetometer, MagnetometerMeasurement } from 'expo-sensors';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [heading, setHeading] = useState<number | null>(null);
  const [sensorAvailable, setSensorAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;
    let subscription: { remove: () => void } | null = null;

    const startMagnetometer = async () => {
      try {
        const available = await Magnetometer.isAvailableAsync();
        if (!isMounted) {
          return;
        }

        setSensorAvailable(available);
        if (!available) {
          return;
        }

        Magnetometer.setUpdateInterval(100);

        subscription = Magnetometer.addListener((measurement: MagnetometerMeasurement) => {
          const { x, y } = measurement;
          // Convert magnetometer axes into a compass heading in degrees.
          const angle = Math.atan2(y, x) * (180 / Math.PI);
          const normalizedAngle = (angle + 360) % 360;
          setHeading(normalizedAngle);
        });
      } catch (error) {
        if (isMounted) {
          setSensorAvailable(false);
        }
      }
    };

    startMagnetometer();

    return () => {
      isMounted = false;
      subscription?.remove();
    };
  }, []);

  const statusMessage = useMemo(() => {
    if (sensorAvailable === false) {
      return 'Magnetômetro não disponível neste dispositivo.';
    }

    if (heading === null) {
      return 'Calibrando o sensor...';
    }

    return 'Alinhe o dispositivo para encontrar o norte.';
  }, [heading, sensorAvailable]);

  return (
    <View style={styles.screen}>
      <Image
        source={require('./assets/compass.png')}
        style={[
          styles.compass,
          { transform: [{ rotate: `${typeof heading === 'number' ? -heading : 0}deg` }] },
        ]}
      />
      <Text style={styles.heading}>
        Heading: {heading === null ? '---' : `${heading.toFixed(0)}°`}
      </Text>
      <Text style={styles.status}>{statusMessage}</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: '#0b172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 20,
    color: '#f0f6ff',
    marginTop: 24,
  },
  status: {
    fontSize: 16,
    color: '#8fa3c0',
    marginTop: 8,
  },
  compass: {
    width: 260,
    height: 260,
  },
});
