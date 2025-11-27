import { BackwardIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

export default function BackButton({ children }: { children: string }) {
  return (
    <Link
      to={children}
      className="bg-gray-600 hover:bg-gray-700 px-5 py-3 text-xl hover:rounded-lg transition-all"
    >
      <div className="flex flex-col justify-center items-center ">
        <p>Volver</p>
        <BackwardIcon className="size-5" />
      </div>
    </Link>
  );
}
