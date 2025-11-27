import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
      <div className="min-w-full flex justify-center items-center my-10">
        <div className="w-1/3">
          <div className="flex flex-col items-center">
            <h1 className="text-center text-4xl font-bold">
              Bienvenido a{" "}
              <span className="font-black text-amber-600">FTicket</span>
            </h1>
            <p className="text-center mt-4 text-lg">
              Su sistema de administración de eventos y participantes
            </p>

            <div className="flex mt-15">
              <Link
                to="/events"
                className="text-xl bg-indigo-700 hover:bg-indigo-800 
            hover:scale-110 transition-all p-2 rounded-lg mr-10 px-5 py-2"
              >
                Gestionar Eventos
              </Link>

              <Link
                to="/participants"
                className="text-xl bg-orange-700 hover:bg-orange-800 
            hover:scale-110 transition-all p-2 rounded-lg px-5 py-2"
              >
                Gestionar Participantes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
