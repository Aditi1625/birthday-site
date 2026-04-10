import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Memory from "./pages/Memory";
import Message from "./pages/Message";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/message" element={<Message />} />
        <Route path="/memory" element={<Memory />} />
      </Routes>
    </Router>
  );
}