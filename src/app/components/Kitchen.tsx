import { Clock, ChefHat, CheckCircle, AlertCircle } from 'lucide-react';

interface KitchenOrder {
  id: string;
  table: string;
  items: { name: string; quantity: number; notes?: string }[];
  time: string;
  priority: 'normal' | 'high';
  type: 'dine-in' | 'takeaway' | 'delivery';
}

const mockKitchenOrders: KitchenOrder[] = [
  {
    id: 'ORD-1234',
    table: 'Table 5',
    items: [
      { name: 'Nyama Choma - 1/2 Kg', quantity: 1 },
      { name: 'Ugali', quantity: 2 },
      { name: 'Sukuma Wiki', quantity: 1, notes: 'Extra onions' },
      { name: 'Soda (Coca-Cola/Fanta)', quantity: 2 }
    ],
    time: '8 min',
    priority: 'high',
    type: 'dine-in'
  },
  {
    id: 'ORD-1238',
    table: 'Takeaway',
    items: [
      { name: 'Beef Wet Fry', quantity: 2 },
      { name: 'Ugali', quantity: 2 }
    ],
    time: '5 min',
    priority: 'normal',
    type: 'takeaway'
  },
  {
    id: 'ORD-1236',
    table: 'Delivery',
    items: [
      { name: 'Chicken Kienyeji - 1/4', quantity: 2, notes: 'Well done' },
      { name: 'Mukimo', quantity: 2 },
      { name: 'Kenyan Chai', quantity: 3 }
    ],
    time: '3 min',
    priority: 'high',
    type: 'delivery'
  },
  {
    id: 'ORD-1239',
    table: 'Table 8',
    items: [
      { name: 'Beef Pilau', quantity: 2 },
      { name: 'Chapati (2 pcs)', quantity: 1 }
    ],
    time: '2 min',
    priority: 'normal',
    type: 'dine-in'
  }
];

export function Kitchen() {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'dine-in': return 'bg-blue-100 text-blue-700';
      case 'takeaway': return 'bg-green-100 text-green-700';
      case 'delivery': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Kitchen Display</h2>
          <p className="text-gray-500 mt-1">Active orders for preparation</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg">
            <ChefHat className="w-5 h-5" />
            <span className="font-medium">4 Active Orders</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockKitchenOrders.map((order) => (
          <div
            key={order.id}
            className={`bg-white rounded-lg border-2 ${
              order.priority === 'high' ? 'border-red-300 bg-red-50' : 'border-gray-200'
            } p-6`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900">{order.id}</h3>
                  {order.priority === 'high' && (
                    <AlertCircle className="w-4 h-4 text-red-600" />
                  )}
                </div>
                <p className="text-gray-600 font-medium">{order.table}</p>
                <span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${getTypeColor(order.type)}`}>
                  {order.type}
                </span>
              </div>
              <div className={`px-3 py-1 rounded-lg font-semibold ${
                parseInt(order.time) <= 5 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
              }`}>
                <Clock className="w-4 h-4 inline mr-1" />
                {order.time}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {order.items.map((item, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-3 py-2 bg-gray-50 rounded">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        <span className="inline-block w-6 h-6 bg-blue-600 text-white rounded-full text-center text-sm leading-6 mr-2">
                          {item.quantity}
                        </span>
                        {item.name}
                      </p>
                      {item.notes && (
                        <p className="text-sm text-orange-600 mt-1 ml-8 italic">Note: {item.notes}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
              <CheckCircle className="w-5 h-5" />
              Mark Ready
            </button>
          </div>
        ))}
      </div>

      {mockKitchenOrders.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No active orders in the kitchen</p>
        </div>
      )}
    </div>
  );
}