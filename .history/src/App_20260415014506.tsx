import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
import AddScreen from "./pages/AddScreen";
import DisplayAllScreen from "./pages/DisplayAllScreen";
import DisplaySingleScreen from "./pages/DisplaySingleScreen";
import UpdateScreen from "./pages/UpdateScreen";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddScreen />} />
        <Route path="/all" element={<DisplayAllScreen />} />
        <Route path="/single" element={<DisplaySingleScreen />} />
        <Route path="/update" element={<UpdateScreen />} />
      </Routes>
    </>
  );
}

export default App;
