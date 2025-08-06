import { Routes, Route } from "react-router-dom";
import Home from "./Homepage";
import LotApp from "./LotButton";
import Report from "./Reports"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/LotApp" element={<LotApp />} />
      <Route path="/ReportApp" element={<Report />} />
    </Routes>
  );
}
