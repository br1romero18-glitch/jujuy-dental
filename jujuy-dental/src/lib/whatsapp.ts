import { clinicData } from "@/data/clinicData";

/** Arma el enlace de WhatsApp con el mensaje prellenado de clinicData. */
export function whatsappLink(message: string = clinicData.contact.whatsappMessage): string {
  return `https://wa.me/${clinicData.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicData.contact.address)}`;
}
