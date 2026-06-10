export const openWhatsApp = (message: string) => {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/51933191484?text=${encoded}`, '_blank');
};
