import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import AppLayout from "./layouts/AppLayout";
import EventDetails from "./components/events/EventDetails";
import EventView from "./views/EventView";
import ParticipantsView from "./views/ParticipantsView";
import RegistrationsView from "./views/RegistrationsView";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/events/:eventId" element={<EventDetails />} />
          <Route path="/events" element={<EventView />} />

          <Route path="/participants" element={<ParticipantsView />} />

          <Route path="/registrations" element={<RegistrationsView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
