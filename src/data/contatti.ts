// Contatti pubblici del negozio. Finché un valore manca, in pagina compare un SEGNAPOSTO.
// Numero in formato internazionale, solo cifre (es. 39 per l'Italia, senza + né spazi): è leggibile nell'HTML.
export const whatsapp: { numero?: string; messaggio?: string } = {};

export const linkWhatsapp = whatsapp.numero
	? `https://wa.me/${whatsapp.numero}${whatsapp.messaggio ? `?text=${encodeURIComponent(whatsapp.messaggio)}` : ''}`
	: undefined;
