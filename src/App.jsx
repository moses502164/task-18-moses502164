import "./App.css";

function App() {
  const employees = [
    {
      id: 1,
      name: "Arun",
      department: "IT",
    },
    {
      id: 2,
      name: "Priya",
      department: "CSE",
    },
    {
      id: 3,
      name: "Rahul",
      department: "ECE",
    },
    {
      id: 4,
      name: "Anjali",
      department: "Mechanical",
    },
  ];

  return (
    <div className="container">
      <h1>Employee Directory</h1>

      {employees.map((employee) => (
        <div className="card" key={employee.id}>
          <h2>{employee.name}</h2>

          <p>{employee.department}</p>
        </div>
      ))}
    </div>
  );
}

export default App;