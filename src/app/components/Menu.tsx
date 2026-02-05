import { useState } from 'react';
import { Plus, Search, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

const mockMenuItems: MenuItem[] = [
  {
    id: 'ITM-001',
    name: 'Nyama Choma - 1/2 Kg',
    description: 'Grilled goat meat, served with kachumbari and ugali',
    price: 1200,
    category: 'Kenyan Dishes',
    available: true
  },
  {
    id: 'ITM-002',
    name: 'Beef Wet Fry',
    description: 'Tender beef in rich gravy, served with ugali or rice',
    price: 450,
    category: 'Kenyan Dishes',
    available: true
  },
  {
    id: 'ITM-003',
    name: 'Chicken Kienyeji - 1/4',
    description: 'Free-range chicken quarter, served with ugali',
    price: 550,
    category: 'Kenyan Dishes',
    available: true
  },
  {
    id: 'ITM-004',
    name: 'Fish & Chips (Tilapia)',
    description: 'Deep-fried whole tilapia with chips',
    price: 650,
    category: 'Seafood',
    available: true
  },
  {
    id: 'ITM-005',
    name: 'Beef Pilau',
    description: 'Spiced rice with tender beef, served with kachumbari',
    price: 400,
    category: 'Rice Dishes',
    available: true
  },
  {
    id: 'ITM-006',
    name: 'Chicken Biryani',
    description: 'Coastal-style fragrant rice with chicken',
    price: 500,
    category: 'Rice Dishes',
    available: false
  },
  {
    id: 'ITM-007',
    name: 'Githeri Special',
    description: 'Boiled maize and beans with vegetables',
    price: 250,
    category: 'Kenyan Dishes',
    available: true
  },
  {
    id: 'ITM-008',
    name: 'Mukimo',
    description: 'Mashed potatoes, peas, and greens',
    price: 200,
    category: 'Sides',
    available: true
  },
  {
    id: 'ITM-009',
    name: 'Ugali',
    description: 'Maize meal staple',
    price: 50,
    category: 'Sides',
    available: true
  },
  {
    id: 'ITM-010',
    name: 'Chapati (2 pcs)',
    description: 'Soft layered flatbread',
    price: 60,
    category: 'Sides',
    available: true
  },
  {
    id: 'ITM-011',
    name: 'Sukuma Wiki',
    description: 'Sautéed kale with tomatoes and onions',
    price: 150,
    category: 'Vegetables',
    available: true
  },
  {
    id: 'ITM-012',
    name: 'Chips Masala',
    description: 'Spiced potato chips',
    price: 250,
    category: 'Sides',
    available: true
  },
  {
    id: 'ITM-013',
    name: 'Samosa Mix (4 pcs)',
    description: 'Beef and vegetable samosas',
    price: 120,
    category: 'Snacks',
    available: true
  },
  {
    id: 'ITM-014',
    name: 'Mandazi (4 pcs)',
    description: 'Sweet fried dough',
    price: 80,
    category: 'Snacks',
    available: true
  },
  {
    id: 'ITM-015',
    name: 'Kenyan Chai',
    description: 'Traditional milky spiced tea',
    price: 50,
    category: 'Hot Beverages',
    available: true
  },
  {
    id: 'ITM-016',
    name: 'Coffee (Cup)',
    description: 'Kenyan coffee',
    price: 80,
    category: 'Hot Beverages',
    available: true
  },
  {
    id: 'ITM-017',
    name: 'Stoney Tangawizi',
    description: 'Ginger flavored soda',
    price: 80,
    category: 'Soft Drinks',
    available: true
  },
  {
    id: 'ITM-018',
    name: 'Soda (Coca-Cola/Fanta)',
    description: 'Assorted sodas',
    price: 70,
    category: 'Soft Drinks',
    available: true
  },
  {
    id: 'ITM-019',
    name: 'Fresh Juice (Passion)',
    description: 'Freshly squeezed passion fruit juice',
    price: 150,
    category: 'Fresh Juices',
    available: true
  },
  {
    id: 'ITM-020',
    name: 'Fresh Juice (Mango)',
    description: 'Freshly squeezed mango juice',
    price: 150,
    category: 'Fresh Juices',
    available: true
  },
  {
    id: 'ITM-021',
    name: 'Bottled Water (500ml)',
    description: 'Purified drinking water',
    price: 40,
    category: 'Soft Drinks',
    available: true
  }
];

export function Menu() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [menuItems, setMenuItems] = useState(mockMenuItems);

  const categories = ['All', ...Array.from(new Set(mockMenuItems.map(item => item.category)))];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAvailability = (id: string) => {
    setMenuItems(items =>
      items.map(item =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Menu Management</h2>
          <p className="text-gray-500 mt-1">Manage your restaurant menu items</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          Add Item
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                </div>
                <span className="inline-block px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded">
                  {item.category}
                </span>
              </div>
              <div className="text-xl font-semibold text-gray-900">
                KES {item.price.toLocaleString()}
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">{item.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => toggleAvailability(item.id)}
                className="flex items-center gap-2"
              >
                {item.available ? (
                  <>
                    <ToggleRight className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-600">Available</span>
                  </>
                ) : (
                  <>
                    <ToggleLeft className="w-5 h-5 text-gray-400" />
                    <span className="text-sm font-medium text-gray-400">Unavailable</span>
                  </>
                )}
              </button>
              
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No menu items found</p>
        </div>
      )}
    </div>
  );
}