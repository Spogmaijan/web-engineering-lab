import slots from "@/data/slots.json";

export type OfficeHour = {
  day: string;
  start: string;
  end: string;
  room: string;
};

export async function getOfficeHours(): Promise<OfficeHour[]> {
  return slots;
}