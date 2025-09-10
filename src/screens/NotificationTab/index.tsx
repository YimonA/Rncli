import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CBackground } from '../../app/common'

const NotificationTabScreen = () => {
	return (
		<CBackground>
				<View style={styles.container}>
		
			<Text>NotificationTabScreen</Text>
			</View>
		</CBackground>
	)
}

export default NotificationTabScreen


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});