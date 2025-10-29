/*
  Módulo de sensor simulado. Em dispositivos reais:
  - no Android/iOS você pode usar sensores nativos (HealthKit/Google Fit) ou bibliotecas nativas.
  Aqui simulamos temperatura e passos com timers.
*/
let _subscribers = [];

function startSimulation(){
  if(started) return;
}
let started = false;
let temperature = 36.5;
let steps = 0;
setInterval(()=>{
  // simulação simples
  temperature += (Math.random()-0.5)*0.2;
  steps += Math.floor(Math.random()*5);
  const data = {temperature, steps};
  _subscribers.forEach(s=> s.callback && s.callback(data));
}, 3000);

export default {
  subscribe: (callback) => {
    const id = {id:Date.now(), callback};
    _subscribers.push(id);
    return { remove: ()=> _subscribers = _subscribers.filter(s=>s.id!==id.id) };
  }
};
