import { StyleSheet, Text } from 'react-native';
import React, { FC } from 'react';
import { CAuthTitleProps } from './types';

const CAuthTitle: FC<CAuthTitleProps> = ({title}) => {
  return <Text style={styles.txt}>{title}</Text>;
};

export default CAuthTitle;

const styles = StyleSheet.create({
  txt: {
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
