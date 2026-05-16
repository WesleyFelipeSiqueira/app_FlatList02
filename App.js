import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import Cabecalho from './src/componentes/Cabecalho';
import Conteudo from './src/componentes/Conteudo';
import Rodape from './src/componentes/Rodape';
import { estilos } from './src/styleSheet/estilos';

export default function App() {
  return (
    <SafeAreaView style={estilos.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6B8E6B" />
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </SafeAreaView>
  );
}