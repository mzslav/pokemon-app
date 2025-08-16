import { View, Text, Image } from 'react-native';
import { typeColors } from '~/app/colors';
import { LinearGradient } from 'expo-linear-gradient';

interface Props {
  name: string;
  image: string;
  id: number;
  types: string[];
}

export default function PokemonCard({ name, image, id, types }: Props) {
  let color1 = '#A8A77A';
  let color2 = '#A8A77A';

  if (types.length === 0) {
    color1 = '#A8A77A';
    color2 = '#A8A77A';
  } else if (types.length === 1) {
    color1 = typeColors[types[0] as keyof typeof typeColors] || '#A8A77A';
    color2 = color1;
  } else {
    color1 = typeColors[types[0] as keyof typeof typeColors] || '#A8A77A';
    color2 = typeColors[types[1] as keyof typeof typeColors] || '#A8A77A';
  }

  return (
    <LinearGradient
      colors={[color1, color2]}
      style={{ flex: 1, margin: 8, padding: 12, borderRadius: 15, alignItems: 'center' }}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}>
      <Image source={{ uri: image }} className="h-20 w-20" />
      <Text className="text-lg font-bold text-black">{name}</Text>
      <Text className="text-black">#{id}</Text>
      <View className="mt-1 flex-row" style={{ gap: 5 }}>
        {types.map((type) => (
          <Text key={type} className="rounded-xl bg-gray-300 px-2 py-1 text-xs">
            {type}
          </Text>
        ))}
      </View>
    </LinearGradient>
  );
}
