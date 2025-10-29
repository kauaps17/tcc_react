import React, { useContext } from 'react';
import { View, Text, Switch } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';

export default function ConfigScreen(){
  const { colorBlindMode, setColorBlindMode, largeText, setLargeText } = useContext(ThemeContext);

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:20,fontWeight:'bold'}}>Configurações</Text>
      <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:20}}>
        <Text>Modo daltonismo (acessibilidade)</Text>
        <Switch value={colorBlindMode} onValueChange={setColorBlindMode} />
      </View>
      <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:20}}>
        <Text>Texto maior</Text>
        <Switch value={largeText} onValueChange={setLargeText} />
      </View>
      <View style={{marginTop:30}}>
        <Text>Aqui também você pode adicionar integração gov.br (placeholder em /services/govbr.js)</Text>
      </View>
    </View>
  );
}
