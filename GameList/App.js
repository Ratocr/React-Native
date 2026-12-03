import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [nome,setNome] = useState ('')
  const [jogos,setJogos] = useState([
  {
    id:1,
    nome:'God of War',
  },
  {
    id:2,
    nome:'Minecraft',
  },
  {
    id:3,
    nome:'Red Dead Redemption 2',
  },
  ])

  function adicionar(){
    if(nome.trim() === '')
      return alert ('digite o nome do jogo')

    const jogoExiste = jogos.some((jogo) => jogo.nome.trim().toLowerCase() === nome.trim().toLocaleLowerCase())

    if(jogoExiste){
      return alert('Este jogo ja foi adicionado a sua lista! ')
    }

    const novojogo ={
      id: Date.now(),
      nome: nome.trim()
    }

    const novalista = [...jogos,novojogo]
    setJogos(novalista)
    setNome('')
  }

  return (
    <View style={styles.container}>
   <Text style={styles.titulo}>GameList</Text>
      <Text style={styles.subTitulo}>Minha biblioteca de jogos</Text>

    <TextInput style={styles.campo}
    placeholder='Nome do Jogo'
    value={nome}
    onChangeText={(setNome)}/>

    <Pressable onPress={adicionar} style= {styles.botao}>
      <Text style={styles.textoBotao}>
        Adiconar
      </Text>
    </Pressable>

    <FlatList
    data={jogos}
    keyExtractor={(jogo) => jogo.id}
    renderItem={({item}) => {
      return(
        <Text style={styles.item}>
          {item.nome}
        </Text>
      )
    }}></FlatList>
   

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 24,
  },

   titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#f0f6fc',
    marginBottom: 4,
  },

  subTitulo: {
    fontSize: 14,
    color: '#8b949e',
    marginBottom: 24,
  },

  titulo:{
    fontSize:28,
    fontWeight:'bold',
    color: '#fff',
    marginBottom: 20,
  },

  campo:{
    backgroundColor:'#1e293b',
    color:'white',
    padding: 14,
    borderRadius:10,
    marginBottom:12,
    },

  botao:{
    backgroundColor:'#7c3aed',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },

  textoBotao:{
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  item:{
    backgroundColor: '#1e293b',
    color: 'white',
    fontSize: 16,
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom:15,
  }

});
