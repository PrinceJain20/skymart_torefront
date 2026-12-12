const image = (id) => `https://images.unsplash.com/${id}?w=800&q=85&fit=crop`

const rawProducts = [
  ['Wireless Bluetooth Headphones', 'Electronics', 99.99, 120, 'photo-1505740420928-5e560c06d30e', 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.'],
  ['Smart Watch Series 5', 'Electronics', 299.99, 85, 'photo-1523275335684-37898b6baf30'],
  ['Comfortable Cotton T-Shirt', 'Clothing', 24.99, 200, 'photo-1521572163474-6864f9cf17ab'],
  ['Ergonomic Office Chair', 'Furniture', 199.99, 65, 'photo-1586023492125-27b2c045efd7', 'A supportive, ergonomic chair designed for long days at your desk.'],
  ['Stainless Steel Water Bottle', 'Home', 34.99, 150, 'photo-1602143407151-7111542de6e8'],
  ['Professional Camera Lens', 'Electronics', 599.99, 45, 'photo-1606983340126-99ab4feaa64a'],
  ['Running Shoes', 'Clothing', 129.99, 180, 'photo-1542291026-7eec264c27ff'],
  ['Modern Coffee Table', 'Furniture', 149.99, 90, 'photo-1586023492125-27b2c045efd7'],
  ['Aromatherapy Essential Oil Diffuser', 'Home', 49.99, 110, 'photo-1578662996442-48f60103fc96'],
  ['Wireless Gaming Mouse', 'Electronics', 79.99, 95, 'photo-1527814050087-3793815479db'],
  ['Yoga Mat', 'Sports', 39.99, 130, 'photo-1544367567-0f2fcb009e0b'],
  ['Leather Wallet', 'Accessories', 29.99, 75, 'photo-1553062407-98eeb64c6a62'],
  ['4K Ultra HD Monitor', 'Electronics', 349.99, 88, 'photo-1527443224154-c4a3942d3acf'],
  ['Mechanical Keyboard', 'Electronics', 149.99, 142, 'photo-1587829741301-dc798b83add3'],
  ['Portable Power Bank', 'Electronics', 49.99, 203, 'photo-1586953208448-b95a79798f07'],
  ['Wireless Earbuds', 'Electronics', 89.99, 167, 'photo-1590658268037-6bf12165a8df'],
  ['Smart Home Hub', 'Electronics', 129.99, 134, 'photo-1558618666-fcd25c85cd64'],
  ['Fitness Tracker', 'Electronics', 79.99, 189, 'photo-1575311373937-040b8e1fd5b6'],
  ['Bluetooth Speaker', 'Electronics', 69.99, 156, 'photo-1608043152269-423dbba4e7e1'],
  ['Gaming Headset', 'Electronics', 119.99, 98, 'photo-1599669454699-248893623440'],
  ['Digital Camera', 'Electronics', 449.99, 112, 'photo-1502920917128-1aa500764cbd'],
  ['Tablet Stand', 'Accessories', 29.99, 87, 'photo-1586953208448-b95a79798f07'],
  ['Desk Lamp', 'Home', 39.99, 145, 'photo-1507003211169-0a1dd7228f2d'],
  ['Backpack', 'Accessories', 59.99, 178, 'photo-1553062407-98eeb64c6a62'],
  ['Coffee Maker', 'Home', 89.99, 203, 'photo-1495474472287-4d71bcdd2085'],
  ['Dumbbells Set', 'Sports', 79.99, 134, 'photo-1571019613454-1cb2f99b2d8b'],
  ['Sunglasses', 'Accessories', 49.99, 156, 'photo-1572635196237-14b3f281503f'],
  ['Bookshelf', 'Furniture', 129.99, 92, 'photo-1586023492125-27b2c045efd7'],
  ['Wireless Charger', 'Electronics', 24.99, 189, 'photo-1586953208448-b95a79798f07'],
  ['Throw Blanket', 'Home', 34.99, 167, 'photo-1586023492125-27b2c045efd7'],
  ['Resistance Bands Set', 'Sports', 19.99, 145, 'photo-1571019613454-1cb2f99b2d8b'],
  ['Wall Clock', 'Home', 39.99, 98, 'photo-1563861826100-9cb868fdbe1c'],
  ['Phone Case', 'Accessories', 14.99, 234, 'photo-1565849904461-04a58ad377e0'],
  ['Floor Lamp', 'Home', 79.99, 87, 'photo-1507003211169-0a1dd7228f2d'],
  ['Protein Powder', 'Sports', 49.99, 312, 'photo-1571019613454-1cb2f99b2d8b'],
  ['Desk Organizer', 'Home', 24.99, 145, 'photo-1586953208448-b95a79798f07'],
  ['Wireless Router', 'Electronics', 99.99, 178, 'photo-1544197150-b99a580bb7a8'],
  ['Pillow Set', 'Home', 39.99, 156, 'photo-1586023492125-27b2c045efd7'],
  ['Tennis Racket', 'Sports', 89.99, 89, 'photo-1551698618-1dfe5d97d256'],
  ['Candles Set', 'Home', 29.99, 203, 'photo-1603006905003-be475563bc59'],
  ['External Hard Drive', 'Electronics', 79.99, 167, 'photo-1606230962358-1ba839e6e4aa'],
  ['Yoga Blocks', 'Sports', 19.99, 134, 'photo-1544367567-0f2fcb009e0b'],
  ['Picture Frame', 'Home', 24.99, 98, 'photo-1578662996442-48f60103fc96'],
  ['Bike Helmet', 'Sports', 49.99, 145, 'photo-1571019613454-1cb2f99b2d8b'],
  ['Air Purifier', 'Home', 149.99, 187, 'photo-1586201375761-83865001e31c'],
  ['Webcam', 'Electronics', 59.99, 156, 'photo-1587825140708-dfaf72ae4b04'],
  ['Plant Pot', 'Home', 19.99, 123, 'photo-1485955900006-10f4d324d411'],
  ['Swim Goggles', 'Sports', 14.99, 178, 'photo-1571019613454-1cb2f99b2d8b'],
  ['Notebook Set', 'Accessories', 12.99, 145, 'photo-1531346878377-a5be20888e57'],
  ['Wall Art', 'Home', 39.99, 87, 'photo-1578662996442-48f60103fc96'],
]

const ratingOverrides = { 1: 4.5, 2: 4.6, 4: 4.9, 6: 4.9, 9: 4.8, 13: 4.9, 14: 4.8 }

export const products = rawProducts.map(([name, category, price, reviews, photo, description], index) => {
  const id = index + 1
  const rating = ratingOverrides[id] ?? Number((4.1 + ((id * 3) % 7) / 10).toFixed(1))
  return {
    id,
    name,
    category,
    price,
    reviews,
    rating,
    image: image(photo),
    description: description || `${name} made for everyday use, with considered details and a practical, easy-to-love design.`,
  }
})

export const categories = [
  { name: 'Electronics', slug: 'electronics', emoji: '💻', count: 17 },
  { name: 'Clothing', slug: 'clothing', emoji: '📦', count: 2 },
  { name: 'Furniture', slug: 'furniture', emoji: '📦', count: 3 },
  { name: 'Home', slug: 'home', emoji: '📦', count: 14 },
  { name: 'Sports', slug: 'sports', emoji: '📦', count: 8 },
  { name: 'Accessories', slug: 'accessories', emoji: '📦', count: 6 },
]
