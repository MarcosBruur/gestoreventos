import { z } from "zod";
import { omit } from "zod/mini";

export const EventSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  fecha: z.date(),
  hora: z.date(),
  ubicacion: z.string(),
  capacidad: z.number(),
});

export type Event = z.infer<typeof EventSchema>;
export type EventForm = Omit<Event, "id">;

export const ParticipantSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  apellido: z.string(),
  email: z.string(),
  telefono: z.number(),
});

export type Participant = z.infer<typeof ParticipantSchema>;
export type ParticipantForm = Omit<Participant, "id">;
