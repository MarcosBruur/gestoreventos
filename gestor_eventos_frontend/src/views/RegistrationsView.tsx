import RegistrationsCard from "../components/registrations/RegistrationsCard";
import BackButton from "../components/utils/buttons/BackButton";

export default function RegistrationsView() {
  return (
    <>
      <div className="min-w-full flex justify-center items-center my-10">
        <div className="w-1/3">
          <div className="flex flex-col gap-5">
            <RegistrationsCard />
            <div className="flex justify-center">
              <BackButton>{"/events"}</BackButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
