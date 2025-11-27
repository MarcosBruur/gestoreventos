import { EyeIcon, PencilIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { deleteEvent, getEvents } from "../../api/EventApi";
import ActionButton from "../utils/buttons/ActionButton";
import type { Event } from "../../types";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function EventList() {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ["events"],
    queryFn: getEvents,
  });

  const { mutate } = useMutation({
    mutationFn: deleteEvent,
    onError: () => toast.error("Error al eliminar el evento"),
    onSuccess: () => {
      toast.error("El evento ha sido eliminado"),
        queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });

  if (data) {
    return (
      <>
        <ul className="text-black p-2 flex flex-col gap-2">
          {data.map((event: Event) => (
            <li className="text-lg border-2 border-gray-300 p-2">
              <div className="flex justify-between ">
                <div className="flex gap-3">
                  <p className="text-emerald-700 font-bold">{event.nombre}</p>
                  <p className="font-bold">
                    - Capacidad maxima: {event.capacidad}
                  </p>
                </div>

                <div className="flex gap-3">
                  <ActionButton path={`/events/${event.id}`} color="blue-600">
                    <EyeIcon />
                  </ActionButton>
                  <ActionButton
                    path={location.pathname + `?editEvent=${event.id}`}
                    color="yellow-600"
                  >
                    <PencilIcon />
                  </ActionButton>
                  <button
                    onClick={() => mutate(event.id)}
                    className={`px-2 py bg-red-600 rounded-full hover:bg-red-700 hover:scale-110 transition-all`}
                  >
                    <div className="text-black size-5">
                      <XMarkIcon />
                    </div>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </>
    );
  }
}
