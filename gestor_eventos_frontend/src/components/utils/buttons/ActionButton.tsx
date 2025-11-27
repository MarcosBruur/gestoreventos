import type React from "react";
import { useNavigate } from "react-router-dom";

type ActionButtonProps = {
  path: string | null;
  color: string;
  children: React.ReactElement;
};

export default function ActionButton({
  path,
  children,
  color,
}: ActionButtonProps) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => (path ? navigate(path) : null)}
      className={`px-2 py bg-${color} rounded-full hover:bg-${color} hover:scale-110 transition-all`}
    >
      <div className="text-black size-5">{children}</div>
    </button>
  );
}
