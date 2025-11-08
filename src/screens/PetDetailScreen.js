import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { getPetById } from '../services/petService';
import CustomButton from '../components/CustomButton';
import { usePets } from '../hooks/usePets';

const PetDetailScreen = ({ route, navigation }) => {
  const { petId } = route.params;
  const { removePet } = usePets();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPetDetails = useCallback(async () => {
    try {
      setLoading(true);
      const petData = await getPetById(petId);
      setPet(petData);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os detalhes do pet');
    } finally {
      setLoading(false);
    }
  }, [petId]);

  const handleDelete = useCallback(async () => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja realmente excluir o pet "${pet?.nome}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await removePet(petId);
              navigation.goBack();
            } catch (err) {
              Alert.alert('Erro', 'Não foi possível excluir o pet');
            }
          },
        },
      ]
    );
  }, [pet, petId, removePet, navigation]);

  useEffect(() => {
    loadPetDetails();
  }, [loadPetDetails]);

  if (loading || !pet) {
    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.label}>Nome</Text>
          <Text style={styles.value}>{pet.nome}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Espécie</Text>
          <Text style={styles.value}>{pet.especie}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Raça</Text>
          <Text style={styles.value}>{pet.raca}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Idade</Text>
          <Text style={styles.value}>{pet.idade} anos</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Status</Text>
          <View style={[styles.statusBadge, pet.status === 'ativo' ? styles.activeBadge : styles.inactiveBadge]}>
            <Text style={styles.statusText}>{pet.status}</Text>
          </View>
        </View>

        {pet.observacoes && (
          <View style={styles.section}>
            <Text style={styles.label}>Observações</Text>
            <Text style={styles.value}>{pet.observacoes}</Text>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <CustomButton
            title="Editar Pet"
            onPress={() => navigation.navigate('PetForm', { petId: pet.id })}
            variant="primary"
          />
          <CustomButton
            title="Excluir Pet"
            onPress={handleDelete}
            variant="danger"
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  value: {
    fontSize: 16,
    color: '#333',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  activeBadge: {
    backgroundColor: '#4CAF50',
  },
  inactiveBadge: {
    backgroundColor: '#9E9E9E',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
});

export default PetDetailScreen;

