import EventCard from "../components/events/EventCard";
import BackButton from "../components/utils/buttons/BackButton";
import CreateEventModal from "../components/events/modals/CreateEventModal";
import UpdateEventModal from "../components/events/modals/UpdateEventModal";

export default function EventView() {
  return (
    <>
      <div className="min-w-full flex justify-center items-center my-10">
        <div className="w-3/5">
          <div className="flex flex-col gap-5">
            <EventCard />
            <div className="flex justify-center">
              <BackButton>{"/"}</BackButton>
            </div>
          </div>
        </div>
      </div>
      <CreateEventModal />
      <UpdateEventModal />
    </>
  );
}
