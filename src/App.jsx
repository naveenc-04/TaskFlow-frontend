import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks, createTask, updateTask, deleteTask } from "./api/tasks";

const FILTERS = ["All", "Pending", "In Progress", "Completed"];
const RANK = { High: 0, Medium: 1, Low: 2 };
const SORTS = {
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  priority: (a, b) => RANK[a.priority] - RANK[b.priority],
  // tasks without a due date go to the end
  dueDate: (a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(() => setError("Could not load tasks. Please refresh."))
      .finally(() => setLoading(false));
  }, []);

  // runs a change, reloads the list, and reports failures
  const run = async (action) => {
    try {
      setError("");
      await action();
      setTasks(await getTasks());
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const save = async (data) => {
    const ok = await run(() => (editing ? updateTask(editing._id, data) : createTask(data)));
    if (ok) setEditing(null);
    return ok;
  };

  const toggle = async (task) => {
    const status = task.status === "Completed" ? "Pending" : "Completed";
    const ok = await run(() => updateTask(task._id, { status }));
    // keep an open edit form in step, so saving it does not undo this change
    if (ok) setEditing((current) => (current?._id === task._id ? { ...current, status } : current));
  };

  const remove = (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    if (editing?._id === task._id) setEditing(null);
    run(() => deleteTask(task._id));
  };

  const count = (status) => (status === "All" ? tasks.length : tasks.filter((t) => t.status === status).length);

  const query = search.trim().toLowerCase();
  const visible = tasks
    .filter((t) => filter === "All" || t.status === filter)
    .filter((t) => `${t.title} ${t.description || ""}`.toLowerCase().includes(query))
    .sort(SORTS[sort]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <h1 className="mx-auto max-w-5xl px-4 py-4 text-2xl font-bold text-teal-800">TaskFlow</h1>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {error && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-3 text-rose-700">{error}</p>}

        {/* The filter tabs double as the task counts */}
        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FILTERS.map((name) => (
            <button key={name} onClick={() => setFilter(name)} aria-pressed={filter === name}
              className={`rounded-xl border p-3 text-left ${filter === name ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white"}`}>
              <span className="block text-2xl font-bold">{count(name)}</span>
              <span className="text-sm">{name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[320px_1fr]">
          <TaskForm key={editing?._id || "new"} task={editing} onSave={save} onCancel={() => setEditing(null)} />

          <section>
            <div className="mb-3 flex gap-2">
              <input className="min-w-0 flex-1 rounded-lg border border-slate-300 p-2.5" aria-label="Search tasks" placeholder="Search tasks" value={search} onChange={(e) => setSearch(e.target.value)} />
              <select className="rounded-lg border border-slate-300 bg-white p-2.5" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="priority">Priority</option>
                <option value="dueDate">Due date</option>
              </select>
            </div>

            {loading ? (
              <p className="text-slate-500">Loading tasks...</p>
            ) : visible.length === 0 ? (
              <p className="text-slate-500">{tasks.length ? "No tasks match." : "No tasks yet. Add your first one."}</p>
            ) : (
              <TaskList tasks={visible} onEdit={setEditing} onToggle={toggle} onDelete={remove} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
