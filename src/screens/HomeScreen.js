import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo ao PetShop!</Text>
        <Text style={styles.subtitle}>Gerencie seus pets de forma fácil e prática</Text>
        
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Ver Lista de Pets"
            onPress={() => navigation.navigate('PetList')}
            variant="primary"
          />
          <CustomButton
            title="Cadastrar Novo Pet"
            onPress={() => navigation.navigate('PetForm')}
            variant="success"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 48,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
});

export default HomeScreen;

