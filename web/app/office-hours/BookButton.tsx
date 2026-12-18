"use client";

import { useState } from "react";

export default function BookButton() {
  const [booked, setBooked] = useState(false);

  return (
    <button onClick={() => setBooked(!booked)}>
      {booked ? "Cancel Booking" : "Book Slot"}
    </button>
  );
}