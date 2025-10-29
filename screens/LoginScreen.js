import React, { useState } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity } from 'react-native';
import storage from '../services/storage';

export default function LoginScreen({navigation}){
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async () => {
    const user = await storage.getUser();
    if(user && user.email === email && user.senha === senha){
      navigation.replace('Main');
    } else {
      alert('Usuário não encontrado ou senha incorreta. Cadastre-se.');
    }
  };

  return (
    <View style={{flex:1,justifyContent:'center',padding:20}}>
      <Text style={{fontSize:24,marginBottom:20}}>Login</Text>
      <TextInput placeholder='Email' value={email} onChangeText={setEmail}
        style={{borderWidth:1,padding:10,marginBottom:10}} />
      <TextInput placeholder='Senha' secureTextEntry value={senha} onChangeText={setSenha}
        style={{borderWidth:1,padding:10,marginBottom:10}} />
      <Button title='Entrar' onPress={handleLogin} />
      <TouchableOpacity onPress={()=>navigation.navigate('Cadastro')} style={{marginTop:20}}>
        <Text>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}
