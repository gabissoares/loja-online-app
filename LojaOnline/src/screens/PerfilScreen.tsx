import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useUser } from '../contexts/UserContext';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Perfil'>;
};

export default function PerfilScreen({ navigation }: Props) {
  const { user } = useUser();

  if (!user) {
    navigation.replace('Login');
    return null;
  }

  function handleSalvar1() {
    Alert.alert('Salvo', 'Perfil salvo com sucesso!');
  }

  function handleSalvar2() {
    Alert.alert('Atualizado', 'Suas informações foram atualizadas.');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>Nome: {user.nome}</Text>
      <View style={styles.buttonGroup}>
        <Button title="Salvar" onPress={handleSalvar1} />
        <View style={{ marginVertical: 8 }} />
        <Button title="Salvar" onPress={handleSalvar2} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  nome: { fontSize: 22, marginBottom: 40 },
  buttonGroup: { width: '80%' },
});