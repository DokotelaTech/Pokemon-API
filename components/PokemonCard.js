import {View,Text, StyleSheet, TouchableOpacity} from 'react-native'

export default function PokemonCard({pokemon, onPress}){
    return(
        <TouchableOpacity style={styles.container} onPress={onPress}>
        <Text style={styles.name}>{pokemon.name}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container:{
    backgroundColor: "#ddc8c8",
    margin: 'auto',
    // marginBottom: ,
    width: '75%',
    padding: 15,
    borderRadius: 5,
    marginTop: 15
    },
    name:{
        fontWeight: "700",
        textAlign: "center",
        fontFamily: 'monospace',
        fontSize: 15
    }
})