import { Link } from "react-router-dom";
import data from "../data/mock-data.json";
import { useStore } from "../store/useStore";

export default function Tracker() {
  const { bookmarks, toggleBookmark } = useStore();

  const bookmarkedJobs = data.jobs.filter((job) =>
    bookmarks.includes(job.id)
  );

  return (
    <div className="container">
      <Link to="/">← Back to Job Board</Link>

      <h1 style={{ marginTop: "20px" }}>
        Application Tracker ({bookmarkedJobs.length})
      </h1>

      {bookmarkedJobs.length === 0 && (
        <p>No bookmarked jobs yet.</p>
      )}

      <div className="grid">
        {bookmarkedJobs.map((job) => (
          <div key={job.id} className="card">
            <h3>{job.title}</h3>
            <p>{job.location}</p>
            <p>Salary: ${job.salary}</p>

            <button
              className="button"
              style={{ marginTop: "10px", background: "red" }}
              onClick={() => toggleBookmark(job.id)}
            >
              Remove Bookmark
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}