import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import storage from '../services/storage';

export default function CadastroScreen({navigation}){
  const [email,setEmail] = useState('');
  const [senha,setSenha] = useState('');

  const handleCadastro = async () => {
    await storage.saveUser({email, senha, favoritos:[], foto:null});
    alert('Cadastrado com sucesso');
    navigation.replace('Main');
  };

  return (
    <View style={{flex:1,justifyContent:'center',padding:20}}>
      <Text style={{fontSize:24,marginBottom:20}}>Cadastro</Text>
      <TextInput placeholder='Email' value={email} onChangeText={setEmail}
        style={{borderWidth:1,padding:10,marginBottom:10}} />
      <TextInput placeholder='Senha' secureTextEntry value={senha} onChangeText={setSenha}
        style={{borderWidth:1,padding:10,marginBottom:10}} />
      <Button title='Cadastrar-se' onPress={handleCadastro} />
    </View>
  );
}
