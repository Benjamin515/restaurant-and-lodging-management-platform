import { Users, Clock, DollarSign, CheckCircle } from 'lucide-react';

interface Table {
  id: number;
  number: string;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved';
  currentOrder?: {
    id: string;
    guests: number;
    duration: string;
    total: number;
  };
}

const mockTables: Table[] = [
  {
    id: 1,
    number: 'Table 1',
    capacity: 2,
    status: 'available'
  },
  {
    id: 2,
    number: 'Table 2',
    capacity: 4,
    status: 'occupied',
    currentOrder: {
      id: 'ORD-1237',
      guests: 3,
      duration: '45 min',
      total: 2350
    }
  },
  {
    id: 3,
    number: 'Table 3',
    capacity: 2,
    status: 'available'
  },
  {
    id: 4,
    number: 'Table 4',
    capacity: 6,
    status: 'reserved',
    currentOrder: {
      id: 'RSV-102',
      guests: 5,
      duration: 'Reserved 6:30 PM',
      total: 0
    }
  },
  {
    id: 5,
    number: 'Table 5',
    capacity: 4,
    status: 'occupied',
    currentOrder: {
      id: 'ORD-1234',
      guests: 4,
      duration: '28 min',
      total: 1590
    }
  },
  {
    id: 6,
    number: 'Table 6',
    capacity: 2,
    status: 'available'
  },
  {
    id: 7,
    number: 'Table 7',
    capacity: 8,
    status: 'occupied',
    currentOrder: {
      id: 'ORD-1240',
      guests: 7,
      duration: '15 min',
      total: 5400
    }
  },
  {
    id: 8,
    number: 'Table 8',
    capacity: 4,
    status: 'occupied',
    currentOrder: {
      id: 'ORD-1239',
      guests: 2,
      duration: '10 min',
      total: 860
    }
  },
  {
    id: 9,
    number: 'Table 9',
    capacity: 2,
    status: 'available'
  },
  {
    id: 10,
    number: 'Table 10',
    capacity: 4,
    status: 'reserved',
    currentOrder: {
      id: 'RSV-103',
      guests: 4,
      duration: 'Reserved 7:00 PM',
      total: 0
    }
  }
];

export function Tables() {
  const availableCount = mockTables.filter(t => t.status === 'available').length;
  const occupiedCount = mockTables.filter(t => t.status === 'occupied').length;
  const reservedCount = mockTables.filter(t => t.status === 'reserved').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 border-green-300';
      case 'occupied': return 'bg-blue-100 border-blue-300';
      case 'reserved': return 'bg-orange-100 border-orange-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-600 text-white';
      case 'occupied': return 'bg-blue-600 text-white';
      case 'reserved': return 'bg-orange-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Table Management</h2>
          <p className="text-gray-500 mt-1">Monitor and manage dining tables</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Available Tables</p>
              <p className="text-3xl font-semibold text-green-600">{availableCount}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Occupied Tables</p>
              <p className="text-3xl font-semibold text-blue-600">{occupiedCount}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Reserved Tables</p>
              <p className="text-3xl font-semibold text-orange-600">{reservedCount}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockTables.map((table) => (
          <div
            key={table.id}
            className={`rounded-lg border-2 p-6 transition-all hover:shadow-md cursor-pointer ${getStatusColor(table.status)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-1">{table.number}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>Capacity: {table.capacity}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(table.status)}`}>
                {table.status}
              </span>
            </div>

            {table.currentOrder && (
              <div className="bg-white rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Order ID:</span>
                  <span className="font-medium text-gray-900">{table.currentOrder.id}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Guests:</span>
                  <span className="font-medium text-gray-900">{table.currentOrder.guests}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Duration:
                  </span>
                  <span className="font-medium text-gray-900">{table.currentOrder.duration}</span>
                </div>
                
                {table.currentOrder.total > 0 && (
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      Total:
                    </span>
                    <span className="font-semibold text-gray-900">KES {table.currentOrder.total.toLocaleString()}</span>
                  </div>
                )}
              </div>
            )}

            {table.status === 'available' && (
              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Assign Table
              </button>
            )}

            {table.status === 'occupied' && (
              <button className="w-full mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                Close Bill
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}