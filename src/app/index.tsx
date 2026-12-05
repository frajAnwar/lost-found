import { View } from 'react-native';
import ItemCard from '@/components/ItemCard';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16, gap: 10 }}>
      <ItemCard title="Blue water bottle" place="Library, 2nd floor" />
      <ItemCard title="Student card" place="Cafeteria" />
    </View>
  );
}