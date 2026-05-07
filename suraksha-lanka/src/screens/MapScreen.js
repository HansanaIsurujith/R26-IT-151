import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, Platform, Pressable, Alert } from "react-native";

let MapView = null;
let Marker = null;
let mapModuleAvailable = false;

// Safely lazy load maps only for native platforms
if (Platform.OS !== "web") {
  try {
    const MapsModule = require("react-native-maps");
    if (MapsModule) {
      MapView = MapsModule.default || MapsModule;
      Marker = MapsModule.Marker;
      mapModuleAvailable = true;
    }
  } catch (e) {
    console.warn("MapView not available:", e.message);
    mapModuleAvailable = false;
  }
}

export default function MapScreen() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const handleFloodAlert = () => {
    Alert.alert(
      "Flood Alert",
      "You selected the Flood monitoring tool",
      [{ text: "OK" }]
    );
  };

  const handleLandslideAlert = () => {
    Alert.alert(
      "Landslide Alert",
      "You selected the Landslide monitoring tool",
      [{ text: "OK" }]
    );
  };

  const handleWildlifeAlert = () => {
    Alert.alert(
      "Wildlife Detection",
      "You selected the Wildlife Elephant Detection tool",
      [{ text: "OK" }]
    );
  };

  // Fallback for web or if maps unavailable
  if (!mapModuleAvailable || !MapView || Platform.OS === "web") {
    return (
      <View style={styles.container}>
        <View style={styles.placeholderMap}>
          <Text style={styles.title}>Suraksha Lanka</Text>
          <Text style={styles.subtitle}>Location: Colombo, Sri Lanka</Text>
          <Text style={styles.coordinates}>6.9271°N, 79.8612°E</Text>
        </View>

        {/* Bottom Right Buttons - Still Available */}
        <View style={styles.buttonContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.floodButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleFloodAlert}
          >
            <Text style={styles.buttonText}>🌊</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.landslideButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleLandslideAlert}
          >
            <Text style={styles.buttonText}>⛰️</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.wildlifeButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleWildlifeAlert}
          >
            <Text style={styles.buttonText}>🐘</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Native map view with proper error handling
  return (
    <View style={styles.container}>
      {MapView ? (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 6.9271,
            longitude: 79.8612,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          scrollEnabled={true}
          zoomEnabled={true}
          pitchEnabled={false}
          rotateEnabled={false}
        >
          {Marker ? (
            <Marker
              coordinate={{
                latitude: 6.9271,
                longitude: 79.8612,
              }}
              title="Colombo, Sri Lanka"
              description="Suraksha Lanka"
            />
          ) : null}
        </MapView>
      ) : null}

      {isLoading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#0ea5e9" />
        </View>
      )}

      {/* Bottom Right Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.floodButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleFloodAlert}
        >
          <Text style={styles.buttonText}>🌊</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.landslideButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleLandslideAlert}
        >
          <Text style={styles.buttonText}>⛰️</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.wildlifeButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleWildlifeAlert}
        >
          <Text style={styles.buttonText}>🐘</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  map: {
    flex: 1,
  },
  placeholderMap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0f2fe",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 0,
    color: "#0c4a6e",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    color: "#0369a1",
  },
  coordinates: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    color: "#0ea5e9",
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 100,
    right: 20,
    gap: 15,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  floodButton: {
    backgroundColor: "#3b82f6",
  },
  landslideButton: {
    backgroundColor: "#ef4444",
  },
  wildlifeButton: {
    backgroundColor: "#10b981",
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
  },
});
