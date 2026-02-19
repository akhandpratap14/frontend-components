import Card from "./components/card";
import crud from "../data/crud.json";
import { useState } from "react";
import CrudForm from "./components/form";

export function Crud() {
  const [data, setData] = useState(crud);
  return (
    <div>
      <h2>Add new form</h2>
      <div>
        <CrudForm setData={setData} />
      </div>
      <h3>customer</h3>
      <div
        style={{
          width: "500px",
          margin: "0px",
          padding: "10px",
          gap: "20px",
        }}
      >
        {data.map((customer) => {
          return <Card customer={customer} key={customer.id} />;
        })}
      </div>
    </div>
  );
}

export default Crud;
