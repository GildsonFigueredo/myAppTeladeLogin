import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { db, auth } from "./firebaseConfig";
import { collection, getDocs, DocumentData } from "firebase/firestore";
import { signOut } from "firebase/auth";

interface TesteData {
  id: string;
  Nome: string;
  Peso: number;
}

export default function HomeScreen({ navigation }: any) {
  const [dados, setDados] = useState<TesteData[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "Atleta"));
        const lista: TesteData[] = [];

        querySnapshot.forEach((doc: DocumentData) => {
          lista.push({ id: doc.id, ...doc.data() });
        });

        setDados(lista);
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    //  navigation.replace("Login");
    } catch (error: any) {
      console.error("Erro ao sair:", error.message);
    }
  };

  return (
    <View style={{ padding: 40 }}>
      {dados.map((item) => (
        <Text style={{marginTop:20}} key={item.id}> Nome: {item.Nome} 
         -- Peso: {item.Peso}</Text>        
      ))}
      
      <Text style={{ marginTop: 20 }}>Dados carregados do Firestore!</Text>
      <Button title="Sair" onPress={handleLogout} />
    </View>
  );
}
