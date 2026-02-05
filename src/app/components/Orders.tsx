import { useState } from 'react';
import { Plus, Search, Filter, Clock, CheckCircle, XCircle, Package } from 'lucide-react';

type OrderType = 'all' | 'dine-in' | 'takeaway' | 'delivery';
type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

interface Order {
  id: string;
  type: 'dine-in' | 'takeaway' | 'delivery';
  customer: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: OrderStatus;
  time: string;
  table?: string;
  address?: string;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-1234',
    type: 'dine-in',
    customer: 'Table 5',
    items: [
      { name: 'Nyama Choma - 1/2 Kg', quantity: 1, price: 1200 },
      { name: 'Ugali', quantity: 2, price: 50 },
      { name: 'Sukuma Wiki', quantity: 1, price: 150 },
      { name: 'Soda (Coca-Cola/Fanta)', quantity: 2, price: 70 }
    ],
    total: 1590,
    status: 'preparing',
    time: '12:30 PM',
    table: 'Table 5'
  },
  {
    id: 'ORD-1235',
    type: 'takeaway',
    customer: 'Peter Mwangi',
    items: [
      { name: 'Beef Pilau', quantity: 2, price: 400 },
      { name: 'Chapati (2 pcs)', quantity: 2, price: 60 }
    ],
    total: 920,
    status: 'ready',
    time: '12:25 PM'
  },
  {
    id: 'ORD-1236',
    type: 'delivery',
    customer: 'Anne Wanjiru',
    items: [
      { name: 'Chicken Kienyeji - 1/4', quantity: 2, price: 550 },
      { name: 'Mukimo', quantity: 2, price: 200 },
      { name: 'Kenyan Chai', quantity: 3, price: 50 }
    ],
    total: 1650,
    status: 'pending',
    time: '12:35 PM',
    address: 'Kilimani, Argwings Kodhek Road, Nairobi'
  },
  {
    id: 'ORD-1237',
    type: 'dine-in',
    customer: 'Table 2',
    items: [
      { name: 'Fish & Chips (Tilapia)', quantity: 1, price: 650 },
      { name: 'Soda (Coca-Cola/Fanta)', quantity: 1, price: 70 }
    ],
    total: 720,
    status: 'completed',
    time: '11:45 AM',
    table: 'Table 2'
  },
  {
    id: 'ORD-1238',
    type: 'takeaway',
    customer: 'James Omondi',
    items: [
      { name: 'Beef Wet Fry', quantity: 2, price: 450 },
      { name: 'Ugali', quantity: 2, price: 50 }
    ],
    total: 1000,
    status: 'preparing',
    time: '12:40 PM'
  }
];

export function Orders() {
  const [selectedType, setSelectedType] = useState<OrderType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = mockOrders.filter(order => {
    const matchesType = selectedType === 'all' || order.type === selectedType;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'preparing': return 'bg-blue-100 text-blue-700';
      case 'ready': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'dine-in': return 'bg-blue-50 text-blue-600';
      case 'takeaway': return 'bg-green-50 text-green-600';
      case 'delivery': return 'bg-orange-50 text-orange-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Orders</h2>
          <p className="text-gray-500 mt-1">Manage all restaurant orders</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          New Order
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex gap-2">
            {(['all', 'dine-in', 'takeaway', 'delivery'] as OrderType[]).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className={`bg-white rounded-lg border border-gray-200 p-6 cursor-pointer transition-all hover:shadow-md ${
                selectedOrder?.id === order.id ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-900">{order.id}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(order.type)}`}>
                      {order.type}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-gray-600">{order.customer}</p>
                  {order.address && (
                    <p className="text-sm text-gray-500 mt-1">{order.address}</p>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-xl font-semibold text-gray-900">KES {order.total.toLocaleString()}</div>
                  <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <Clock className="w-4 h-4" />
                    {order.time}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-gray-900 font-medium">
                      KES {(item.quantity * item.price).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Order Details Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-8">
            {selectedOrder ? (
              <>
                <h3 className="font-semibold text-gray-900 mb-4">Order Details</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm text-gray-500">Order ID</label>
                    <p className="font-medium text-gray-900">{selectedOrder.id}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Customer</label>
                    <p className="font-medium text-gray-900">{selectedOrder.customer}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Type</label>
                    <div className="mt-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(selectedOrder.type)}`}>
                        {selectedOrder.type}
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Status</label>
                    <div className="mt-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedOrder.status)}`}>
                        {selectedOrder.status}
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Time</label>
                    <p className="font-medium text-gray-900">{selectedOrder.time}</p>
                  </div>
                  
                  {selectedOrder.address && (
                    <div>
                      <label className="text-sm text-gray-500">Delivery Address</label>
                      <p className="font-medium text-gray-900">{selectedOrder.address}</p>
                    </div>
                  )}
                </div>
                
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Mark as Ready
                  </button>
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <Package className="w-5 h-5" />
                    Print Receipt
                  </button>
                  <button className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                    <XCircle className="w-5 h-5" />
                    Cancel Order
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center text-gray-500 py-8">
                Select an order to view details
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}