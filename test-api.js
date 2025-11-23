import axios from 'axios';

const API_BASE_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io';

const testApis = async () => {
    console.log('Testing APIs...');

    try {
        console.log('Fetching Taxes...');
        const taxes = await axios.get(`${API_BASE_URL}/taxes`);
        console.log(`Success! Fetched ${taxes.data.length} taxes.`);
        console.log('Sample Tax:', taxes.data[0]);
    } catch (error) {
        console.error('Failed to fetch taxes:', error.message);
    }

    try {
        console.log('\nFetching Countries...');
        const countries = await axios.get(`${API_BASE_URL}/countries`);
        console.log(`Success! Fetched ${countries.data.length} countries.`);
        console.log('Sample Country:', countries.data[0]);
    } catch (error) {
        console.error('Failed to fetch countries:', error.message);
    }
};

testApis();
