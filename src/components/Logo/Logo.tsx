import React from "react";
import { View, Text } from "react-native";
// styles 
import { styles } from "./LogoStyles";

const Logo = () => {
  return (
    <>
      <Text style={styles.title}>
        Password Generator
      </Text>
    </>
  );
};

export default Logo;

