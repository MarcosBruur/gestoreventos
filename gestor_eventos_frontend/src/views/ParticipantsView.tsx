import CreateParticipantModal from "../components/participants/modals/CreateParticipantModal";
import UpdateParticipantModal from "../components/participants/modals/UpdateParticipantModal";
import ParticipantsCard from "../components/participants/ParticipantsCard";
import BackButton from "../components/utils/buttons/BackButton";

export default function ParticipantsView() {
  return (
    <>
      <div className="min-w-full flex justify-center items-center my-10">
        <div className="w-3/5">
          <div className="flex flex-col gap-5">
            <ParticipantsCard />
            <div className="flex justify-center">
              <BackButton>{"/"}</BackButton>
            </div>
          </div>
        </div>
      </div>
      <CreateParticipantModal />
      <UpdateParticipantModal />
    </>
  );
}
