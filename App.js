//Importa os módulos necesarios do React e React native

import { StyleSheet, Text, View } from "react-native";

//Define o componente principal da aplicação "App"
//A palavra 'export default' o torna disponivel para ser usado em outras partes da aplicação
export default function App(){
    //O comando retorna uma estrutura em UI (Interface do Usuário) em JSX
    return(
        //'View' é um contêiner flexivel, equivalente a uma <div>
     <View style={styles.container}>
        {/* 'Text' é um componente para ultilização de texto */}
        <Text style={styles.title}>Meu Primeiro App</Text>

        {/* Outro componente de texto*/}
        <Text style={styles.subtitle}>Bem vindo ao React-Native!</Text>
     </View> 
    );
};

//Cria um objeto de estilos usando API 'StyleSheet'
//Isso otimiza o desempenho e facilita a organização dos estilos
const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: "#1E93AB",
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#E62727",
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 16,
        color: "#D9D9D9",
    }
})
