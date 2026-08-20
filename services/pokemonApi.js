
       export default async function getPokemon(){
        try{
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
    
            if(!response.ok){
                console.log("fetching API failed")
                return
            }

            const data = await response.json()

            return data

        }catch{
            console.log("could not fetch API!")
        }
    }