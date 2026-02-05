import { Bed, Users, DollarSign, Wifi, Coffee, Tv, Wind } from 'lucide-react';

interface Room {
  id: number;
  number: string;
  type: string;
  capacity: number;
  pricePerNight: number;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  amenities: string[];
  currentGuest?: {
    name: string;
    checkIn: string;
    checkOut: string;
    nights: number;
  };
}

const mockRooms: Room[] = [
  {
    id: 1,
    number: '101',
    type: 'Single Room - Self Contained',
    capacity: 1,
    pricePerNight: 2500,
    status: 'available',
    amenities: ['wifi', 'tv', 'ac']
  },
  {
    id: 2,
    number: '102',
    type: 'Double Room - Self Contained',
    capacity: 2,
    pricePerNight: 3500,
    status: 'occupied',
    amenities: ['wifi', 'tv', 'ac', 'coffee'],
    currentGuest: {
      name: 'Catherine Wanjiku',
      checkIn: 'Feb 3, 2026',
      checkOut: 'Feb 5, 2026',
      nights: 2
    }
  },
  {
    id: 3,
    number: '103',
    type: 'Twin Room - Self Contained',
    capacity: 2,
    pricePerNight: 3500,
    status: 'available',
    amenities: ['wifi', 'tv', 'ac']
  },
  {
    id: 4,
    number: '104',
    type: 'Deluxe Double - Self Contained',
    capacity: 2,
    pricePerNight: 4500,
    status: 'reserved',
    amenities: ['wifi', 'tv', 'ac', 'coffee'],
    currentGuest: {
      name: 'David Otieno',
      checkIn: 'Feb 5, 2026',
      checkOut: 'Feb 6, 2026',
      nights: 1
    }
  },
  {
    id: 5,
    number: '105',
    type: 'Triple Room - Self Contained',
    capacity: 3,
    pricePerNight: 4200,
    status: 'occupied',
    amenities: ['wifi', 'tv', 'ac', 'coffee'],
    currentGuest: {
      name: 'Grace Nyambura',
      checkIn: 'Feb 2, 2026',
      checkOut: 'Feb 5, 2026',
      nights: 3
    }
  },
  {
    id: 6,
    number: '201',
    type: 'Single Room - Self Contained',
    capacity: 1,
    pricePerNight: 2800,
    status: 'available',
    amenities: ['wifi', 'tv', 'ac']
  },
  {
    id: 7,
    number: '202',
    type: 'Double Room - Self Contained',
    capacity: 2,
    pricePerNight: 3800,
    status: 'maintenance',
    amenities: ['wifi', 'tv', 'ac', 'coffee']
  },
  {
    id: 8,
    number: '203',
    type: 'Executive Suite - Self Contained',
    capacity: 3,
    pricePerNight: 6500,
    status: 'occupied',
    amenities: ['wifi', 'tv', 'ac', 'coffee'],
    currentGuest: {
      name: 'Michael Kiplagat',
      checkIn: 'Feb 3, 2026',
      checkOut: 'Feb 7, 2026',
      nights: 4
    }
  },
  {
    id: 9,
    number: '204',
    type: 'Family Suite - Self Contained',
    capacity: 4,
    pricePerNight: 7000,
    status: 'available',
    amenities: ['wifi', 'tv', 'ac', 'coffee']
  },
  {
    id: 10,
    number: '205',
    type: 'Deluxe Double - Self Contained',
    capacity: 2,
    pricePerNight: 4500,
    status: 'available',
    amenities: ['wifi', 'tv', 'ac', 'coffee']
  }
];

export function Rooms() {
  const availableCount = mockRooms.filter(r => r.status === 'available').length;
  const occupiedCount = mockRooms.filter(r => r.status === 'occupied').length;
  const reservedCount = mockRooms.filter(r => r.status === 'reserved').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 border-green-300';
      case 'occupied': return 'bg-blue-100 border-blue-300';
      case 'reserved': return 'bg-orange-100 border-orange-300';
      case 'maintenance': return 'bg-red-100 border-red-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-600 text-white';
      case 'occupied': return 'bg-blue-600 text-white';
      case 'reserved': return 'bg-orange-600 text-white';
      case 'maintenance': return 'bg-red-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'wifi': return <Wifi className="w-4 h-4" />;
      case 'tv': return <Tv className="w-4 h-4" />;
      case 'ac': return <Wind className="w-4 h-4" />;
      case 'coffee': return <Coffee className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Room Management</h2>
          <p className="text-gray-500 mt-1">Monitor and manage lodging rooms</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Rooms</p>
              <p className="text-3xl font-semibold text-gray-900">{mockRooms.length}</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <Bed className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Available</p>
              <p className="text-3xl font-semibold text-green-600">{availableCount}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Bed className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Occupied</p>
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
              <p className="text-sm text-gray-500 mb-1">Occupancy</p>
              <p className="text-3xl font-semibold text-purple-600">
                {Math.round(((occupiedCount + reservedCount) / mockRooms.length) * 100)}%
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockRooms.map((room) => (
          <div
            key={room.id}
            className={`rounded-lg border-2 p-6 transition-all hover:shadow-md cursor-pointer ${getStatusColor(room.status)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-1">Room {room.number}</h3>
                <p className="text-sm text-gray-600">{room.type}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(room.status)}`}>
                {room.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>Capacity: {room.capacity}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-gray-900">KES {room.pricePerNight.toLocaleString()}/night</span>
              </div>

              <div className="flex items-center gap-2">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="p-1.5 bg-white rounded text-gray-600">
                    {getAmenityIcon(amenity)}
                  </div>
                ))}
              </div>
            </div>

            {room.currentGuest && (
              <div className="bg-white rounded-lg p-4 space-y-2 mb-4">
                <div className="font-medium text-gray-900">{room.currentGuest.name}</div>
                <div className="text-sm text-gray-600">
                  <div>Check-in: {room.currentGuest.checkIn}</div>
                  <div>Check-out: {room.currentGuest.checkOut}</div>
                  <div className="mt-2 px-2 py-1 bg-blue-100 text-blue-700 rounded inline-block text-xs font-medium">
                    {room.currentGuest.nights} {room.currentGuest.nights === 1 ? 'night' : 'nights'}
                  </div>
                </div>
              </div>
            )}

            {room.status === 'available' && (
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                New Booking
              </button>
            )}

            {room.status === 'occupied' && (
              <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                Check Out
              </button>
            )}

            {room.status === 'maintenance' && (
              <button className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium">
                Mark Available
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}