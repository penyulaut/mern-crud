import { Routes, Route } from "react-router-dom";
import AppCRUD from "./components/AppCRUD";
import FormAddData from "./components/FormAddData";
import FormEditData from "./components/FormEditData";
import { Link } from "react-router-dom";

function App() {
  return (
    <div>
      <h1 className="text-4xl">CRUD APPLICATION</h1>
      <Routes>
        <Route path="/" element={<AppCRUD />} />
        <Route path="/addData" element={<FormAddData />} />
        <Route path="/editData" element={<FormEditData />} />
      </Routes>
    </div>
  );
}

export default App;
