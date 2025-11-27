import { PencilIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { useQuery } from "@tanstack/react-query";
import { getParticipants } from "../../api/ParticipantsApi";
import ActionButton from "../utils/buttons/ActionButton";
import type { Participant } from "../../types";

export default function ParticipantsList() {
  const { data } = useQuery({
    queryKey: ["participants"],
    queryFn: getParticipants,
  });

  if (data)
    return (
      <>
        <ul className="text-black p-2 flex flex-col gap-2">
          {data.map((participant: Participant) => (
            <li className="text-lg border-2 border-gray-300 p-2">
              <div className="flex justify-between ">
                <div className="flex gap-3">
                  <p className="text-emerald-700 font-bold">
                    {participant.nombre} {participant.apellido}
                  </p>
                  <p className="font-bold">- Email: {participant.email}</p>
                  <p className="font-bold">
                    - Telefono: {participant.telefono}
                  </p>
                </div>

                <div className="flex gap-3">
                  <ActionButton
                    path={
                      location.pathname + `?editParticipant=${participant.id}`
                    }
                    color="yellow-600"
                  >
                    <PencilIcon />
                  </ActionButton>
                  <ActionButton path={null} color="red-600">
                    <XMarkIcon />
                  </ActionButton>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </>
    );
}
