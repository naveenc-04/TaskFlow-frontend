import { useEffect, useRef, useState } from "react";

const EMPTY = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };
const field = "w-full rounded-lg border border-slate-300 bg-white p-2.5";

// Used for both adding (no task) and editing (task given)
export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task
      ? { ...EMPTY, ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "" }
      : EMPTY
  );
  const [saving, setSaving] = useState(false);
  const formRef = useRef(null);

  // bring the form into view when Edit is clicked (it is above the list on phones)
  useEffect(() => {
    if (task) formRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // if the status changes elsewhere (Mark done), update only that field
  const [seenStatus, setSeenStatus] = useState(task?.status);
  if (task && task.status !== seenStatus) {
    setSeenStatus(task.status);
    setForm({ ...form, status: task.status });
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    const { title, description, priority, status, dueDate } = form;
    const saved = await onSave({ title: title.trim(), description, priority, status, dueDate: dueDate || null });
    setSaving(false);
    if (saved && !task) setForm(EMPTY);
  };

  return (
    <form ref={formRef} onSubmit={submit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-semibold">{task ? "Edit task" : "New task"}</h2>
      <input className={field} name="title" maxLength={100} aria-label="Title" placeholder="Title" value={form.title} onChange={change} required />
      <textarea className={field} name="description" maxLength={1000} aria-label="Description" placeholder="Description" rows="3" value={form.description} onChange={change} />
      <div className="grid grid-cols-2 gap-3">
        <select className={field} name="priority" aria-label="Priority" value={form.priority} onChange={change}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <select className={field} name="status" aria-label="Status" value={form.status} onChange={change}>
          <option>Pending</option><option>In Progress</option><option>Completed</option>
        </select>
      </div>
      <input className={field} type="date" name="dueDate" aria-label="Due date" value={form.dueDate} onChange={change} />
      <div className="flex gap-2">
        <button disabled={saving} className="flex-1 rounded-lg bg-teal-700 py-2.5 font-medium text-white disabled:opacity-60">
          {saving ? "Saving..." : task ? "Save changes" : "Add task"}
        </button>
        {task && <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4">Cancel</button>}
      </div>
    </form>
  );
}
