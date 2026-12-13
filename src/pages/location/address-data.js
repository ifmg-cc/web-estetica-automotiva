export const ADDRESS = {
  street: "Rodovia Alça Leste, 1600, Km 3.5",
  district: "Distrito Industrial (Parque Durval de Barros)",
  city: "Ibirité - MG",
  zip: "CEP 32433-000",
};

export const FULL_ADDRESS = `${ADDRESS.street} – ${ADDRESS.district}, ${ADDRESS.city}, ${ADDRESS.zip}`;

const QUERY = encodeURIComponent("Rodovia Alça Leste, 1600, Distrito Industrial, Ibirité - MG, 32433-000, Brasil");

export const EMBED_URL = `https://www.google.com/maps?q=${QUERY}&z=16&output=embed`;
export const OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${QUERY}`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;


