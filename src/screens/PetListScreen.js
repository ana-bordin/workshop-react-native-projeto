import React, { useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import { usePets } from '../hooks/usePets';
import PetCard from '../components/PetCard';
import CustomButton from '../components/CustomButton';

const PetListScreen = ({ navigation }) => {
  const { pets, loading, error, loadPets, removePet } = usePets();

  const handlePetPress = useCallback((pet) => {
    navigation.navigate('PetDetail', { petId: pet.id });
  }, [navigation]);

  const handleDeletePet = useCallback((petId, petName) => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja realmente excluir o pet "${petName}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await removePet(petId);
            } catch (err) {
              Alert.alert('Erro', 'Não foi possível excluir o pet');
            }
          },
        },
      ]
    );
  }, [removePet]);

  const renderPetItem = useCallback(({ item }) => {
    return (
      <PetCard
        pet={item}
        onPress={() => handlePetPress(item)}
      />
    );
  }, [handlePetPress]);

  const renderEmptyComponent = useCallback(() => {
    return (
      <View style={styles.emptyContainer}>
        <CustomButton
          title="Cadastrar Primeiro Pet"
          onPress={() => navigation.navigate('PetForm')}
          variant="primary"
        />
      </View>
    );
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={pets}
        renderItem={renderPetItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={pets.length === 0 && styles.emptyList}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadPets} />
        }
        ListEmptyComponent={renderEmptyComponent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
});

export default PetListScreen;

