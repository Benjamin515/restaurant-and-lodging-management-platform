import { useState } from 'react';
import { 
  Home, 
  UtensilsCrossed, 
  Hotel, 
  Settings,
  ShoppingBag,
  Truck,
  ChefHat,
  LayoutGrid
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Orders } from './components/Orders';
import { Menu } from './components/Menu';
import { Kitchen } from './components/Kitchen';
import { Tables } from './components/Tables';
import { Rooms } from './components/Rooms';
import { Bookings } from './components/Bookings';
import { SettingsPanel } from './components/SettingsPanel';

type View = 'dashboard' | 'orders' | 'menu' | 'kitchen' | 'tables' | 'rooms' | 'bookings' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
    { id: 'kitchen', label: 'Kitchen', icon: ChefHat },
    { id: 'tables', label: 'Tables', icon: LayoutGrid },
    { id: 'rooms', label: 'Rooms', icon: Hotel },
    { id: 'bookings', label: 'Bookings', icon: Truck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'orders':
        return <Orders />;
      case 'menu':
        return <Menu />;
      case 'kitchen':
        return <Kitchen />;
      case 'tables':
        return <Tables />;
      case 'rooms':
        return <Rooms />;
      case 'bookings':
        return <Bookings />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-gray-900">Property Manager</h1>
          <p className="text-sm text-gray-500 mt-1">Restaurant & Lodging</p>
        </div>
        
        <nav className="flex-1 p-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">A</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">Manager</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {renderView()}
      </div>
    </div>
  );
}
