import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import CustomTextInput from '../components/CustomTextInput';
import CustomButton from '../components/CustomButton';
import { usePets } from '../hooks/usePets';
import { getPetById } from '../services/petService';

const PetFormScreen = ({ route, navigation }) => {
  const { petId } = route.params || {};
  const { addPet, editPet } = usePets();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    especie: '',
    raca: '',
    idade: '',
    status: 'ativo',
    observacoes: '',
  });

  const loadPetData = useCallback(async () => {
    if (!petId) return;

    try {
      setLoading(true);
      const pet = await getPetById(petId);
      setFormData({
        nome: pet.nome || '',
        especie: pet.especie || '',
        raca: pet.raca || '',
        idade: pet.idade?.toString() || '',
        status: pet.status || 'ativo',
        observacoes: pet.observacoes || '',
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os dados do pet');
    } finally {
      setLoading(false);
    }
  }, [petId]);

  const updateField = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const validateForm = useCallback(() => {
    if (!formData.nome.trim()) {
      Alert.alert('Erro', 'O nome é obrigatório');
      return false;
    }
    if (!formData.especie.trim()) {
      Alert.alert('Erro', 'A espécie é obrigatória');
      return false;
    }
    if (!formData.raca.trim()) {
      Alert.alert('Erro', 'A raça é obrigatória');
      return false;
    }
    if (!formData.idade || isNaN(formData.idade) || parseFloat(formData.idade) < 0) {
      Alert.alert('Erro', 'A idade deve ser um número válido');
      return false;
    }
    return true;
  }, [formData]);

  const handleSave = useCallback(async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      const petData = {
        nome: formData.nome.trim(),
        especie: formData.especie.trim(),
        raca: formData.raca.trim(),
        idade: parseFloat(formData.idade),
        status: formData.status,
        observacoes: formData.observacoes.trim(),
      };

      if (petId) {
        await editPet(petId, petData);
        Alert.alert('Sucesso', 'Pet atualizado com sucesso!');
      } else {
        await addPet(petData);
        Alert.alert('Sucesso', 'Pet cadastrado com sucesso!');
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o pet');
    } finally {
      setLoading(false);
    }
  }, [formData, validateForm, petId, addPet, editPet, navigation]);

  useEffect(() => {
    loadPetData();
  }, [loadPetData]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.form}>
          <CustomTextInput
            label="Nome *"
            value={formData.nome}
            onChangeText={(value) => updateField('nome', value)}
            placeholder="Digite o nome do pet"
          />

          <CustomTextInput
            label="Espécie *"
            value={formData.especie}
            onChangeText={(value) => updateField('especie', value)}
            placeholder="Ex: Cão, Gato, etc."
          />

          <CustomTextInput
            label="Raça *"
            value={formData.raca}
            onChangeText={(value) => updateField('raca', value)}
            placeholder="Digite a raça"
          />

          <CustomTextInput
            label="Idade *"
            value={formData.idade}
            onChangeText={(value) => updateField('idade', value)}
            placeholder="Digite a idade em anos"
            keyboardType="numeric"
          />

          <CustomTextInput
            label="Observações"
            value={formData.observacoes}
            onChangeText={(value) => updateField('observacoes', value)}
            placeholder="Observações adicionais"
            multiline
          />

          <CustomButton
            title={petId ? 'Atualizar Pet' : 'Cadastrar Pet'}
            onPress={handleSave}
            loading={loading}
            variant="primary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  form: {
    padding: 16,
  },
});

export default PetFormScreen;

