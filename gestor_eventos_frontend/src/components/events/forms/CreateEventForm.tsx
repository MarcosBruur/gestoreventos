import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type { EventForm } from "../../../types";
import Error from "../../utils/Error";
import { createEvent } from "../../../api/EventApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import SaveFormButton from "../../utils/buttons/SaveFormButton";
import { useNavigate } from "react-router-dom";

export default function CreateEventForm() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate } = useMutation({
    mutationFn: createEvent,
    onError: (error) => {
      toast.error("Error al crear el evento");
    },
    onSuccess: (data) => {
      toast.success("Evento creado con éxito");
      queryClient.invalidateQueries({ queryKey: ["events"] });
      navigate(location.pathname, { replace: true });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventForm>();

  const handleCreateEvent = (formData: EventForm) => {
    console.log(formData);
    mutate(formData);
  };

  return (
    <form
      onSubmit={handleSubmit(handleCreateEvent)}
      noValidate
      className="mt-2"
    >
      <div className="flex flex-col gap-y-2">
        <div className="flex gap-2 justify-between">
          <label htmlFor="age" className="hidden">
            Nombre:
          </label>
          <input
            type="text"
            id="nombre"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Nombre del evento"
            {...register("nombre", {
              required: "Nombre de evento obligatorio",
            })}
          />
        </div>
        {errors.nombre && <Error>{errors.nombre.message}</Error>}

        <div className="flex gap-2 items-center">
          <label htmlFor="location" className="hidden">
            Fecha:
          </label>
          <input
            type="date"
            id="fecha"
            className="bg-white px-2 py-2 w-full text-black"
            {...register("fecha", { required: "Fecha de evento obligatoria" })}
          />
        </div>
        {errors.fecha && <Error>{errors.fecha.message}</Error>}
        <div className="flex gap-2 items-center">
          <label htmlFor="location" className="hidden">
            Hora:
          </label>
          <input
            type="time"
            id="hora"
            className="bg-white px-2 py-2 w-full text-black"
            {...register("hora", { required: "Hora de evento obligatoria" })}
          />
          {errors.hora && <Error>{errors.hora.message}</Error>}
        </div>

        <div className="flex gap-2 items-center">
          <label htmlFor="description" className="hidden">
            Ubicación:
          </label>
          <input
            type="text"
            id="ubicacion"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Ubicación"
            {...register("ubicacion", {
              required: "Ubicación de evento obligatoria",
            })}
          />
        </div>
        {errors.ubicacion && <Error>{errors.ubicacion.message}</Error>}
        <div className="flex gap-2 items-center">
          <label htmlFor="sports" className="hidden">
            Capacidad máxima:
          </label>
          <input
            type="number"
            id="capacidad"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Capacidad máxima"
            {...register("capacidad", {
              required: "Capacidad de evento obligatoria",
            })}
          />
        </div>
        {errors.capacidad && <Error>{errors.capacidad.message}</Error>}
      </div>
      <div className="mt-5 flex flex-col justify-between gap-2">
        <SaveFormButton />
      </div>
    </form>
  );
}
