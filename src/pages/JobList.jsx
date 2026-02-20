import { useMemo } from "react";
import { Link } from "react-router-dom";
import Select from "react-select";
import data from "../data/mock-data.json";
import { useStore } from "../store/useStore";

export default function JobList() {
  const { filters, setFilters, clearFilters, toggleBookmark, bookmarks } =
    useStore();

  const skillOptions = [
    ...new Set(data.jobs.flatMap((job) => job.skills)),
  ].map((skill) => ({ value: skill, label: skill }));

  const filteredJobs = useMemo(() => {
    let jobs = data.jobs;

    if (filters.search) {
      jobs = jobs.filter((job) =>
        job.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.jobType) {
      jobs = jobs.filter((job) => job.jobType === filters.jobType);
    }

    if (filters.experienceLevel) {
      jobs = jobs.filter(
        (job) => job.experienceLevel === filters.experienceLevel
      );
    }

    if (filters.skills.length > 0) {
      jobs = jobs.filter((job) =>
        filters.skills.every((skill) => job.skills.includes(skill))
      );
    }

    jobs = jobs.filter(
      (job) =>
        job.salary >= filters.salary[0] &&
        job.salary <= filters.salary[1]
    );

    if (filters.sort === "salary") {
      jobs = [...jobs].sort((a, b) => b.salary - a.salary);
    } else {
      jobs = [...jobs].sort(
        (a, b) => new Date(b.postedDate) - new Date(a.postedDate)
      );
    }

    return jobs;
  }, [filters]);

  const jobsPerPage = 6;
  const start = (filters.page - 1) * jobsPerPage;
  const paginated = filteredJobs.slice(start, start + jobsPerPage);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const activeFiltersCount =
    (filters.jobType ? 1 : 0) +
    (filters.experienceLevel ? 1 : 0) +
    (filters.skills.length > 0 ? 1 : 0) +
    (filters.search ? 1 : 0);

  return (
    <div className="container">
      <h1>Job Board</h1>

      {/* FILTER SECTION */}
      <div style={{ marginBottom: "20px" }}>
        <h3>
          Filters ({activeFiltersCount})
        </h3>

        <input
          placeholder="Search..."
          value={filters.search}
          onChange={(e) =>
            setFilters({ search: e.target.value, page: 1 })
          }
        />

        <div style={{ marginTop: "10px" }}>
          <label>Job Type:</label>
          <select
            onChange={(e) =>
              setFilters({ jobType: e.target.value, page: 1 })
            }
          >
            <option value="">All</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Onsite">Onsite</option>
          </select>
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Experience:</label>
          <select
            onChange={(e) =>
              setFilters({ experienceLevel: e.target.value, page: 1 })
            }
          >
            <option value="">All</option>
            <option value="Internship">Internship</option>
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
          </select>
        </div>

        <div style={{ marginTop: "10px", width: "300px" }}>
          <label>Skills:</label>
          <Select
            isMulti
            options={skillOptions}
            onChange={(selected) =>
              setFilters({
                skills: selected ? selected.map((s) => s.value) : [],
                page: 1
              })
            }
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Max Salary: ${filters.salary[1]}</label>
          <input
            type="range"
            min="0"
            max="200000"
            step="10000"
            value={filters.salary[1]}
            onChange={(e) =>
              setFilters({
                salary: [0, Number(e.target.value)],
                page: 1
              })
            }
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <select
            onChange={(e) => setFilters({ sort: e.target.value })}
          >
            <option value="date">Sort by Date</option>
            <option value="salary">Sort by Salary</option>
          </select>

          <button
            className="button"
            onClick={() =>
              setFilters({
                view: filters.view === "grid" ? "list" : "grid"
              })
            }
            style={{ marginLeft: "10px" }}
          >
            Toggle View
          </button>

          <button
            className="button"
            onClick={clearFilters}
            style={{ marginLeft: "10px", background: "red" }}
          >
            Clear All
          </button>

          <Link to="/tracker" style={{ marginLeft: "15px" }}>
            Application Tracker
          </Link>
        </div>
      </div>

      {/* JOBS */}
      <div
        className={filters.view === "grid" ? "grid" : ""}
      >
        {paginated.map((job) => (
          <div key={job.id} className="card">
            <h3>{job.title}</h3>
            <p>{job.location}</p>
            <p>Salary: ${job.salary}</p>

            <div>
              {job.skills.map((skill) => (
                <span key={skill} className="badge">
                  {skill}
                </span>
              ))}
            </div>

            <button
              className="button"
              style={{ marginTop: "10px" }}
              onClick={() => toggleBookmark(job.id)}
            >
              {bookmarks.includes(job.id)
                ? "★ Bookmarked"
                : "☆ Bookmark"}
            </button>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div style={{ marginTop: "20px" }}>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setFilters({ page: i + 1 })}
            style={{ marginRight: "5px" }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}