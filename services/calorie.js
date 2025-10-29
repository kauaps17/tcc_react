/*
  Módulo demo: estima calorias a partir de uma URI de imagem.
  **IMPORTANTE**: isto é um stub para demonstração. Para produção:
    1) Envie a imagem para um serviço de visão (ex: Google Vision, Clarifai, AWS Rekognition).
    2) Obtenha rótulos / classes / bounding boxes.
    3) Use uma base de dados nutricional (USDA, or Other APIs) para mapear alimentos -> valores nutricionais.
    4) Retorne estimativas.

  Aqui retornamos valores mock baseados no nome do arquivo.
*/
export default {
  estimateFromImage: async (uri) => {
    // heurística simples: se URI contiver 'pizza' ou 'rice' etc
    const lower = uri.toLowerCase();
    if(lower.includes('pizza')) return {name:'Pizza (estimativa)', calories:285, carbs:33, protein:12, fat:12};
    if(lower.includes('salad') || lower.includes('salada')) return {name:'Salada (estimativa)', calories:90, carbs:6, protein:3, fat:6};
    if(lower.includes('rice') || lower.includes('arroz')) return {name:'Arroz (estimativa)', calories:204, carbs:45, protein:4, fat:0.4};
    // default
    return {name:'Comida genérica (estimativa)', calories:420, carbs:40, protein:18, fat:20};
  }
};
