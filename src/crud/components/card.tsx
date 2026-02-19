export default function Card({ customer }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        border: "2px solid black",
        margin: "20px",
        padding: "10px",
      }}
    >
      <h2>
        {customer.firstName} {customer.lastName}
      </h2>
      <div>
        <span>points: </span>
        <span>{customer.points}</span>
      </div>
      <div>
        <span>number</span>
        <span>{customer.number}</span>
      </div>
      <div>
        <span>manager</span>
        <span>{customer.manager}</span>
      </div>
    </div>
  );
}
