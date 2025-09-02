import React from "react";
import { TextInput } from "react-native";

// types 
import PassInputProps from "../../types/PassInputProps";
// styles
import { styles } from "./PassInputStyles";

const PassInput = (props: PassInputProps) => {
  return (
    <TextInput
      style={styles.input}
      placeholder='Password'
      value={props.pass}
    />
  )
};

export default PassInput;
