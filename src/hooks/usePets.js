import { useState, useEffect, useCallback } from 'react';
import { getAllPets, createPet, updatePet, deletePet } from '../services/petService';

export const usePets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllPets();
      setPets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addPet = useCallback(async (petData) => {
    setLoading(true);
    setError(null);
    try {
      const newPet = await createPet(petData);
      setPets((prevPets) => [...prevPets, newPet]);
      return newPet;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const editPet = useCallback(async (id, petData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedPet = await updatePet(id, petData);
      setPets((prevPets) =>
        prevPets.map((pet) => (pet.id === id ? updatedPet : pet))
      );
      return updatedPet;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const removePet = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deletePet(id);
      setPets((prevPets) => prevPets.filter((pet) => pet.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPets();
  }, [loadPets]);

  return {
    pets,
    loading,
    error,
    loadPets,
    addPet,
    editPet,
    removePet,
  };
};

