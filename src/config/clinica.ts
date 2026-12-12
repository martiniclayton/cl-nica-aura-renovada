const whatsappNumber = "5511999990000";
const instagramUser = "clinicaaura";

export const CLINIC = {
  name: "Clínica Aura",
  phone: "(11) 99999-0000",
  phoneHref: `tel:+${whatsappNumber}`,
  whatsappNumber,
  email: "contato@clinicaaura.com.br",
  instagramUser,
  instagramUrl: `https://www.instagram.com/${instagramUser}/`,
  hours: "Segunda a sexta, 9h às 19h · Sábado, 9h às 13h",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Aura+S%C3%A3o+Paulo",
} as const;

export const LOCATION = {
  street: "Alameda Lorena, 1304 — Conjunto 82",
  district: "Cerqueira César, São Paulo — SP",
  zip: "CEP 01424-004",
  fullAddress: "Alameda Lorena, 1304 — Conjunto 82, Cerqueira César, São Paulo — SP, CEP 01424-004",
  mapsQuery: "Alameda Lorena, 1304 - Conjunto 82, Cerqueira César, São Paulo - SP, 01424-004",
  hours: [
    { days: "Segunda a sexta", time: "9h às 19h" },
    { days: "Sábado", time: "9h às 13h" },
    { days: "Domingo e feriados", time: "Fechado" },
  ],
} as const;

export function mapsEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(LOCATION.mapsQuery)}&z=16&output=embed`;
}

export function mapsDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOCATION.mapsQuery)}`;
}

export function mapsPlaceUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION.mapsQuery)}`;
}
