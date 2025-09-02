import React, { useState } from "react";
import { Text, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';
// services
import generatePass from "../../services/passwordService";
// components
import PassInput from '../PassInput/PassInput';
// styles
import { styles } from './PassButtonStyles';

const PassButton = () => {
  const [pass, setPass] = useState('');

  const handlerGenerateButton = () => {
    let generateToken = generatePass();
    setPass(generateToken);
  };

  const handleCopyButton = () => {
    Clipboard.setStringAsync(pass);
  };

  return (
    <>
      <PassInput pass={pass} />

      <Pressable
        onPress={handlerGenerateButton}
        style={styles.button}
      >
        <Text style={styles.text}>Generate Pass</Text>
      </Pressable >

      <Pressable
        onPress={handleCopyButton}
        style={styles.button}
      >
        <Text style={styles.text}>Copy</Text>
      </Pressable>

    </>
  )
};

export default PassButton;
