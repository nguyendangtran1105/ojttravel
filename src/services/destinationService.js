// Mock destinations data
const DESTINATIONS = [
  {
    id: 1,
    name: 'Tokyo',
    description: 'A vibrant metropolis blending tradition and modern life.',
    image: 'https://www.themanual.com/wp-content/uploads/sites/9/2017/10/tokyo-tower.jpg?p=1',
    region: 'Kanto',
    basePrice: 15000000, // VND
    priceOptions: [
      { id: 1, name: 'Cơ bản', price: 15000000, duration: '3 ngày 2 đêm' },
      { id: 2, name: 'Tiêu chuẩn', price: 22000000, duration: '5 ngày 4 đêm' },
      { id: 3, name: 'Cao cấp', price: 35000000, duration: '7 ngày 6 đêm' },
    ],
  },
  {
    id: 2,
    name: 'Kyoto',
    description: 'Historic city known for temples, shrines, and traditional culture.',
    image: 'https://handluggageonly.co.uk/wp-content/uploads/2017/05/iStock-509472000.jpg',
    region: 'Kansai',
    basePrice: 12000000,
    priceOptions: [
      { id: 1, name: 'Cơ bản', price: 12000000, duration: '3 ngày 2 đêm' },
      { id: 2, name: 'Tiêu chuẩn', price: 18000000, duration: '5 ngày 4 đêm' },
      { id: 3, name: 'Cao cấp', price: 28000000, duration: '7 ngày 6 đêm' },
    ],
  },
  {
    id: 3,
    name: 'Shirakawago',
    description: 'UNESCO World Heritage village famous for gassho-zukuri houses.',
    image: 'https://res.cloudinary.com/jnto/image/upload/w_2064,h_1300,f_auto,fl_lossy,q_auto,c_fill,q_auto/v1/media/filer_public/71/e3/71e3f255-e44c-46a5-a330-1c19359ae1f9/shirakawa-go-kv_wh9o1w',
    region: 'Chubu',
    basePrice: 10000000,
    priceOptions: [
      { id: 1, name: 'Cơ bản', price: 10000000, duration: '2 ngày 1 đêm' },
      { id: 2, name: 'Tiêu chuẩn', price: 15000000, duration: '3 ngày 2 đêm' },
      { id: 3, name: 'Cao cấp', price: 22000000, duration: '4 ngày 3 đêm' },
    ],
  },
  {
    id: 4,
    name: 'Hokkaido',
    description: 'Northern island known for nature, snow festivals, and fresh seafood.',
    image: 'https://www.27vakantiedagen.nl/wp-content/uploads/2016/05/japan-hokkaido.jpg',
    region: 'Hokkaido',
    basePrice: 18000000,
    priceOptions: [
      { id: 1, name: 'Cơ bản', price: 18000000, duration: '4 ngày 3 đêm' },
      { id: 2, name: 'Tiêu chuẩn', price: 25000000, duration: '6 ngày 5 đêm' },
      { id: 3, name: 'Cao cấp', price: 38000000, duration: '8 ngày 7 đêm' },
    ],
  },
];

export async function getDestinations() {
  // Simulate async operation
  return Promise.resolve(DESTINATIONS);
}

export async function getDestinationById(id) {
  const destination = DESTINATIONS.find((d) => d.id === Number(id));
  return Promise.resolve(destination || null);
}
