import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import storage from '../services/storage';

export default function ConsultasScreen(){
  const [consultas, setConsultas] = useState([]);

  useEffect(()=>{
    (async ()=>{
      const u = await storage.getUser();
      setConsultas(u && u.consultas ? u.consultas : []);
    })();
  },[]);

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:20,fontWeight:'bold'}}>Consultas</Text>
      {consultas.length===0 ? <Text>Nenhuma consulta agendada</Text> :
        <FlatList data={consultas} keyExtractor={(i,idx)=>String(idx)}
          renderItem={({item})=>(
            <View style={{padding:10,borderBottomWidth:1}}>
              <Text>{item.title} - {item.date}</Text>
            </View>
          )} />
      }
    </View>
  );
}
