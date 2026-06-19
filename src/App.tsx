import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./routes/Home";
import Test from "./routes/Test";
import Result from "./routes/Result";
import Gate18 from "./routes/Gate18";
import About from "./routes/About";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/t/:id" element={<Test />} />
        <Route path="/r/:id" element={<Result />} />
        <Route path="/gate" element={<Gate18 />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
