import { Route, Routes } from "react-router-dom";
import "./App.scss";
import UserSettings from "./components/Dashboard/UserSettings/UserSettings";
import Layout from "./components/Layout/index";
import BuildCarePlan from "./components/PatientDashboard/BuildCarePlan";
import NewInsurance from "./components/PatientDashboard/NewInsurance";
import PreviousCarePlan from "./components/PatientDashboard/PreviousCarePlan";
import { CarePlanBuilderPage } from "./pages/CarePlanBuilderPage";
import Dashboard from "./pages/Dashboard";
import { FeeSchedulePage } from "./pages/FeeSchedulePage";
import { Insurance } from "./pages/Insurance";
import { Login } from "./pages/Login";
import NotFound from "./pages/NotFound/NotFound";
import { PatientListPage } from "./pages/PatientListPage";
import { Register } from "./pages/Register";
import { TeamMembersPage } from "./pages/TeamMembersPage";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="team-members" element={<TeamMembersPage />} />
        <Route path="patient-list" element={<PatientListPage />} />
        <Route path="fee-schedule" element={<FeeSchedulePage />} />
        <Route path="care-plans-builder" element={<CarePlanBuilderPage />} />
        <Route path="user-settings" element={<UserSettings />} />
        <Route path="insurance" element={<Insurance />} />
        <Route path="care-plan" element={<BuildCarePlan />} />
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
