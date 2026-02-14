import { View, StyleSheet } from 'react-native';
import GelatoMap from '../../src/components/GelatoMap';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <GelatoMap />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
