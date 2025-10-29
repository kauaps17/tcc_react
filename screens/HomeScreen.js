import React, { useEffect, useState, useContext } from 'react';
import { View, Text, Button, Image, TouchableOpacity } from 'react-native';
import sensor from '../services/sensor';
import { ThemeContext } from '../context/ThemeContext';
import * as ImagePicker from 'expo-image-picker';
import calorieService from '../services/calorie';
import storage from '../services/storage';

export default function HomeScreen(){
  const [temp, setTemp] = useState(null);
  const [steps, setSteps] = useState(0);
  const [foodEstimate, setFoodEstimate] = useState(null);
  const { colorBlindMode, largeText } = useContext(ThemeContext);
  const [user, setUser] = useState(null);

  useEffect(()=>{
    let sub = sensor.subscribe(data => {
      setTemp(data.temperature);
      setSteps(data.steps);
    });
    (async ()=>{ setUser(await storage.getUser()) })();
    return ()=> sub && sub.remove && sub.remove();
  },[]);

  const takePhotoAndEstimate = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if(!perm.granted) { alert('Permissão de câmera necessária'); return; }
    const res = await ImagePicker.launchCameraAsync({quality:0.5});
    if(res.cancelled) return;
    // show placeholder estimate
    const estimate = await calorieService.estimateFromImage(res.uri);
    setFoodEstimate(estimate);
    // save last photo uri to user
    const u = await storage.getUser();
    if(u){
      u.foto = res.uri;
      await storage.saveUser(u);
      setUser(u);
    }
  };

  return (
    <View style={{flex:1,padding:16,backgroundColor: colorBlindMode ? '#F5F5DC':'#fff'}}>
      <Text style={{fontSize: largeText?24:18,fontWeight:'bold'}}>Bem-vindo</Text>
      {user && <Text>Usuário: {user.email}</Text>}
      <View style={{marginTop:20}}>
        <Text>Temperatura (simulada): {temp ? temp.toFixed(1) + ' °C' : '---'}</Text>
        <Text>Passos (simulado): {steps}</Text>
      </View>
      <View style={{marginTop:20}}>
        <Button title='Tirar foto da comida e estimar calorias' onPress={takePhotoAndEstimate} />
        {foodEstimate && (
          <View style={{marginTop:10}}>
            <Text>Estimativa: {foodEstimate.name}</Text>
            <Text>Calorias: {foodEstimate.calories} kcal</Text>
            <Text>Carboidratos: {foodEstimate.carbs} g</Text>
            <Text>Proteínas: {foodEstimate.protein} g</Text>
            <Text>Gordura: {foodEstimate.fat} g</Text>
          </View>
        )}
      </View>
      <View style={{flex:1,justifyContent:'flex-end',paddingBottom:12}}>
        <TouchableOpacity style={{alignSelf:'center'}}>
          <Text>Rodapé - app saúde & automação</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
