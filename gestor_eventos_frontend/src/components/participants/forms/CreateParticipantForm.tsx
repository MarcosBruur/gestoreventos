import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Error from "../../utils/Error";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import SaveFormButton from "../../utils/buttons/SaveFormButton";
import type { ParticipantForm } from "../../../types";
import { createParticipant } from "../../../api/ParticipantsApi";
import { useNavigate } from "react-router-dom";

export default function CreateParticipantForm() {
  const navigate = useNavigate();
  const queryclient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: createParticipant,
    onError: () => {
      toast.error("Error al crear Participante");
    },
    onSuccess: () => {
      toast.success("Participante creado con éxito");
      queryclient.invalidateQueries({ queryKey: ["participants"] });
      navigate(location.pathname, { replace: true });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ParticipantForm>();

  const handleCreateEvent = (formData: ParticipantForm) => {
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
            {...register("nombre", {
              required: "Nombre del participante obligatorio",
            })}
          />
        </div>
        {errors.nombre && <Error>{errors.nombre.message}</Error>}

        <div className="flex gap-2 items-center">
          <label htmlFor="location" className="hidden">
            Apellido:
          </label>
          <input
            type="text"
            id="apellido"
            placeholder="Apellido"
            className="bg-white px-2 py-2 w-full text-black"
            {...register("apellido", {
              required: "Apellido del participante obligatorio",
            })}
          />
        </div>
        {errors.apellido && <Error>{errors.apellido.message}</Error>}

        <div className="flex gap-2 items-center">
          <label htmlFor="description" className="hidden">
            Email:
          </label>
          <input
            type="text"
            id="email"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Email"
            {...register("email", {
              required: "Email del participante obligatorio",
            })}
          />
        </div>
        {errors.email && <Error>{errors.email.message}</Error>}
        <div className="flex gap-2 items-center">
          <label htmlFor="sports" className="hidden">
            Telefono
          </label>
          <input
            type="number"
            id="telefono"
            className="bg-white px-2 py-2 w-full text-black"
            placeholder="Num de teléfono"
            {...register("telefono", {
              required: "Teléfono del participante obligatorio",
            })}
          />
        </div>
        {errors.telefono && <Error>{errors.telefono.message}</Error>}
      </div>
      <div className="mt-5 flex flex-col justify-between gap-2">
        <SaveFormButton />
      </div>
    </form>
  );
}
