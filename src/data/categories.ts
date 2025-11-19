export type Category = {
  id: string;
  slug: string;
  name: string;
  image?: string;
};

export const CATEGORIES: Category[] = [
  { id: 'espacios',  slug: 'espacios',  name: 'Espacios',  image: '/assets/cat/espacios.jpg' },
  { id: 'catering',  slug: 'catering',  name: 'Catering',  image: '/assets/cat/catering.jpg' },
  { id: 'musica',    slug: 'musica',    name: 'Música',    image: '/assets/cat/musica.jpg' },
  { id: 'luces',     slug: 'luces',     name: 'Luces',     image: '/assets/cat/luces.jpg' },
];
