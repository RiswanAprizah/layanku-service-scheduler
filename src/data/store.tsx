import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { initialBookings, type Booking, type BookingStatus } from "./mock";

export type NewBooking = Omit<Booking, "id" | "status">;

interface BookingStore {
  bookings: Booking[];
  addBooking: (input: NewBooking) => void;
  setStatus: (id: string, status: BookingStatus) => void;
}

const BookingContext = createContext<BookingStore | null>(null);

/** Demo data lives in memory: changes are shared by the admin and client pages until a reload. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);

  const addBooking = useCallback((input: NewBooking) => {
    setBookings((prev) => [
      { ...input, id: `BK-${1001 + prev.length}`, status: "menunggu" },
      ...prev,
    ]);
  }, []);

  const setStatus = useCallback((id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((booking) => (booking.id === id ? { ...booking, status } : booking)),
    );
  }, []);

  const value = useMemo(
    () => ({ bookings, addBooking, setStatus }),
    [bookings, addBooking, setStatus],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookings(): BookingStore {
  const store = useContext(BookingContext);
  if (!store) throw new Error("useBookings must be used inside BookingProvider");
  return store;
}
