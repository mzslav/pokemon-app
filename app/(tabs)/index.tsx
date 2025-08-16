import { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Image,
  Button,
} from 'react-native';
import PokemonCard from '../../components/PokemonCard';
import { typeColors } from '~/app/colors';

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTypes, setFilterTypes] = useState<any[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<any>(null);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
        const json = await response.json();

        const details = await Promise.all(
          json.results.map(async (item: any) => {
            const res = await fetch(item.url);
            return res.json();
          })
        );

        const allTypes = details.flatMap((pokemon) => pokemon.types.map((t: any) => t.type.name));
        const uniqueTypes = [...new Set(allTypes)];

        setPokemons(details);
        setFilterTypes(uniqueTypes);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadPokemons();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" className="mt-5" />;
  }

  const filteredPokemons =
    selectedTypes.length === 0
      ? pokemons
      : pokemons.filter((pokemon) =>
          pokemon.types.some((t: any) => selectedTypes.includes(t.type.name))
        );

  return (
    <View className="flex-1 bg-white p-1 pt-10">
      <View className="my-2 items-center">
        <Text className="text-2xl font-bold">Welcome to the PokemonAPI App!</Text>
      </View>

      <ScrollView horizontal contentContainerStyle={{ alignItems: 'center' }} className="my-1 h-20">
        {filterTypes.map((item, index) => {
          const bgColor = typeColors[item as keyof typeof typeColors] || '#A8A77A';
          const isSelected = selectedTypes.includes(item);

          return (
            <TouchableOpacity key={index} onPress={() => toggleType(item)}>
              <View
                style={{
                  backgroundColor: bgColor,
                  borderWidth: isSelected ? 2 : 0,
                  borderColor: isSelected ? 'black' : 'transparent',
                }}
                className="mx-1 items-center justify-center rounded-xl px-4 py-2">
                <Text>{item}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredPokemons}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedPokemon(item)} style={{ flex: 1 }}>
            <PokemonCard
              name={item.name}
              image={item.sprites.front_default}
              id={item.id}
              types={item.types.map((t: any) => t.type.name)}
            />
          </TouchableOpacity>
        )}
      />

      {selectedPokemon && (
        <Modal visible={true} transparent={false} animationType="slide">
          <View className="flex-1 bg-white p-5">
            <Button title="Close" onPress={() => setSelectedPokemon(null)} />
            <Text className="mt-2 text-xl font-bold">{selectedPokemon.name}</Text>
            <Image
              source={{ uri: selectedPokemon.sprites.front_default }}
              className="mt-2 h-32 w-32"
            />
            <Text className="mt-2">ID: {selectedPokemon.id}</Text>
            <Text className="mt-2">
              Types: {selectedPokemon.types.map((t: any) => t.type.name).join(', ')}
            </Text>
            <Text className="mt-2 font-bold">Sprites:</Text>
            <ScrollView horizontal className="mt-1">
              {Object.values(selectedPokemon.sprites)
                .filter((s: any) => typeof s === 'string')
                .map((sprite: any, idx) => (
                  <Image key={idx} source={{ uri: sprite }} className="mx-1 h-20 w-20" />
                ))}
            </ScrollView>
          </View>
        </Modal>
      )}
    </View>
  );
}
