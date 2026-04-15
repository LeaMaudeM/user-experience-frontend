import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
import AddScreen from "./pages/AddScreen";
import DisplayAllScreen from "./pages/DisplayAllScreen";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<AddScreen />} />
      <Route path="/all" element={<DisplayAllScreen />} />
    </Routes>
  );
}

export default App;
