import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
import AddScreen from "./pages/AddScreen";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<AddScreen />} />
    </Routes>
  );
}

export default App;
