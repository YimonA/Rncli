import React from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { SIZES } from '../../../theme/styles';
const Carousels = () => {
  const cards = [1, 2, 3, 4, 5];
  return (
    <ScrollView
      style={styles.subContainer}
      bounces={false}
      horizontal={true}
      pagingEnabled={true}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
    >
      {cards?.map((card, i) => (
        <View key={i} style={styles.cardContainer}>
          <View style={styles.card}>
            <Text style={[styles.text]}>Card - {card}</Text>
          </View>
        </View>
      ))}

      <View style={{ flex: 1, backgroundColor: 'blue' }} />
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  subContainer: {  backgroundColor: '#fff' },
  cardContainer: {
    height: 300,
    width: SIZES.width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flex: 1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor: '#213047',
    borderWidth: 1,
    borderColor: '#ddd',
    width: SIZES.width - 40,
    borderRadius: 8,
  },
  text: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#fff',
  },
});

export default Carousels;
