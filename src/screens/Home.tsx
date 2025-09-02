import React from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";

// Components
import styles from "./Style";
import PassButton from "../components/PassButton/PassButton";
import Logo from "../components/Logo/Logo"

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Logo />
      </View>

      <View style={styles.inputContainer}>
        <PassButton />
      </View>

      <StatusBar style="light" />
    </View>
  )
};

export default Home;
