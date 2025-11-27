import { XMarkIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";

export default function CloseModalButton() {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate(location.pathname, { replace: true })}
      className="bg-red-700 text-white  rounded-full hover:bg-red-600 hover:scale-110 transition-all  border-2 border-black shadow-2xl shadow-red-900"
    >
      <XMarkIcon className="size-10 text-black" />
    </button>
  );
}
