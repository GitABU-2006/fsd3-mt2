import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/submit" element={<SubmitComplaint />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/complaints/:id" element={<ComplaintDetails />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>Developed by: Abu Bakar | Roll Number: 2500320100057</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
