import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
import AddScreen from "./pages/AddScreen";
import DisplayAllScreen from "./pages/DisplayAllScreen";
import DisplaySingleScreen from "./pages/DisplaySingleScreen";
import UpdateScreen from "./pages/UpdateScreen";
import MainLayout from "./layouts/MainLayout";
import DeleteScreen from "./pages/DeleteScreen";
import SystemError from "./pages/SystemError";
import UserError from "./pages/UserError";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddScreen />} />
          <Route path="/all" element={<DisplayAllScreen />} />
          <Route path="/single" element={<DisplaySingleScreen />} />
          <Route path="/update" element={<UpdateScreen />} />
          <Route path="/delete" element={<DeleteScreen />} />
          <Route path="/usererror" element={<UserError />} />
          <Route
            path="/systemerror"
            element={
              <SystemError errorMessage="A system error occurred. It's out of your control." />
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
