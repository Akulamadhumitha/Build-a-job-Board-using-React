import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobList from "./pages/JobList";
import Tracker from "./pages/Tracker";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JobList />} />
        <Route path="/tracker" element={<Tracker />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;