import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <div className="flex justify-center">
          <div className="w-full h-[350px] bg-[url('/festival.jpg')] bg-cover bg-center">
            <h2 className="font-bold text-4xl text-center pt-10 primary drop-shadow-lg text-rose-600">
              Gestor de eventos <span className="font-black">FTicket</span>
            </h2>
          </div>
        </div>

        <main className="grow">
          <Outlet />
        </main>

        <footer className="mb-5 text-xl font-bold">
          <p className="text-center">
            Todos los derechos resevados{" "}
            <span className="text-gray-300">version 0.0.2 Alfa</span>
          </p>
        </footer>
      </div>
    </>
  );
}
