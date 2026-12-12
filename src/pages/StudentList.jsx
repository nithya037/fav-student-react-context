import { Link } from "react-router-dom";
import { students } from "../data/students.js";
import { useStudents } from "../context/StudentContext.jsx";

export default function StudentList() {
  const { addFavourite, isFavourite } = useStudents();

  return (
    <section>
      <h1>All students</h1>
      <p className="sub">
        Pick the students you want to keep an eye on, then{" "}
        <Link to="/favourites">view your favourites</Link>.
      </p>

      <ul className="list">
        {students.map((student) => {
          const added = isFavourite(student.id);
          return (
            <li key={student.id} className="card">
              <div>
                <h2>{student.name}</h2>
                <p>Roll no. {student.roll}</p>
              </div>
              <button
                className={added ? "btn btn-done" : "btn btn-add"}
                onClick={() => addFavourite(student)}
                disabled={added}
              >
                {added ? "Added" : "Add to Favourite"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
