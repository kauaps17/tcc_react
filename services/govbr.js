/*
  Placeholder para gov.br integration (OAuth).
  gov.br tem APIs e requisitos de autenticação (certificados, OAuth) que mudam com o tempo.
  Para integrar:
   - Leia a documentação oficial do gov.br e obtenha client_id/client_secret/redirecionamento.
   - Implemente OAuth2 Authorization Code flow no app (via WebBrowser / in-app browser).
   - Troque tokens com backend seguro (recomendado).
  Este arquivo é apenas um lembrete de onde integrar.
*/
export default {
  startLogin: async () => {
    throw new Error('Implement gov.br OAuth here. Veja README.');
  }
};
