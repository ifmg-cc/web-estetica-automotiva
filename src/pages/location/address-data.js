export const ADDRESS = {
  street: "R. Mario Rocha Castro, 162",
  district: "Santa Helena",
  city: "Belo Horizonte - MG",
  zip: "30642-120",
};

export const FULL_ADDRESS = `${ADDRESS.street}, ${ADDRESS.district}, ${ADDRESS.city}, CEP ${ADDRESS.zip}`;

const QUERY = encodeURIComponent(`${FULL_ADDRESS}, Brasil`);

export const EMBED_URL = `https://www.google.com/maps?q=${QUERY}&z=16&output=embed`;
export const OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${QUERY}`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;


