import React,{useState, useEffect} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Modal, TextInput, ScrollView, Alert, Image } from 'react-native';
import axios from 'axios';

import * as Animatable from 'react-native-animatable';
import {Ionicons} from '@expo/vector-icons'

export default function App() {
  const api="http://192.168.0.104/aulapam/apireact/"; //ip de casa
  const[lista, setLista] = useState([]); // corrigido: inicializar como array
  const[modelo, setModelo] = useState('');  // 1
  const[marca, setMarca] = useState('');  // 2
  const[ano, setAno] = useState('');  //3
  const[cavalo, setCavalo] = useState(''); //4
  const[id, setId] = useState(0); //5
  const[buscar, setBuscar] = useState('')
  const[abrir, setAbrir] = useState(false) // modal

  useEffect(()=> {
    //listarDados();
  },[])

  async function listarDados(){
    const res = await axios.get(api + 'listar.php?busca=' + buscar);
    setLista(res.data.result);
  }

  function buscarDados(){
    listarDados();
  }

  async function add(){
    const obj = {
      modelo, 
      marca, 
      ano,
      cavalo, 
      id
      };    

    const res = await axios.post(api + 'add.php', obj);
    console.log(res.data);
    
    if(res.data.success === true){
        limparCampos();        
    }

    if(res.data.success === 'Email já Cadastrado!'){
      mensagemDuplicidade();
    }
    
    listarDados();
    setAbrir(false);   
  }

  function limparCampos(){
        setModelo('');
        setMarca('');
        setAno('');
        setCavalo('');
        setId(0); // corrigido: número, não string
  }

  const mensagemDuplicidade = () =>
    Alert.alert(
      "Erro ao Salvar",
      "Email Já Cadastrado",
      [
        { text: "OK", onPress: () => setAbrir(true) }
      ],
      { cancelable: true }
    ); 

  return (
    <View style={styles.modal}>

      <View style={styles.navbar}>
        <Text style={styles.textonavbar}>Bem vindo a DragMycar!</Text>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => setAbrir(true)}>
          {/* corrigido: nome do ícone como string */}
          <Ionicons name="add" size={30} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView>
          <View style={styles.grid}>
               {lista.map(item => (
                <View style={styles.griditem} key={item.id}>
                  <Text style ={{color:'#585858'}}>{item.modelo} - {item.marca} - {item.ano} - {item.cavalo}</Text>
                </View>
              ))}
          </View>
      </ScrollView>

      {/* Tela Cadastro*/}
      <Modal
        animationType='slide'
        transparent={false}
        visible={abrir}>

        <SafeAreaView style={styles.modal}>
              <View style={styles.modalHeader}>
                <TouchableOpacity
                  onPress={() => setAbrir(false)}>
                    <Ionicons style={{marginLeft:5, marginRight:5}} name='arrow-back' size={35} color='#F97316' />
                </TouchableOpacity>
                <Text style={styles.textoModal}>Cadastrado DragMycar:</Text>
              </View>

              {/* corrigido: nome da animação */}
              <Animatable.View
                animation="bounceInUp"
                useNativeDriver
              >

                <TextInput
                  type="text"
                  style={styles.input}
                  placeholder='Insira Modelo: '
                  value={modelo}
                  onChangeText={setModelo}
                />

                <TextInput
                  type="text"
                  style={styles.input}
                  placeholder='Insira Marca: '
                  value={marca}
                  onChangeText={setMarca}
                />

                <TextInput
                  type="text"
                  style={styles.input}
                  placeholder='Insira ano de fabricação: '
                  value={ano}
                  onChangeText={setAno}
                />

                <TextInput
                  type="text"
                  style={styles.input}
                  placeholder='Insira a quantidade de Cavalos: '
                  value={cavalo}
                  onChangeText={setCavalo}
                />

                <TouchableOpacity
                  style={styles.botaoModal}
                  onPress={add}>
                  <Text style={styles.textoBotaoModal}>Salvar</Text>
                </TouchableOpacity>

              </Animatable.View>
        </SafeAreaView>

      </Modal>
      
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: '#0A6E90',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },

  textonavbar: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: '#F97316',
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  grid: {
    marginTop: 8,   
  },

  griditem:{
    padding: 11,
    borderBottomColor: "#dbdbdb",
    borderBottomWidth: StyleSheet.hairlineWidth
  },

  modal: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  modalHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111827',
  },

  textoModal: {    
    color: '#111827',
    marginLeft: 5,
    fontSize: 20,      
  },

  input: {
    borderWidth: 4,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#FFF',
  },

  botaoModal: {
    backgroundColor: '#0A6E90',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotaoModal: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
