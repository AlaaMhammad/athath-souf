export interface Booking {
  id: string;
  serviceId: string;
  serviceTitle: string;
  userId: string;
  date: string;
  duration: number; // in hours
  address: string;
  notes: string;
  totalPrice: number;
  status: "confirmed" | "completed";
  createdAt: string;
}

export const saveBooking = (booking: Omit<Booking, "id" | "createdAt">): Booking => {
  const bookings = getBookings();
  const newBooking: Booking = {
    ...booking,
    id: `BK${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  bookings.push(newBooking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  
  return newBooking;
};

export const getBookings = (): Booking[] => {
  const bookingsStr = localStorage.getItem("bookings");
  return bookingsStr ? JSON.parse(bookingsStr) : [];
};

export const getUserBookings = (userId: string): Booking[] => {
  return getBookings().filter(b => b.userId === userId);
};

export const getBookingById = (id: string): Booking | null => {
  const bookings = getBookings();
  return bookings.find(b => b.id === id) || null;
};

export const updateBookingStatus = (
  id: string,
  status: Booking["status"]
): void => {
  const bookings = getBookings();
  const booking = bookings.find(b => b.id === id);
  if (booking) {
    booking.status = status;
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }
};

export const calculatePrice = (
  basePrice: number,
  pricePerHour: number,
  duration: number
): number => {
  return basePrice + (pricePerHour * duration);
};