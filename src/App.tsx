import { Route, Routes } from "react-router-dom";
import "./App.scss";
import PatientList from "./components/Dashboard/PatientList/PatientList";
import TeamMembers from "./components/Dashboard/TeamMembers/TeamMembers";
import UserSettings from "./components/Dashboard/UserSettings/UserSettings";
import { Layout } from "./components/Layout";
import { CarePlan } from "./pages/CarePlan";
import Dashboard from "./pages/Dashboard";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import NotFound from "./pages/NotFound/NotFound";
import { Register } from "./pages/Register";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="dashboard" element={<Dashboard />}>
        <Route index element={<UserSettings />} />
        <Route path="teammembers" element={<TeamMembers />} />
        <Route path="patientlist" element={<PatientList />} />
        <Route path="care-plans" element={<CarePlan />} />
      </Route>
      {/* <Route path="usersettings" element={<UserSettings />} />
      <Route path="teammembers" element={<TeamMembers />} />
      <Route path="patientlist" element={<PatientList />} /> */}
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
