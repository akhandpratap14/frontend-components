import { useState } from "react";

function CrudForm({ setData }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [manager, setManager] = useState(0);
  const [points, setPoints] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !phone) return;
    const obj = {
      id: Date.now().toLocaleString(),
      firstName: firstName,
      lastName: lastName,
      number: phone,
      points: points,
      manager: manager,
    };
    setData((p) => [...p, obj]);
    setFirstName("");
    setLastName("");
    setPhone("");
    setManager("");
    setPoints("");
  };

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "10px",
        width: "300px",
        gap: "10px",
      }}
      onSubmit={handleSubmit}
    >
      <input
        placeholder="first name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        placeholder="last name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <input
        placeholder="phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input value="submit" type="submit" />
    </form>
  );
}

export default CrudForm;
