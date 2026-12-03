import { StyleSheet, Text, View, Pressable } from "react-native";
import { useState } from "react";

export default function App() {
  const [ingressos, setIngressos] = useState(0);
  const total = ingressos * 25 

  function adicionarIngresso() {
    setIngressos(ingressos + 1);
    }

  function removerIngresso(){
      if(ingressos > 0 ){
        setIngressos( ingressos - 1 )
      }
    }

    function zerarIngresso(){
      setIngressos(0)
    }
  

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>
          CineMobile
        </Text>
        <Text style={styles.movie}>
          Interestelar
        </Text>
        <Text style={styles.info}>
          Gênero: Ficção cientifica
        </Text>
        <Text style={styles.info}>
          Duração : 169 min
        </Text>
        <Text style={styles.ingressos}>
          ingressos {ingressos}
        </Text>
        <Text style={styles.total}>
          Total: R${total.toFixed(2)}
        </Text>
      
      <Pressable style={styles.botao} onPress={adicionarIngresso}>
        <Text style={styles.textoBotao}>
          Adicionar Ingresso
        </Text>
      </Pressable>

      <Pressable style={styles.botaoRemover} onPress={removerIngresso}>
        <Text style={styles.textoBotao}>
          Remover Ingresso
        </Text>
      </Pressable>

      <Pressable style={styles.botaoZerar} onPress={zerarIngresso}>
        <Text style={styles.textoBotao}>
          Zerar Quantidade
        </Text>
      </Pressable>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#1C223A',
    padding: 24,
    borderRadius: 16,
    width: '100%',
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  movie: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  info: {
    color: '#A0AEC0',
    fontSize: 15,
    marginBottom: 4,
  },
  ingressos: {
    color: '#22D3EE',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 18,
  },
   total: {
    color: '#4ADE80',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  botao: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoRemover: {
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoZerar: {
    backgroundColor: '#475569',
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
