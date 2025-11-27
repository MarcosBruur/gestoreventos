import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type { EventForm } from "../../../types";
import { getEventById, updateEvent } from "../../../api/EventApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import SaveFormButton from "../../utils/buttons/SaveFormButton";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UpdateEventForm() {
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const eventId = queryParams.get("editEvent") as string;
  const queryClient = useQueryClient();

  const { data: event } = useQuery({
    queryKey: ["event", eventId],
    queryFn: () => getEventById(eventId),
    enabled: !!eventId,
  });

  const { mutate } = useMutation({
    mutationFn: updateEvent,
    onError: () => toast.error("Error al actualizar el evento"),
    onSuccess: () => {
      toast.success("Evento actualizado con éxito"),
        queryClient.invalidateQueries({ queryKey: ["events"] });
      navigate(location.pathname, { replace: true });
    },
  });

  const { register, handleSubmit, reset } = useForm<EventForm>();

  // 👉 Cuando "event" cambie, actualizamos los valores del formulario
  useEffect(() => {
    if (event) {
      reset({
        nombre: event.nombre,
        fecha: event.fecha?.slice(0, 10), // 👈 necesario para input type=date
        ubicacion: event.ubicacion,
        capacidad: event.capacidad,
      });
    }
  }, [event, reset]);

  const handleUpdate = (formData: EventForm) => {
    mutate({ id: eventId, formdata: formData });
  };

  return (
    <form onSubmit={handleSubmit(handleUpdate)} noValidate className="mt-2">
      <div className="flex flex-col gap-y-2">
        <div>
          <input
            type="text"
            id="nombre"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Nombre del evento"
            {...register("nombre")}
          />
        </div>

        <div>
          <input
            type="date"
            id="fecha"
            className="bg-white px-2 py-2 w-full text-black"
            {...register("fecha")}
          />
        </div>

        <div>
          <input
            type="time"
            id="hora"
            className="bg-white px-2 py-2 w-full text-black"
            {...register("hora")}
          />
        </div>

        <div>
          <input
            type="text"
            id="ubicacion"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Ubicación"
            {...register("ubicacion")}
          />
        </div>

        <div>
          <input
            type="number"
            id="capacidad"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Capacidad máxima"
            {...register("capacidad")}
          />
        </div>
      </div>

      <div className="mt-5">
        <SaveFormButton />
      </div>
    </form>
  );
}
