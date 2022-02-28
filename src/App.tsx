import { Route, Routes } from "react-router-dom";
import "./App.scss";
import FeeSchedule from "./components/Dashboard/FeeSchedule/FeeSchedule";
import PatientList from "./components/Dashboard/PatientList/PatientList";
import TeamMembers from "./components/Dashboard/TeamMembers/TeamMembers";
import UserSettings from "./components/Dashboard/UserSettings/UserSettings";
import Layout from "./components/Layout/index";
import CreateCarePlan from "./components/PatientDashboard/CreateCarePlan";
import NewInsurance from "./components/PatientDashboard/NewInsurance";
import PreviousCarePlan from "./components/PatientDashboard/PreviousCarePlan";
import { CarePlan } from "./pages/CarePlan";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import NotFound from "./pages/NotFound/NotFound";
import { Register } from "./pages/Register";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="dashboard" element={<Layout />}>
        <Route index element={<UserSettings />} />
        <Route path="team-members" element={<TeamMembers />} />
        <Route path="patient-list" element={<PatientList />} />
        <Route path="fee-schedule" element={<FeeSchedule />} />
        <Route path="care-plans" element={<CarePlan />} />
        <Route path="new-insurance" element={<NewInsurance />} />
        <Route path="create-care-plan" element={<CreateCarePlan />} />
        <Route path="previous-care-plans" element={<PreviousCarePlan />} />
      </Route>
      {/* <Route path="patient" element={<PatientDashboard />}></Route> */}
      <Route path="/register" element={<Register />} />
      <Route path="test" element={<Layout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
