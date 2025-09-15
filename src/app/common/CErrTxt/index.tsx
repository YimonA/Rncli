import { StyleSheet, Text } from 'react-native';
import React, { FC } from 'react';
import { CErrTxtProps } from './types';

const CErrTxt: FC<CErrTxtProps> = ({ errTxt }) => {
  return <Text style={styles.errTxt}>{errTxt}</Text>;
};

export default CErrTxt;

const styles = StyleSheet.create({
  errTxt: {
    fontSize: 14,
    letterSpacing: 1,
    color: 'red',
  },
});
