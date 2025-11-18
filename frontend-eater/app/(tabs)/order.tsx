import { StyleSheet, View } from 'react-native';
import OrderScreen from '../order';

export default function OrderTabScreen() {
  return (
    <View style={styles.container}>
      <OrderScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

