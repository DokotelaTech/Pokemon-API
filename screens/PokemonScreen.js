import { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    Alert
} from "react-native";

import getPokemon from "../services/pokemonApi";
import PokemonCard from "../components/PokemonCard";

export default function PokemonScreen({ navigation }) {

    const [pokemon, setPokemon] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {

        async function pokemonFetching() {
            try {
                const data = await getPokemon();
                setPokemon(data.results);

                console.log("these are the pokemons", data);

            } catch {
                console.log("could not fetch the data!");
            }
        }

        pokemonFetching();

    }, []);

    const filterproduct = () => {

        if (search === '') {
            return pokemon;
        }

        return pokemon.filter(item =>
            item.name.toLowerCase().includes(search.toLowerCase())
        );
    };

    const sortPokemon = () => {

        const PokemonAsce = [...pokemon].sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        setPokemon(PokemonAsce);
    };

    const sortPokemonDesc = () => {

        const PokemonDesc = [...pokemon].sort((a, b) =>
            b.name.localeCompare(a.name)
        );

        setPokemon(PokemonDesc);
    };

    async function Default() {

        try {

            const data = await getPokemon();

            setPokemon(data.results);
            setSearch('');

            Alert.alert("Pokémon have been reset to default");

        } catch {
            Alert.alert("Could not reset Pokémon");
        }
    }

    return (

        <View style={styles.container}>

            <Text style={styles.heading}>
                Pokémon Explorer
            </Text>

            <TextInput
                style={styles.search}
                placeholder="Search for Pokémon..."
                placeholderTextColor="#888"
                value={search}
                onChangeText={setSearch}
            />

            <View style={styles.btnManagements}>

                <TouchableOpacity
                    style={styles.btn}
                    onPress={Default}
                >
                    <Text style={styles.txt}>Default</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.btn}
                    onPress={sortPokemon}
                >
                    <Text style={styles.txt}>A-Z</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.btn}
                    onPress={sortPokemonDesc}
                >
                    <Text style={styles.txt}>Z-A</Text>
                </TouchableOpacity>

            </View>

            <View style={styles.body}>

                <FlatList
                    data={filterproduct()}
                    keyExtractor={(item) => item.name}

                    renderItem={({ item }) => (

                        <PokemonCard
                            pokemon={item}
                            onPress={() =>
                                navigation.navigate('Pokemon info', {
                                    name: item.name
                                })
                            }
                        />

                    )}

                    ListEmptyComponent={() => (

                        <Text style={styles.emptyText}>
                            No Pokémon found
                        </Text>

                    )}

                    showsVerticalScrollIndicator={false}
                />

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        paddingHorizontal: 15
    },

    heading: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 20,
        marginBottom: 15,
        letterSpacing: 1
    },

    search: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        backgroundColor: "#ffffff",
        padding: 12,
        borderRadius: 12,
        fontSize: 16
    },

    btnManagements: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 15,
        marginBottom: 15
    },

    btn: {
        backgroundColor: "#246bfd",
        paddingVertical: 10,
        paddingHorizontal: 22,
        borderRadius: 10
    },

    txt: {
        fontSize: 15,
        color: "white",
        fontWeight: "bold"
    },

    body: {
        flex: 1,
        width: "100%",
        backgroundColor: "#e7e7e7",
        borderRadius: 15,
        paddingVertical: 8,
        paddingHorizontal: 5
    },

    emptyText: {
        color: "red",
        fontWeight: "600",
        fontStyle: "italic",
        fontSize: 16,
        textAlign: "center",
        marginTop: 25
    }

});