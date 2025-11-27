import { PlusIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import RegistrationsList from "./RegistrationsList";
export default function RegistrationsCard() {
  const navigate = useNavigate();
  return (
    <>
      <div className="bg-gray-100 p-4 flex flex-col gap-4 rounded-lg">
        <div className="flex gap-2 justify-between bg-indigo-800 p-3 ">
          <h2 className="text-2xl font-bold ">
            Administrador de participantes
          </h2>
          <button
            onClick={() => navigate(location.pathname + "?newEvent=true")}
            className="px-2 py bg-green-600 rounded-full hover:bg-green-500 hover:scale-110 transition-all"
          >
            <PlusIcon className="text-black size-5" />
          </button>
        </div>
        <RegistrationsList />
      </div>
    </>
  );
}
