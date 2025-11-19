import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import "./App.css";
import Navigation from "./components/Navigation";
import Status from "./StatusSection/Status";

function App() {
  return (
    <main>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Status />}></Route>
        </Routes>
      </Router>
    </main>
  );
}

export default App;
