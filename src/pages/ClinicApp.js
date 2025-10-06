import React, { useEffect, useState, useRef } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { FaMapMarkerAlt } from "react-icons/fa";
import './GPS.css'; 

const mapContainerStyle = {
  height: '720px',
  width: '99%',
  position: 'absolute',
  margin: '-355px -49.5%',
};

const defaultCenter = {
  lat: 32.222356,
  lng: 35.275429,
};

const ClinicApp = () => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [clinics, setClinics] = useState([]);
  const [places, setPlaces] = useState([]);
  const [showClinicsMarkers, setShowClinicsMarkers] = useState(false);
const [showPlacesMarkers, setShowPlacesMarkers] = useState(false);
  const [showClinicsList, setShowClinicsList] = useState(false);
  const [showPlacesList, setShowPlacesList] = useState(false); 
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCurrentLocation(userLocation);
        },
        (error) => {
          console.error('Error fetching location: ', error);
          setCurrentLocation(defaultCenter);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
      setCurrentLocation(defaultCenter);
    }

    fetch('http://localhost:8888/APIS/clinics')
      .then((response) => response.json())
      .then((data) => {
        if (data.clinics) {
          setClinics(data.clinics);
        }
      })
      .catch((error) => {
        console.error('Error fetching clinics: ', error);
      });

    fetch('http://localhost:8888/places?location=32.222356,35.275429&keyword=مستشفى')
      .then((response) => response.json())
      .then((data) => {
        if (data.results) {
          const formattedPlaces = data.results.map((place) => ({
            id: place.place_id,
            name: place.name,
            address: place.vicinity,
            latitude: place.geometry.location.lat,
            longitude: place.geometry.location.lng,
          }));
          setPlaces(formattedPlaces);
        }
      })
      .catch((error) => {
        console.error('Error fetching places: ', error);
      });
  }, []);

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance.toFixed(2); 
  };

  return (
    <div style={{ height: "100%",overflow: "auto" }}>
    <button
  style={{
    backgroundColor: 'rgba(39, 38, 63, 0.7)', 
    position: 'absolute', 
    marginLeft: '38%', 
    marginTop: '-22.5%',
    maxHeight: '40px',
    zIndex: 1
  }}
  onClick={() => {
    setShowClinicsMarkers((prev) => !prev);
    setShowClinicsList((prev) => !prev);
    mapRef.current.setZoom(13);
  }}
>
  {showClinicsMarkers ? 'إخفاء العيادات' : 'عرض العيادات'}
</button>


<button
  style={{     backgroundColor: 'rgba(39, 38, 63, 0.7)',
    position: 'absolute', marginLeft: '28.5%',maxHeight:'40px', marginTop: '-22.5%',zIndex:1 }}
  onClick={() => {
    setShowPlacesMarkers((prev) => !prev);
    setShowPlacesList((prev) => !prev); 
    mapRef.current.setZoom(13);
  }}
>
  {showPlacesMarkers ? 'إخفاء المستشفيات' : 'عرض المستشفيات'}
</button>
<button
  style={{
    position: 'absolute',maxHeight:'40px',
    marginLeft: '23.5%',
    marginTop: '-22.5%',
    zIndex: 1,
    backgroundColor: 'rgba(39, 38, 63, 0.7)', 
    display: 'flex',
    alignItems: 'center', 
    border: 'none',
    cursor: 'pointer',
  }}
  onClick={() => {
    if (mapRef.current && currentLocation) {
      mapRef.current.panTo(currentLocation);
      mapRef.current.setZoom(16.5);
    }
  }}
  >   
  <FaMapMarkerAlt size={25} color="red" /> 
</button>

      <LoadScript googleMapsApiKey="AIzaSyAfQ2C3c4vUfJB3pPYFSbxJYyMHShwXKUE">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={currentLocation || defaultCenter}
          zoom={16.5}
          onLoad={(map) => (mapRef.current = map)}
        >
          {currentLocation && (
            <Marker position={currentLocation} label="موقعك الحالي" />
          )}

          {showClinicsMarkers &&
            clinics.map((clinic) => (
              <Marker
                key={clinic.clinic_id}
                position={{
                  lat: clinic.latitude,
                  lng: clinic.longitude,
                }}
                label={clinic.name}
                onClick={() => {
                  setSelectedClinic(clinic);
                  if (mapRef.current) {
                    mapRef.current.panTo({
                      lat: clinic.latitude,
                      lng: clinic.longitude,
                    });
                    mapRef.current.setZoom(16.5);
                  }
                }}
              />
            ))}

          {showPlacesMarkers &&
            places.map((place) => (
              <Marker
                key={place.id}
                position={{
                  lat: place.latitude,
                  lng: place.longitude,
                }}
                label={place.name}
                onClick={() => {
                  setSelectedPlace(place);
                  if (mapRef.current) {
                    mapRef.current.panTo({
                      lat: place.latitude,
                      lng: place.longitude,
                    });
                    mapRef.current.setZoom(16.5);
                  }
                }}
              />
            ))}

          {selectedClinic && (
            <InfoWindow
              position={{
                lat: selectedClinic.latitude,
                lng: selectedClinic.longitude,
              }}
              onCloseClick={() => setSelectedClinic(null)}
            >
              <div>
                <h3>{selectedClinic.name}</h3>
                <p>{selectedClinic.address}</p>
                {currentLocation && (
                  <p>المسافة: {calculateDistance(currentLocation.lat, currentLocation.lng, selectedClinic.latitude, selectedClinic.longitude)} كم</p>
                )}
              </div>
            </InfoWindow>
          )}

          {selectedPlace && (
            <InfoWindow
              position={{
                lat: selectedPlace.latitude,
                lng: selectedPlace.longitude,
              }}
              onCloseClick={() => setSelectedPlace(null)}
            >
              <div>
                <h3>{selectedPlace.name}</h3>
                <p>{selectedPlace.address}</p>
                {currentLocation && (
                  <p>المسافة: {calculateDistance(currentLocation.lat, currentLocation.lng, selectedPlace.latitude, selectedPlace.longitude)} كم</p>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </LoadScript>

      {showClinicsList && (
  <div className="clinics-container">
    <h3>العيادات:</h3>
    <div className="clinics-list">
      {clinics
        .filter((clinic) => currentLocation)
        .sort((a, b) =>
          calculateDistance(currentLocation.lat, currentLocation.lng, a.latitude, a.longitude) -
          calculateDistance(currentLocation.lat, currentLocation.lng, b.latitude, b.longitude)
        )
        .map((clinic, index) => (
          <div
            key={clinic.clinic_id}
            className="clinic-item"
            onClick={() => {
              setSelectedClinic(clinic);
              if (mapRef.current) {
                mapRef.current.panTo({
                  lat: clinic.latitude,
                  lng: clinic.longitude,
                });
                mapRef.current.setZoom(16.5);
              }
            }}
          >
            <span>{clinic.name}</span>
            {index === 0 && (
              <span> (الأقرب: {calculateDistance(currentLocation.lat, currentLocation.lng, clinic.latitude, clinic.longitude)} كم)</span>
            )}
          </div>
        ))}
    </div>
  </div>
)}

{showPlacesList && (
  <div className="places-container">
    <h3>المستشفيات:</h3>
    <div className="places-list">
      {places
        .filter((place) => currentLocation)
        .sort((a, b) =>
          calculateDistance(currentLocation.lat, currentLocation.lng, a.latitude, a.longitude) -
          calculateDistance(currentLocation.lat, currentLocation.lng, b.latitude, b.longitude)
        )
        .map((place, index) => (
          <div
            key={place.id}
            className="place-item"
            onClick={() => {
              setSelectedPlace(place);
              if (mapRef.current) {
                mapRef.current.panTo({
                  lat: place.latitude,
                  lng: place.longitude,
                });
                mapRef.current.setZoom(16.5);
              }
            }}
          >
            <span>{place.name}</span>
            {index === 0 && (
              <span> (الأقرب: {calculateDistance(currentLocation.lat, currentLocation.lng, place.latitude, place.longitude)} كم)</span>
            )}
          </div>
        ))}
    </div>
  </div>
)}


    </div>
  );
};

export default ClinicApp;
