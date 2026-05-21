# 🌤️ Weather Pro App

Um aplicativo moderno de previsão do tempo desenvolvido em React com Vite. O projeto consome a API do OpenWeatherMap para exibir dados climáticos atuais e a previsão estendida para os próximos 5 dias de qualquer cidade pesquisada.

## 🔑 Como configurar a API Key (Passo a Passo)

Para que o projeto funcione e faça as buscas corretamente, você precisará de uma chave de acesso gratuita da API do OpenWeatherMap. Siga os passos abaixo:

### 1. Obter a Chave de Acesso
1. Acesse o site oficial: [OpenWeatherMap](https://openweathermap.org/).
2. Clique em **"Sign Up"** para criar uma conta gratuita (ou faça login se já tiver uma).
3. Após acessar sua conta, clique no seu nome de usuário no canto superior direito e selecione a opção **"My API Keys"**.
4. Dê um nome para sua chave e clique em **"Generate"**.
5. Copie a chave gerada 

### 2. Configurar no Projeto (Variáveis de Ambiente)
Por motivos de segurança, a chave da API nunca deve ficar exposta diretamente no código principal. Ela deve ser guardada em um arquivo de configuração local.

1. Na raiz do projeto (fora da pasta `src`), crie um arquivo chamado `.env.local` (certifique-se de incluir o ponto no início do nome).
2. Dentro do arquivo `.env.local`, adicione a seguinte linha de código, substituindo o texto após o sinal de igual pela chave que você copiou do site: VITE_WEATHER_API_KEY=sua_chave_da_api_aqui
###Lembrese de colocar apenas esse texto, sem espaço, aspas, ponto e virgula.
