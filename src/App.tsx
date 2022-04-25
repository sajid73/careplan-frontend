import { Route, Routes } from "react-router-dom";
import "./App.scss";
import TextEditor from "./components/Common/TextEditor";
import OptionsExam from "./components/Dashboard/OptionsExam";
import UserSettings from "./components/Dashboard/UserSettings/UserSettings";
import Layout from "./components/Layout/index";
import BuildCarePlan from "./components/PatientDashboard/BuildCarePlan";
import { CurrentCarePlan } from "./components/PatientDashboard/CurrentCarePlan";
import PreviousCarePlan from "./components/PatientDashboard/PreviousCarePlan";
import { CarePlanTemplate } from "./pages/CarePlanTemplate";
import Dashboard from "./pages/Dashboard";
import { FeeSchedulePage } from "./pages/FeeSchedulePage";
import { Insurance } from "./pages/Insurance";
import { Login } from "./pages/Login";
import NotFound from "./pages/NotFound/NotFound";
import { PatientListPage } from "./pages/PatientListPage";
import { Register } from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import { TeamMembersPage } from "./pages/TeamMembersPage";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/test" element={<BuildCarePlan />} />
      <Route path="/resetpassword/:token" element={<ResetPassword />} />
      <Route path="texteditor" element={<TextEditor />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="team-members" element={<TeamMembersPage />} />
        <Route path="patient-list" element={<PatientListPage />} />
        <Route path="fee-schedule" element={<FeeSchedulePage />} />
        <Route path="care-plans-builder" element={<CarePlanTemplate />} />
        <Route path="user-settings" element={<UserSettings />} />
        <Route path="insurance" element={<Insurance />} />
        <Route path="care-plan" element={<CurrentCarePlan />} />
        <Route path="update-options" element={<OptionsExam />} />
        <Route path="previous-care-plans" element={<PreviousCarePlan />} />
      </Route>
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
