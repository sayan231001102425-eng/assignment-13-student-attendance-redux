
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Users, UserCheck, UserX, CalendarDays, Search,
  LayoutDashboard, ClipboardCheck, GraduationCap,
  CheckCircle2, XCircle
} from "lucide-react";

export default function App() {
  const students = useSelector(state => state.attendance.students);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const present = students.filter(s => s.present).length;
  const absent = students.length - present;
  const percentage = students.length
    ? Math.round((present / students.length) * 100)
    : 0;

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.roll.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Present" && student.present) ||
      (filter === "Absent" && !student.present);

    return matchesSearch && matchesFilter;
  });

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><GraduationCap /></div>
          <span>Attend<span className="brand-light">Ease</span></span>
        </div>

        <p className="menu-label">MENU</p>
        <div className="nav-item active"><LayoutDashboard /> Dashboard</div>
        <div className="nav-item"><Users /> Students</div>
        <div className="nav-item"><ClipboardCheck /> Attendance</div>
        <div className="nav-item"><CalendarDays /> Reports</div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h2>Attendance Overview</h2>
            <p>Welcome back! Here's your attendance summary.</p>
          </div>
          <div className="date-badge">
            <CalendarDays size={17} /> {today}
          </div>
        </header>

        <section className="welcome">
          <div>
            <span className="welcome-tag">STUDENT MANAGEMENT</span>
            <h1>Manage Attendance<br />with Confidence.</h1>
            <p>Track, monitor and manage your students' daily attendance.</p>
          </div>
          <div className="welcome-art"><GraduationCap size={100} /></div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple"><Users /></div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <small>Registered students</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green"><UserCheck /></div>
            <p>Present Today</p>
            <h2>{present}</h2>
            <small>Students present</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon red"><UserX /></div>
            <p>Absent Today</p>
            <h2>{absent}</h2>
            <small>Students absent</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange"><ClipboardCheck /></div>
            <p>Attendance Rate</p>
            <h2>{percentage}%</h2>
            <small>Today's attendance</small>
          </div>
        </section>

        <section className="attendance-section">
          <div className="section-heading">
            <div>
              <h2>Student Attendance</h2>
              <p>Mark students as present or absent.</p>
            </div>
            <span className="live-badge">● Live Overview</span>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search by name or roll number..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option>
              <option>Present</option>
              <option>Absent</option>
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>ROLL NUMBER</th>
                  <th>COURSE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-info">
                        <div className="student-avatar">
                          {student.name.charAt(0)}
                        </div>
                        <strong>{student.name}</strong>
                      </div>
                    </td>
                    <td>{student.roll}</td>
                    <td><span className="course">{student.course}</span></td>
                    <td>
                      <span className={`status ${student.present ? "present" : "absent"}`}>
                        {student.present ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        {student.present ? "Present" : "Absent"}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button
                          className="mark-present"
                          onClick={() => dispatch({
                            type: "attendance/markPresent",
                            payload: student.id
                          })}
                        >Present</button>
                        <button
                          className="mark-absent"
                          onClick={() => dispatch({
                            type: "attendance/markAbsent",
                            payload: student.id
                          })}
                        >Absent</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            Showing {filteredStudents.length} of {students.length} students
          </div>
        </section>

        <footer>© 2026 AttendEase. Student Attendance Management System.</footer>
      </main>
    </div>
  );
}
