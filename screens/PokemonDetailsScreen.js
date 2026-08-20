import { useEffect, useState } from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

export default function ProductDetailsScreen({route}){
    const name = route.params.name
    const [pokemon, setPokemon] = useState()

    console.log("this is the name", name)

    useEffect(() => {
        async function matchPokemon(){
            
            try{
                 const data = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
                 
            if(!data.ok){
                console.log("error can not fetch data!")
                return
            }
            
            const cleanData = await data.json();
            
            console.log("this is data" , cleanData)
            
            setPokemon(cleanData)
            
            return cleanData
            
        }catch{
            console.log("could not fetch data")
        }
    }
    
    matchPokemon()
},[name])

if (!pokemon) {
    return (
        <View>
            <Text>Loading {name}...</Text>
        </View>
    )
}              

   return (
    <View style={styles.container}>

        <View style={styles.card}>

            <Text style={styles.heading}>
                {pokemon.name.toUpperCase()}
            </Text>

            <View style={styles.imageContainer}>
                <Image
                    style={styles.img}
                    source={{ uri: pokemon.sprites.front_default }}
                />
            </View>

            <View style={styles.infoContainer}>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Type:</Text>
                    <Text style={styles.value}>
                        {pokemon.types[0].type.name}
                    </Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Height:</Text>
                    <Text style={styles.value}>
                        {pokemon.height}
                    </Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Weight:</Text>
                    <Text style={styles.value}>
                        {pokemon.weight}
                    </Text>
                </View>

            </View>

        </View>

    </View>
)
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        alignItems: "center",
        paddingTop: 30
    },

    card: {
        width: "90%",
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: 25,

        alignItems: "center",

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.2,
        shadowRadius: 6,

        elevation: 6
    },

    heading: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 15,
        letterSpacing: 2
    },

    imageContainer: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: "#f5f5f5",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 25
    },

    img: {
        width: 170,
        height: 170,
        resizeMode: "contain"
    },

    infoContainer: {
        width: "100%"
    },

    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 13,
        paddingHorizontal: 15,
        marginBottom: 10,
        backgroundColor: "#f7f7f7",
        borderRadius: 10
    },

    label: {
        fontSize: 16,
        fontWeight: "bold"
    },

    value: {
        fontSize: 16,
        textTransform: "capitalize"
    }

})