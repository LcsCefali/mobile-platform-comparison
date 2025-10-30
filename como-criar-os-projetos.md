# Guia de Criacao de Aplicativos Mobile

## Android Studio
1. Abra o Android Studio.
2. Na tela inicial clique em `New Project`.
3. Escolha um template adequado (por exemplo, `Empty Activity`) e avance com `Next`.
4. Defina `Name`, `Package name`, local de salvamento, linguagem (Kotlin ou Java) e `Minimum SDK`.
5. Clique em `Finish` para gerar o projeto.
6. Aguarde a sincronizacao do Gradle ser concluida.
7. Conecte um dispositivo fisico ou inicie um emulador Android.
8. Clique em `Run` (botao com icone de play) para compilar e instalar o aplicativo.

## Xcode
1. Abra o Xcode.
2. Na tela de boas-vindas selecione `Create a new Xcode project`.
3. Em `iOS` escolha um template como `App` e avance com `Next`.
4. Informe `Product Name`, `Team`, `Organization Identifier`, selecione Swift ou Objective-C e defina `Interface` e `Life Cycle`.
5. Escolha o local onde o projeto sera salvo e clique em `Create`.
6. Aguarde o Xcode concluir a indexacao inicial.
7. Conecte um dispositivo fisico ou selecione um simulador iOS na barra superior.
8. Clique em `Run` (botao de play) para compilar e executar o aplicativo.

## React Native com Expo
1. Garanta que Node.js LTS e npm estao instalados.
2. No terminal execute `npx create-expo-app@latest meu-app` e siga as instrucoes interativas (template `blank` e a opcao padrao).
3. Acesse a pasta criada com `cd meu-app`.
4. Instale dependencias adicionais se necessario com `npm install`.
5. Inicie o servidor de desenvolvimento com `npx expo start`.
6. Escaneie o QR code com o app Expo Go (Android ou iOS) ou pressione `i`/`a` para abrir um simulador.
7. Edite os arquivos em `App.js` (ou `App.tsx`) e salve para ver recarregamentos em tempo real.
