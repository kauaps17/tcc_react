# Health Automation Expo (Demo)

**O que está neste zip:** um protótipo Expo (React Native, JavaScript) com:
- Login / Cadastro ( armazenado em AsyncStorage )
- Tela Home com rodapé (Bottom Tabs)
- Consultas, Configurações (inclui modo daltonismo / acessibilidade)
- Simulador de sensores (temperatura, passos)
- Estimativa de calorias por foto (método mock — veja README para integrar um serviço real)
- Placeholders para integração gov.br (OAuth) e para salvar fotos usando AsyncStorage / FileSystem

**Como usar (resumo):**
1. Instale Expo CLI: `npm install -g expo-cli`
2. Extraia o ZIP, rode `npm install` dentro da pasta.
3. Rode `npm start` / `expo start`.
4. No Android/iOS use Expo Go ou builds para testar sensores e câmera.
5. Integrações reais:
   - gov.br: implementar OAuth2 usando a documentação oficial do gov.br (substituir o arquivo `services/govbr.js`).
   - Calorias por foto: substituir `services/calorie.js` para chamar um serviço de visão (ex: Clarifai, Google Vision + Nutrition API) ou seu modelo.

**Aviso:** Este projeto é um protótipo educativo. Funcionalidades como cálculo real de calorias por imagem e acesso a sensores reais precisam de implementação de produção.

