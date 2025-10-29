import React, { useEffect, useState } from 'react';
import { View, Text, Image, Button } from 'react-native';
import storage from '../services/storage';

export default function ProfileScreen(){
  const [user, setUser] = useState(null);

  useEffect(()=>{ (async ()=> setUser(await storage.getUser()))(); },[]);

  const handleLogout = async () => {
    await storage.clearUser();
    // in a full app navigate to Login; here we just alert
    alert('Logout (clear storage). Reabra o app se quiser logar novamente.');
  };

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:20,fontWeight:'bold'}}>Perfil</Text>
      {user ? (
        <>
          <Text>Email: {user.email}</Text>
          <Text>Senha: {user.senha}</Text>
          {user.foto && <Image source={{uri:user.foto}} style={{width:120,height:120,marginTop:10}} />}
          <View style={{marginTop:20}}><Button title='Logout' onPress={handleLogout} /></View>
        </>
      ) : <Text>Sem usuário</Text>}
    </View>
  );
}
