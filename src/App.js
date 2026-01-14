import { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { signOut } from "firebase/auth";
import "./App.css";

import Login from "./Login";
function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Open");
  const [issues, setIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((currentUser) => {
    setUser(currentUser);
    setLoading(false);
  });

  return () => unsubscribe();
  }, []);

   useEffect(() => {
  const fetchIssues = async () => {
    const snapshot = await getDocs(collection(db, "issues"));

    const data = snapshot.docs
      .map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      .sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds);

    setIssues(data);
  };

  fetchIssues();
}, []);


  const addIssue = async () => {

  const userEmail = auth.currentUser ? auth.currentUser.email : "unknown";

  const snapshot = await getDocs(collection(db, "issues"));

  const isSimilar = snapshot.docs.some(
    doc => doc.data().title.toLowerCase() === title.toLowerCase()
  );


  if (isSimilar) {
    const confirmCreate = window.confirm(
      "A similar issue already exists. Do you want to continue?"
    );
    if (!confirmCreate) return;
  }

  
  await addDoc(collection(db, "issues"),
   {
    title,
    description,
    priority,
    status,
    user: userEmail,
    createdAt: new Date(),
    user: auth.currentUser.email,
  });

  alert("Issue saved!");
};
 
  if (loading) {
  return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
}

if (!user) {
  return <Login />;
}

  return (
    <div className="container">

      <h2>Create Issue</h2>



<input
  type="text"
  placeholder="Issue title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

<textarea
  placeholder="Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/>

<label>Priority</label>
<select value={priority} onChange={(e) => setPriority(e.target.value)}>
  <option value="None">None</option>
  <option value="Low">Low</option>
  <option value="Medium">Medium</option>
  <option value="High">High</option>
</select>

<label>Status</label>
<select
  value={status}
  onChange={(e) => {
    if (status === "Open" && e.target.value === "Done") {
      alert("You must move the issue to In Progress before Done");
      return;
    }
    setStatus(e.target.value);
  }}
>
  <option value="None">None</option>
  <option value="Open">Open</option>
  <option value="In Progress">In Progress</option>
  <option value="Done">Done</option>
</select>
      <h3>Filter Issues</h3>

<select onChange={(e) => setStatusFilter(e.target.value)}>
  <option value="All">All Status</option>
  <option value="Open">Open</option>
  <option value="In Progress">In Progress</option>
  <option value="Done">Done</option>
</select>

<select onChange={(e) => setPriorityFilter(e.target.value)}>
  <option value="All">All Priority</option>
  <option value="Low">Low</option>
  <option value="Medium">Medium</option>
  <option value="High">High</option>
</select>

<button className="save-btn" onClick={addIssue}>
  Save Issue
</button>


{issues
  .filter(issue =>
    (statusFilter === "All" || issue.status === statusFilter) &&
    (priorityFilter === "All" || issue.priority === priorityFilter)
  )
  .map(issue => (
    <div
      key={issue.id}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "6px"
      }}
    >
      <h4>{issue.title}</h4>
      <p>{issue.description}</p>
      <p><b>Status:</b> {issue.status}</p>
      <p><b>Priority:</b> {issue.priority}</p>
    </div>
  ))}

<button className="logout-btn" onClick={() => signOut(auth)}>
  Logout
</button>

      
    </div>
  );
}

export default App;
