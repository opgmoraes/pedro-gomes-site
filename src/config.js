export const profile = {
  displayName: 'Pedro Gomes',
  whatsapp: '5561936182176',
  email: 'pedrogm.dev@gmail.com',
  github: '',
  linkedin: '',
  instagram: '',
  photo: '',
  forBuildersUrl: 'https://opgmoraes.github.io/for-builders/',
  orcaUrl: '',
};

export function whatsappUrl(message = 'Olá, Pedro! Quero conversar sobre um projeto.') {
  if (!profile.whatsapp) return null;
  const digits = profile.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}


