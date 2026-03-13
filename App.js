import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

const [nome, setNome] = useState("");
const [email, setEmail] = useState("");
const [telefone, setTelefone] = useState("");
const [dataNascimento, setDataNascimento] = useState("");

const cadastroRealizado = () => {

  if (!nome || !email || !telefone || !dataNascimento) {
    Alert.alert("Erro!", "Preencha todos os campos!");
    return;
  }
  Alert.alert("Sucesso", "Registro salvo com sucesso!");
};

return (
  <SafeAreaView style={{ flex: 1 }}>

    <ScrollView contentContainerStyle={styles.container}>

      <StatusBar style="auto" />

      <Text style={styles.titulo}>Cadastro de usuário</Text>

      <View style={styles.card}>

        <Text style={styles.label}>Nome Completo</Text>
        <TextInput style={styles.input} placeholder="Digite seu nome" value={nome} 
        onChangeText={setNome}/>

        <Text style={styles.label}>E-mail</Text>
        <TextInput style={styles.input} placeholder="Digite seu e-mail" keyboardType="email-address" value={email} onChangeText={setEmail}/>

        <Text style={styles.label}>Telefone</Text>
        <TextInput style={styles.input} placeholder="Digite seu telefone" keyboardType="phone-pad" value={telefone} onChangeText={setTelefone}/>

        <Text style={styles.label}>Data de nascimento</Text>
        <TextInput
          style={styles.input} placeholder="Digite sua data de nascimento" value={dataNascimento}onChangeText={setDataNascimento} />

        <Pressable
          style={({ pressed }) => [
            styles.botao,
            { backgroundColor: pressed ? '#e03599' : '#e828b8' }
          ]}
          onPress={cadastroRealizado}
        >
          <Text style={styles.textoBotao}>Salvar</Text>
        </Pressable>
      </View>
    </ScrollView>
  </SafeAreaView>
);
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f1ed'
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
    fontFamily: 'serif'
  },

  card: {
    width: '90%',
    backgroundColor: '#f0deef',
    borderRadius: 10,
    padding: 20,

    borderWidth: 1,
    borderColor: '#ecd3d3',

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3
  },

  label: {
    width: '95%',
    marginTop: 10,
    fontWeight: 'bold',
    fontFamily: 'serif'
  },

  input: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 8,
    alignSelf: 'center',
    marginTop: 5,
    fontFamily: 'serif'
  },

  botao: {
    marginTop: 20,
    padding: 12,
    borderRadius: 5,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: 'serif'
  }

});