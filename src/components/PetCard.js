import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const PetCard = ({ pet, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        <Text style={styles.petName}>{pet.nome}</Text>
        <Text style={styles.petInfo}>{pet.especie} - {pet.raca}</Text>
        <Text style={styles.petAge}>Idade: {pet.idade} anos</Text>
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, pet.status === 'ativo' ? styles.activeBadge : styles.inactiveBadge]}>
            <Text style={styles.statusText}>{pet.status}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    gap: 8,
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  petInfo: {
    fontSize: 14,
    color: '#666',
  },
  petAge: {
    fontSize: 14,
    color: '#666',
  },
  statusContainer: {
    marginTop: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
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
});

export default PetCard;

