// useState é uma ferramenta que cria memória 
// quando o valor muda, a tela atualiza automaticamente
import React, {useState} from "react";

// View-> é como uma caixa que organiza os elementos 
// Text-> é o único jeito de mostrar texto na tela
// TouchbleOpacity-> botão que podemos personalizar
// Stylesheet-> onde criamos os estilos (css sem js)
// Animated-> ermite criar animações suaves
// Easing-> controla o ritmo das animações
import {View,
  Text,
  TouchbleOpacity,
  Stylesheet,
  Animated,
  Easing,
} from 'react-native';

// Banco de perguntas
// uma lista de (array) de objeto
// Cada objeto é uma pergunta com suas opções de respostas
// e a resposta correta
const perguntas = [
  {
      pergunta: 'Qual a empresa que criou o React?',
      opcoes:['Google','Meta','Microsoft','Apple'],
      correta: 'Meta',
      emoji: '⚛️',
  },

  {
      pergunta: 'Qual linguagem o React Native usa?',
      opcoes:['Python','Java','JavaScript','PHP'],
      correta: 'JavaScript',
      emoji: '💛',
  },

  {
      pergunta: 'Qual o hook usam para criar estado?',
      opcoes:['Props','Hooks','Estado(State)','Componentes'],
      correta: 'Estado(State)',
      emoji: '🎯',
  },

   {
      pergunta: 'O que JSX significa?',
      opcoes:['Java Style Extension','JavaScript XML','JSON Syntax extra','Just Some Example'],
      correta: 'JavaScript XML',
      emoji: '🏷️',
  },

   {
    pergunta: 'Como chamamos as "caixinhas de memória" do React?',
    opcoes: ['Props', 'Hooks', 'Estado (State)', 'Componentes'],
    correta: 'Estado (State)',
    emoji: '🧠',
  },

  {
    pergunta: 'O que é um componente no React?',
    opcoes: ['Um banco de dados', 'Um pedaço reutilizável da tela', 'Um servidor', 'Um arquivo CSS'],
    correta: 'Um pedaço reutilizável da tela',
    emoji: '🧩',
  },

  {
    pergunta: 'Como passamos informações para um componente filho?',
    opcoes: ['useState', 'Props', 'StyleSheet', 'import'],
    correta: 'Props',
    emoji: '📦',
  },

  {
    pergunta: 'Qual hook executa algo quando a tela carrega?',
    opcoes: ['useState', 'useRef', 'useEffect', 'useContext'],
    correta: 'useEffect',
    emoji: '⚡',
  },

  {
    pergunta: 'O que o .map() faz em um array?',
    opcoes: ['Apaga os itens', 'Encontra um item', 'Percorre e transforma cada item', 'Ordena a lista'],
    correta: 'Percorre e transforma cada item',
    emoji: '🔄',
  },
  
  {
    pergunta: 'No React Native, qual componente usamos para mostrar texto?',
    opcoes: ['Label', 'p', 'Text', 'span'],
    correta: 'Text',
    emoji: '✍️',
  },
];