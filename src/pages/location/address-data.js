export const ADDRESS = {
  street: "Rua Maria Antônia de Jesus, nº 3",
  district: "Quintas da Lagoa",
  city: "Sarzedo - MG",
  zip: "32450-000",
};

export const ADDRESS2 = {
  street: "Rua Mário Rocha Castro, nº 162",
  district: "Santa Helena (Barreiro)",
  city: "Belo Horizonte - MG",
  zip: "30642-120",
};

const formatFull = (a) =>
  `${a.street} – ${a.district}, ${a.city}, CEP ${a.zip}`;

const buildQuery = (a) =>
  encodeURIComponent(`${a.street}, ${a.district}, ${a.city}, ${a.zip}`);

const QUERY = buildQuery(ADDRESS);
const QUERY2 = buildQuery(ADDRESS2);

// Address 1
export const FULL_ADDRESS = formatFull(ADDRESS);
export const EMBED_URL = `https://www.google.com/maps?q=${QUERY}&z=16&output=embed`;
export const OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${QUERY}`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;

// Address 2
export const FULL_ADDRESS2 = formatFull(ADDRESS2);
export const EMBED_URL2 = `https://www.google.com/maps?q=${QUERY2}&z=16&output=embed`;
export const OPEN_URL2 = `https://www.google.com/maps/search/?api=1&query=${QUERY2}`;
export const DIRECTIONS_URL2 = `https://www.google.com/maps/dir/?api=1&destination=${QUERY2}`;