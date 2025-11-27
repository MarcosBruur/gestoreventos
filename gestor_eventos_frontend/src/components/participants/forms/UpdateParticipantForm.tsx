import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { updateEvent } from "../../../api/EventApi";
import { useMutation } from "@tanstack/react-query";
import SaveFormButton from "../../utils/buttons/SaveFormButton";

const UpdateParticipantsFormProps = {};
export default function UpdateParticipantForm({}) {
  const { mutate } = useMutation({
    mutationFn: updateEvent,
    onError: (error) => {
      toast.error("Error al crear el evento");
    },
    onSuccess: (data) => {
      toast.success("Evento creado con éxito");
    },
  });

  const { register, handleSubmit } = useForm();

  const handleCreateEvent = (formData) => {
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
            placeholder="Nombre"
            {...register("nombre")}
          />
        </div>

        <div className="flex gap-2 items-center">
          <label htmlFor="location" className="hidden">
            Apellido:
          </label>
          <input
            type="text"
            id="apellido"
            placeholder="Apellido"
            className="bg-white px-2 py-2 w-full text-black"
            {...register("apellido")}
          />
        </div>

        <div className="flex gap-2 items-center">
          <label htmlFor="description" className="hidden">
            Email:
          </label>
          <input
            type="text"
            id="email"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Email"
            {...register("email")}
          />
        </div>

        <div className="flex gap-2 items-center">
          <label htmlFor="sports" className="hidden">
            Telefono
          </label>
          <input
            type="number"
            id="telefono"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Num de teléfono"
            {...register("telefono")}
          />
        </div>
      </div>
      <div className="mt-5 flex flex-col justify-between gap-2">
        <SaveFormButton />
      </div>
    </form>
  );
}
