import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dash from "./dash/dash";
import Todo from "./todo/todo";
import Accoridan from "./accordian/accord";
import Preview from "./preview/preview";
import Crud from "./crud/crud";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dash" element={<Dash />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/accordian" element={<Accoridan />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/form" element={<Preview />} />
        <Route path="/crud" element={<Crud />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
