import axios from 'axios';

const getClinicsNearby = async (latitude, longitude) => {
  const apiKey = 'AIzaSyCPQIzwoidOaofrvaR23jmpQ7nvznvd2gg';
    const radius = 20000;
  const keyword = 'مستشفى';
  const language = 'ar';
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=${radius}&keyword=${encodeURIComponent(keyword)}&language=${language}&key=${apiKey}`;
  console.log('Request URL:', url);

  try {
    const response = await axios.get(url);
    console.log('Response:', response.data);
    return response.data.results.map((clinic) => ({
      name: clinic.name,
      address: clinic.vicinity,
      latitude: clinic.geometry.location.lat,
      longitude: clinic.geometry.location.lng,
    }));
  } catch (error) {
    console.error('خطأ في جلب العيادات:', error);
    return [];
  }
};

export { getClinicsNearby };
