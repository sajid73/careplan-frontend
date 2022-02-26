import { Route, Routes } from "react-router-dom";
import "./App.scss";
import UserSettings from "./components/Dashboard/UserSettings/UserSettings";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard/usersettings" element={<UserSettings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
