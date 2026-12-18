import { getOfficeHours } from "@/lib/officeHours";
import BookButton from "./BookButton";

export default async function OfficeHoursPage() {
  const slots = await getOfficeHours();

  return (
    <section>
      <h1>Office Hours</h1>

      <ul>
        {slots.map((slot) => (
          <li key={slot.day}>
            <strong>{slot.day}</strong>
            <p>Time: {slot.start} - {slot.end}</p>
            <p>Room: {slot.room}</p>
            <BookButton />
          </li>
        ))}
      </ul>
    </section>
  );
}