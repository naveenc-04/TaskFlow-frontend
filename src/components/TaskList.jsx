const PRIORITY_STYLE = {
  High: "border-l-rose-500",
  Medium: "border-l-amber-400",
  Low: "border-l-emerald-500",
};

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export default function TaskList({ tasks, onEdit, onToggle, onDelete }) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => {
        const done = task.status === "Completed";
        const due = task.dueDate?.slice(0, 10);
        const overdue = due && !done && due < today();
        return (
          <li key={task._id} className={`rounded-xl border border-l-4 border-slate-200 bg-white p-4 ${PRIORITY_STYLE[task.priority]}`}>
            <div className="flex items-start justify-between gap-3">
              <h3 className={`break-words font-semibold ${done ? "text-slate-400 line-through" : ""}`}>{task.title}</h3>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs">{task.status}</span>
            </div>
            {task.description && <p className="mt-1 break-words text-sm text-slate-600">{task.description}</p>}
            <p className={`mt-2 text-xs ${overdue ? "font-semibold text-rose-600" : "text-slate-500"}`}>
              {task.priority} priority
              {due && ` · ${overdue ? "Overdue" : "Due"} ${new Date(due).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`}
            </p>
            <div className="mt-3 flex gap-4 text-sm font-medium">
              <button onClick={() => onToggle(task)} className="text-teal-700">{done ? "Reopen" : "Mark done"}</button>
              <button onClick={() => onEdit(task)} className="text-slate-600">Edit</button>
              <button onClick={() => onDelete(task)} className="ml-auto text-rose-600">Delete</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
