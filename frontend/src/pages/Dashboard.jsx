import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import Profile from "./Profile";
import Navbar from "../components/NavBar";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
  });

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState({
    title: "",
    description: "",
  });

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;

    try {
      const res = await API.post("/tasks", newTask);
      setTasks([res.data, ...tasks]);
      setNewTask({ title: "", description: "" });
    } catch (err) {
      console.error("Failed to add task");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error("Delete failed");
    }
  };

  // Start editing
  const handleEditStart = (task) => {
    setEditingId(task._id);
    setEditTask({
      title: task.title,
      description: task.description,
    });
  };

  // Save edit
  const handleEditSave = async (id) => {
    try {
      const res = await API.put(`/tasks/${id}`, editTask);

      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));

      setEditingId(null);
    } catch (err) {
      console.error("Update failed");
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      {/* <div className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="font-medium">
            {user?.name || "User"}
          </span>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div> */}
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Profile */}
        {/* <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Profile</h2>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div> */}

        

        {/* Add Task */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Add Task</h2>

          <form onSubmit={handleAddTask} className="space-y-3">
            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <textarea
              placeholder="Description"
              value={newTask.description}
              onChange={(e) =>
                setNewTask({
                  ...newTask,
                  description: e.target.value,
                })
              }
              className="w-full border p-2 rounded"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add Task
            </button>
          </form>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-2 rounded"
        />

        {/* Task List */}
        <div className="space-y-3">
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="text-center text-gray-500">No tasks found</p>
          ) : (
            filteredTasks.map((task) => (
              <div key={task._id} className="bg-white p-4 rounded shadow">
                {editingId === task._id ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={editTask.title}
                      onChange={(e) =>
                        setEditTask({
                          ...editTask,
                          title: e.target.value,
                        })
                      }
                      className="w-full border p-2 rounded"
                    />

                    <textarea
                      value={editTask.description}
                      onChange={(e) =>
                        setEditTask({
                          ...editTask,
                          description: e.target.value,
                        })
                      }
                      className="w-full border p-2 rounded"
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditSave(task._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{task.title}</h3>
                      <p className="text-gray-600 text-sm">
                        {task.description}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditStart(task)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
