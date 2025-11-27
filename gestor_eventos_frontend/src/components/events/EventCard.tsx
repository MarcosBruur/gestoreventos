import { PlusIcon } from "@heroicons/react/24/solid";
import EventList from "./EventList";
import ActionButton from "../utils/buttons/ActionButton";
export default function EventCard() {
  return (
    <>
      <div className="bg-gray-100 p-4 flex flex-col gap-4 rounded-lg">
        <div className="flex gap-2 justify-between bg-indigo-800 p-3 ">
          <h2 className="text-2xl font-bold ">Listado de eventos</h2>
          <ActionButton
            path={location.pathname + "?newEvent=true"}
            color="green-600"
          >
            <PlusIcon />
          </ActionButton>
        </div>
        <EventList />
      </div>
    </>
  );
}
