// Pure data — safe to import from client components (no server-only deps).
// The editable content of the site. Admin edits overwrite the image fields.
// These defaults are used on first run and whenever Blob is unavailable
// (e.g. local dev without a token), so the site always renders.
export const CONTENT_PATH = "luxe/content.json";

export const defaultContent = {
  hero: {
    image:
      "https://images.unsplash.com/photo-1733470324488-d0e10d014d80?auto=format&fit=crop&w=900&q=80",
  },
  about: {
    image:
      "https://images.unsplash.com/photo-1733209484732-6b094322a89f?auto=format&fit=crop&w=900&q=80",
  },
  categories: [
    {
      name: "Luxury Pret",
      desc: "Statement formals for special evenings",
      img: "https://images.unsplash.com/photo-1733731402869-57e0cce24aea?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Lawn Collection",
      desc: "Breathable everyday elegance",
      img: "https://images.unsplash.com/photo-1701252072712-e939599623f2?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Embroidered 3-Piece",
      desc: "Shirt, trouser & dupatta sets",
      img: "https://images.unsplash.com/photo-1707576618343-26a1b377ca7a?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Formal & Bridal",
      desc: "Heavily worked occasion wear",
      img: "https://images.unsplash.com/photo-1747847471517-952a3eb93a89?auto=format&fit=crop&w=700&q=80",
    },
  ],
  products: [
    {
      name: "Rosewood Embroidered 3-Piece",
      price: "Rs 6,900",
      tag: "Bestseller",
      detail: "Embroidered shirt, trouser & dupatta",
      available: true,
      img: "https://images.unsplash.com/photo-1733470381571-c3d082e68457?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Ivory Chikankari Lawn",
      price: "Rs 4,500",
      tag: "New",
      detail: "Delicate chikankari on soft lawn",
      available: true,
      img: "https://images.unsplash.com/photo-1733470381591-c5dfb9df3c3d?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Blush Organza Formal",
      price: "Rs 9,200",
      tag: "Luxury",
      detail: "Organza formal with hand detailing",
      available: true,
      img: "https://images.unsplash.com/photo-1705920824583-0e783235394d?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Gold Zari Festive Suit",
      price: "Rs 8,400",
      tag: "Festive",
      detail: "Festive zari work, ready to wear",
      available: true,
      img: "https://images.unsplash.com/photo-1597983073540-684a10b15ab1?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Peach Printed Lawn 2-Piece",
      price: "Rs 3,800",
      tag: "Summer",
      detail: "Printed lawn shirt & trouser",
      available: true,
      img: "https://images.unsplash.com/photo-1733209590486-4ed0bfcbc52a?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Mauve Hand-worked Pret",
      price: "Rs 7,600",
      tag: "Limited",
      detail: "Hand-worked luxury pret piece",
      available: true,
      img: "https://images.unsplash.com/photo-1733209589578-97136bee7d7a?auto=format&fit=crop&w=700&q=80",
    },
  ],
};
