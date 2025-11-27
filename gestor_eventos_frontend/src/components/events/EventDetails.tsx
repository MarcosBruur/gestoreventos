import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getEventById } from "../../api/EventApi";
import BackButton from "../utils/buttons/BackButton";
import type { Event } from "../../types";

export default function EventDetails() {
  const navigate = useNavigate();
  const params = useParams();
  const eventId = params.eventId as string;

  const { data } = useQuery<Event>({
    queryKey: ["event", eventId],
    queryFn: () => getEventById(eventId),
  });

  if (data)
    return (
      <>
        <div className="min-w-full flex justify-center items-center my-10">
          <div className="w-1/3">
            <div className="flex flex-col gap-5">
              <div className="bg-gray-100 p-4 flex flex-col gap-4 rounded-lg">
                <div className="flex gap-2 justify-center bg-indigo-800 p-3">
                  <h2 className="text-2xl font-bold ">{data.nombre}</h2>
                </div>
                <div className="text-black flex flex-col gap-2 ">
                  <p className="text-xl font-normal">
                    Fecha:{" "}
                    <span className="font-bold">
                      {new Date(data.fecha).toLocaleDateString()}
                    </span>
                  </p>
                  <p className="text-xl font-normal">
                    Hora:{" "}
                    <span className="font-bold">
                      {new Date(`1970-01-01T${data.hora}`).toLocaleTimeString(
                        [],
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                        }
                      )}
                    </span>
                  </p>
                  <p className="text-xl font-normal">
                    Ubicación:{" "}
                    <span className="font-bold">{data.ubicacion}</span>
                  </p>
                  <p className="text-xl font-normal">
                    Capacidad:{" "}
                    <span className="font-bold">{data.capacidad}</span>
                  </p>
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={() => navigate("/registrations")}
                    className="w-1/2 bg-emerald-700 hover:bg-emerald-800 hover:scale-110 transition-all p-2 font-bold text-lg rounded-lg"
                  >
                    Gestionar participantes
                  </button>
                </div>
              </div>
              <div className="flex justify-center">
                <BackButton>{"/events"}</BackButton>
              </div>
            </div>
          </div>
        </div>
      </>
    );
}
