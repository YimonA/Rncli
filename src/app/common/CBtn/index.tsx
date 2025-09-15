import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React, { FC } from 'react';
import { CBtnProps } from './types';

const CBtn:FC<CBtnProps> = ({ btnStyles, txtStyles, onPress, name }) => {
  return (
    <TouchableOpacity style={[styles.btn, btnStyles]} onPress={onPress}>
      <Text style={[styles.btnTxt, txtStyles]}>{name}</Text>
    </TouchableOpacity>
  );
};

export default CBtn;

const styles = StyleSheet.create({
  btn: {
    width: '100%',
    height: 45,
    backgroundColor: 'dodgerblue',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnTxt: {
    color: '#fff',
    fontWeight: '600',
  },
});
