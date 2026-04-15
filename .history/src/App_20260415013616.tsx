import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <>
      <Route path="/" element={<Home/>}>
    </Route>
  );
}

export default App;
