import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { CBackground } from '../../app/common';

const StoryTabScreen = () => {
  return (
    <CBackground>
      <View style={styles.container}>
        <Text>StoryTabScreen</Text>
      </View>
    </CBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default StoryTabScreen;