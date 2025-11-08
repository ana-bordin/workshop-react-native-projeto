import { fetchData, postData, putData, deleteData } from '../config/api';

export const getAllPets = async () => {
  return await fetchData('/pets');
};

export const getPetById = async (id) => {
  return await fetchData(`/pets/${id}`);
};

export const createPet = async (petData) => {
  return await postData('/pets', petData);
};

export const updatePet = async (id, petData) => {
  return await putData(`/pets/${id}`, petData);
};

export const deletePet = async (id) => {
  return await deleteData(`/pets/${id}`);
};

