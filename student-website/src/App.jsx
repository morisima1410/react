
import { useState } from "react";
import "./App.css";

function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <div>
        <h3>{student.name}</h3>
        <p>{student.course}</p>
      </div>

      <button onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const [students, setStudents] = useState([]);

  function addStudent(e) {
    e.preventDefault();

    if (name.trim() === "" || course.trim() === "") {
      alert("Please fill all fields!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setCourse("");
  }

  function deleteStudent(id) {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  }

  return (
    <div className="container">
      <header>
        <h1>Student Management</h1>
        <p>Welcome to Student Portal</p>
      </header>

      <section className="form-box">
        <h2>Add New Student</h2>

        <form onSubmit={addStudent}>
          <input
            type="text"
            placeholder="Enter Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Course Name"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          <button type="submit">Add Student</button>
        </form>
      </section>

      <section className="student-list">
        <h2>Student List ({students.length})</h2>

        {students.length === 0 ? (
          <p className="empty">No Students Added Yet!</p>
        ) : (
          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={deleteStudent}
            />
          ))
        )}
      </section>
    </div>
  );
}

export default App;
