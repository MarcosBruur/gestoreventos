import { EyeIcon, PencilIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { useQuery } from "@tanstack/react-query";
import { getEvents } from "../../api/EventApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function RegistrationsList() {
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["events"],
    queryFn: getEvents,
  });
  if (data) {
    return (
      <>
        <ul className="text-black p-2 flex flex-col gap-2">
          {data.map((event) => (
            <li className="text-lg border-2 border-gray-300 p-2">
              <div className="flex justify-between ">
                <div className="flex gap-3">
                  <p className="text-emerald-700 font-bold">{event.nombre}</p>
                  <p className="font-bold">
                    - Capacidad maxima: {event.capacidad}
                  </p>
                </div>

                <button
                  onClick={() => toast.error("Evento eliminado")}
                  className="px-2 py bg-red-600 rounded-full hover:bg-red-500 hover:scale-110 transition-all"
                >
                  <XMarkIcon className="text-black size-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </>
    );
  }
}
