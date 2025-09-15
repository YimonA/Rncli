import { StyleSheet, TextInput } from 'react-native';
import React, { FC } from 'react';
import { CInputProps } from './types';

const CInput: FC<CInputProps> = ({ value,placeholderTxt, onChangeTxtHandler }) => {
  return (
    <TextInput
      value={value}
      placeholder={placeholderTxt}
      placeholderTextColor={'gray'}
      onChangeText={onChangeTxtHandler}
      style={styles.input}
    />
  );
};

export default CInput;

const styles = StyleSheet.create({
  input: {
    width: '100%',
    height: 45,
    backgroundColor: '#f1f1f1',
    borderWidth: 1,
    borderColor: '#aaa',
    paddingHorizontal: 12,
    borderRadius: 8,
  },
});
