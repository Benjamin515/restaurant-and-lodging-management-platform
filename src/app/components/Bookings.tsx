import { useState } from 'react';
import { Plus, Calendar, User, Phone, Mail, CreditCard } from 'lucide-react';
import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';

interface Booking {
  id: string;
  guestName: string;
  email: string;
  phone: string;
  roomNumber: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalAmount: number;
  status: 'confirmed' | 'pending' | 'checked-in' | 'completed';
}

const mockBookings: Booking[] = [
  {
    id: 'BKG-401',
    guestName: 'Catherine Wanjiku',
    email: 'c.wanjiku@gmail.com',
    phone: '+254 722 456 789',
    roomNumber: '102',
    checkIn: new Date(2026, 1, 3),
    checkOut: new Date(2026, 1, 5),
    guests: 2,
    totalAmount: 7000,
    status: 'checked-in'
  },
  {
    id: 'BKG-402',
    guestName: 'David Otieno',
    email: 'dotieno@yahoo.com',
    phone: '+254 733 567 890',
    roomNumber: '104',
    checkIn: new Date(2026, 1, 5),
    checkOut: new Date(2026, 1, 6),
    guests: 1,
    totalAmount: 4500,
    status: 'confirmed'
  },
  {
    id: 'BKG-403',
    guestName: 'Grace Nyambura',
    email: 'grace.nyambura@email.com',
    phone: '+254 710 234 567',
    roomNumber: '105',
    checkIn: new Date(2026, 1, 2),
    checkOut: new Date(2026, 1, 5),
    guests: 2,
    totalAmount: 12600,
    status: 'checked-in'
  },
  {
    id: 'BKG-404',
    guestName: 'Michael Kiplagat',
    email: 'mkiplagat@gmail.com',
    phone: '+254 745 678 901',
    roomNumber: '203',
    checkIn: new Date(2026, 1, 6),
    checkOut: new Date(2026, 1, 9),
    guests: 4,
    totalAmount: 26000,
    status: 'confirmed'
  }
];

export function Bookings() {
  const [currentDate] = useState(new Date());
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'checked-in': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const hasBookingOnDay = (day: Date) => {
    return mockBookings.some(booking => {
      const checkIn = new Date(booking.checkIn);
      const checkOut = new Date(booking.checkOut);
      return day >= checkIn && day < checkOut;
    });
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Bookings</h2>
          <p className="text-gray-500 mt-1">Manage room reservations</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          New Booking
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-gray-900">
              {format(currentDate, 'MMMM yyyy')}
            </h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>

          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 pb-2">
                {day}
              </div>
            ))}
            
            {/* Empty cells for days before month starts */}
            {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
              <div key={`empty-${idx}`} className="aspect-square" />
            ))}
            
            {/* Calendar days */}
            {daysInMonth.map((day) => {
              const isToday = isSameDay(day, new Date());
              const hasBooking = hasBookingOnDay(day);
              
              return (
                <div
                  key={day.toString()}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg cursor-pointer transition-colors ${
                    isToday
                      ? 'bg-blue-600 text-white'
                      : hasBooking
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <span className="text-sm font-medium">{format(day, 'd')}</span>
                  {hasBooking && !isToday && (
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-600 rounded" />
              <span className="text-sm text-gray-600">Today</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-100 rounded" />
              <span className="text-sm text-gray-600">Has Booking</span>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Upcoming Bookings</h3>
          
          {mockBookings
            .filter(b => b.status === 'confirmed' || b.status === 'checked-in')
            .map((booking) => (
              <div
                key={booking.id}
                onClick={() => setSelectedBooking(booking)}
                className={`bg-white rounded-lg border border-gray-200 p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedBooking?.id === booking.id ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{booking.guestName}</h4>
                    <p className="text-sm text-gray-500">{booking.id}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {format(booking.checkIn, 'MMM d')} - {format(booking.checkOut, 'MMM d, yyyy')}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Room {booking.roomNumber}</span>
                    <span>•</span>
                    <span>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</span>
                  </div>
                  
                  <div className="pt-2 border-t border-gray-200 font-semibold text-gray-900">
                    ${booking.totalAmount.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Booking Details Modal/Panel */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Booking Details</h3>
                <p className="text-gray-500 mt-1">{selectedBooking.id}</p>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <User className="w-4 h-4" />
                  Guest Name
                </label>
                <p className="font-medium text-gray-900">{selectedBooking.guestName}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <p className="font-medium text-gray-900">{selectedBooking.email}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </label>
                <p className="font-medium text-gray-900">{selectedBooking.phone}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 mb-2 block">Room Number</label>
                <p className="font-medium text-gray-900">Room {selectedBooking.roomNumber}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4" />
                  Check-in
                </label>
                <p className="font-medium text-gray-900">{format(selectedBooking.checkIn, 'MMM d, yyyy')}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4" />
                  Check-out
                </label>
                <p className="font-medium text-gray-900">{format(selectedBooking.checkOut, 'MMM d, yyyy')}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 mb-2 block">Number of Guests</label>
                <p className="font-medium text-gray-900">{selectedBooking.guests}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <CreditCard className="w-4 h-4" />
                  Total Amount
                </label>
                <p className="text-xl font-semibold text-gray-900">KES {selectedBooking.totalAmount.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex gap-3">
              {selectedBooking.status === 'confirmed' && (
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Check In
                </button>
              )}
              {selectedBooking.status === 'checked-in' && (
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Check Out
                </button>
              )}
              <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Edit Booking
              </button>
              <button className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                Cancel Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}