import axios from 'axios';

const API_BASE_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io';

export const fetchTaxes = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/taxes`);
    return response.data;
  } catch (error) {
    console.error('Error fetching taxes:', error);
    throw error;
  }
};

export const fetchCountries = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/countries`);
    return response.data;
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
};

export const updateTax = async (id, data) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/taxes/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`Error updating tax ${id}:`, error);
    throw error;
  }
};
