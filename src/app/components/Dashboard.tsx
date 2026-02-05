import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  ShoppingBag,
  Hotel,
  UtensilsCrossed,
  Clock
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { name: 'Mon', restaurant: 2400, lodging: 1200 },
  { name: 'Tue', restaurant: 1398, lodging: 980 },
  { name: 'Wed', restaurant: 3800, lodging: 1400 },
  { name: 'Thu', restaurant: 3908, lodging: 1600 },
  { name: 'Fri', restaurant: 4800, lodging: 2100 },
  { name: 'Sat', restaurant: 5200, lodging: 2400 },
  { name: 'Sun', restaurant: 4300, lodging: 1900 },
];

const orderData = [
  { name: 'Mon', dineIn: 45, takeaway: 28, delivery: 15 },
  { name: 'Tue', dineIn: 38, takeaway: 25, delivery: 12 },
  { name: 'Wed', dineIn: 52, takeaway: 32, delivery: 18 },
  { name: 'Thu', dineIn: 58, takeaway: 35, delivery: 20 },
  { name: 'Fri', dineIn: 65, takeaway: 42, delivery: 25 },
  { name: 'Sat', dineIn: 72, takeaway: 48, delivery: 28 },
  { name: 'Sun', dineIn: 60, takeaway: 38, delivery: 22 },
];

const recentOrders = [
  { id: 'ORD-1234', type: 'Dine-in', table: 'Table 5', amount: 1590, status: 'preparing', time: '2 min ago' },
  { id: 'ORD-1235', type: 'Takeaway', table: '-', amount: 920, status: 'ready', time: '5 min ago' },
  { id: 'ORD-1236', type: 'Delivery', table: '-', amount: 1650, status: 'delivered', time: '12 min ago' },
  { id: 'ORD-1237', type: 'Dine-in', table: 'Table 2', amount: 720, status: 'completed', time: '18 min ago' },
];

const upcomingBookings = [
  { id: 'BKG-401', room: 'Room 101', guest: 'John Smith', checkIn: 'Today, 3:00 PM', nights: 2 },
  { id: 'BKG-402', room: 'Room 203', guest: 'Sarah Johnson', checkIn: 'Tomorrow, 2:00 PM', nights: 1 },
  { id: 'BKG-403', room: 'Room 105', guest: 'Mike Brown', checkIn: 'Feb 6, 4:00 PM', nights: 3 },
];

export function Dashboard() {
  const stats = [
    { 
      label: 'Today\'s Revenue', 
      value: 'KES 127,450', 
      change: '+12.5%', 
      icon: DollarSign, 
      color: 'bg-green-50 text-green-600',
      trend: 'up'
    },
    { 
      label: 'Active Orders', 
      value: '18', 
      change: '6 pending', 
      icon: ShoppingBag, 
      color: 'bg-blue-50 text-blue-600',
      trend: 'neutral'
    },
    { 
      label: 'Occupied Rooms', 
      value: '6/10', 
      change: '60% occupancy', 
      icon: Hotel, 
      color: 'bg-purple-50 text-purple-600',
      trend: 'neutral'
    },
    { 
      label: 'Tables Occupied', 
      value: '12/20', 
      change: '8 available', 
      icon: UtensilsCrossed, 
      color: 'bg-orange-50 text-orange-600',
      trend: 'neutral'
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                {stat.trend === 'up' && (
                  <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="text-2xl font-semibold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
              {stat.trend === 'neutral' && (
                <div className="text-sm text-gray-400 mt-2">{stat.change}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Weekly Revenue</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="restaurant" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Area type="monotone" dataKey="lodging" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-600">Restaurant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-sm text-gray-600">Lodging</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Order Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={orderData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip />
              <Bar dataKey="dineIn" fill="#3b82f6" />
              <Bar dataKey="takeaway" fill="#10b981" />
              <Bar dataKey="delivery" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-600">Dine-in</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-600">Takeaway</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-sm text-gray-600">Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">{order.id}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      order.status === 'preparing' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'ready' ? 'bg-green-100 text-green-700' :
                      order.status === 'delivered' ? 'bg-purple-100 text-purple-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {order.type} {order.table !== '-' && `• ${order.table}`}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">KES {order.amount.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {order.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Upcoming Check-ins</h3>
          <div className="space-y-3">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">{booking.room}</span>
                    <span className="text-xs text-gray-500">• {booking.id}</span>
                  </div>
                  <div className="text-sm text-gray-700">{booking.guest}</div>
                  <div className="text-sm text-gray-500">{booking.checkIn}</div>
                </div>
                <div className="text-right">
                  <div className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                    {booking.nights} {booking.nights === 1 ? 'night' : 'nights'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}