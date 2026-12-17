// Contatti pubblici del negozio. Finché un valore manca, in pagina compare un SEGNAPOSTO.
// Numero in formato internazionale, col prefisso (es. +39 per l'Italia): è leggibile nell'HTML.
export const whatsapp: { numero?: string; messaggio?: string } = {};

const numero = whatsapp.numero?.replace(/\D/g, ''); // wa.me vuole solo cifre: toglie +, spazi e trattini.
export const linkWhatsapp = numero
	? `https://wa.me/${numero}${whatsapp.messaggio ? `?text=${encodeURIComponent(whatsapp.messaggio)}` : ''}`
	: undefined;
