import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { nanoid } from '@reduxjs/toolkit';
import { setUserData } from '../../../stores/Slices/userSlice';
import { CBtn, CInput, CErrTxt, CAuthTitle } from '../../../app/common';

const LoginScreen = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errEmail, setErrEmail] = useState<string>('');
  const [errPassword, setErrPassword] = useState<string>('');
  const dispatch = useDispatch();

  const handleLogin = async () => {
    setErrEmail('');
    setErrPassword('');
    if (email === '' || password === '') {
      if (email === '') {
        setErrEmail('Email is required');
      }
      if (password === '') {
        setErrPassword('Password is required');
      }
      return;
    }
    if (errEmail || errPassword) {
      return;
    }
    dispatch(
      setUserData({
        _id: nanoid(),
        email: email?.toLocaleLowerCase?.(),
        password: password,
        name: email.split('@')[0],
      }),
    );
  };

  return (
    <View style={styles.container}>
      <CAuthTitle title="Login" />
      {/* email,password , button */}
      <View style={styles.subContainer}>
        <CInput
          value={email}
          placeholderTxt="Add email"
          onChangeTxtHandler={e => {
            if (e.includes('@')) {
              setErrEmail('Enter valid email');
              console.log("err true")
            }
            setEmail(e);
          }}
        />
        {errEmail ? <CErrTxt errTxt={errEmail} /> : null}

        <CInput
          value={password}
          placeholderTxt="Add password"
          onChangeTxtHandler={e => {
            if (e.length < 6) {
              setErrEmail('Password must be 6 characters.');
            }
            setPassword(e);
          }}
        />
        {errPassword ? <CErrTxt errTxt={errPassword} /> : null}
        <CBtn onPress={handleLogin} name="Login" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  subContainer: {
    width: '80%',
    gap: 12,
  },
  btn: {
    width: '100%',
    height: 45,
    backgroundColor: 'dodgerblue',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default LoginScreen;
