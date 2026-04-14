import { useState } from "react";

const initialLeaves = [
  { type: "Casual Leave", remaining: 8 },
  { type: "Medical Leave", remaining: 12 }
];

const App = () => {
  const [leaves, setLeaves] = useState(initialLeaves);
  const [request, setRequest] = useState({ type: "Casual Leave", days: 1, reason: "" });
  const [message, setMessage] = useState("");

  const requestLeave = event => {
    event.preventDefault();
    setLeaves(leaves.map(leave => leave.type === request.type ? { ...leave, remaining: Math.max(0, leave.remaining - Number(request.days)) } : leave));
    setMessage(`${request.days} day(s) requested for ${request.type}.`);
  };

  return (
    <main className="app-shell">
      <h1>Leave Management</h1>
      <section className="leave-summary">
        <h2>Remaining Leave</h2>
        <ul>
          {leaves.map(leave => (
            <li key={leave.type}>{leave.type}: {leave.remaining} days</li>
          ))}
        </ul>
      </section>
      <form onSubmit={requestLeave} className="leave-form">
        <label>
          Leave type
          <select value={request.type} onChange={e => setRequest({ ...request, type: e.target.value })}>
            {leaves.map(leave => <option key={leave.type} value={leave.type}>{leave.type}</option>)}
          </select>
        </label>
        <label>
          Days
          <input type="number" min="1" value={request.days} onChange={e => setRequest({ ...request, days: e.target.value })} />
        </label>
        <label>
          Reason
          <textarea value={request.reason} onChange={e => setRequest({ ...request, reason: e.target.value })} />
        </label>
        <button type="submit">Request Leave</button>
      </form>
      <p>{message}</p>
    </main>
  );
};

export default App;
