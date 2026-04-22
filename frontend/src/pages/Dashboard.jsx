import { useState, useEffect } from 'react';
import axios from 'axios';
import TaskModal from '../components/TaskModal';
import { Pencil, Trash2 } from 'lucide-react';

function Dashboard({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const config = {
    headers: { Authorization: `Bearer ${user.token}` }
  };

  const fetchTasks = async () => {
    try {
      const response = await axios.get('/api/v1/tasks', config);
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`/api/v1/tasks/${id}`, config);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  const openForm = (task = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0 }}>Dashboard</h2>
          {user.role === 'admin' && (
            <p style={{ color: 'var(--success)', margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
              Admin View Mode - Access to all tasks
            </p>
          )}
        </div>
        <button className="btn" onClick={() => openForm(null)}>+ New Task</button>
      </div>

      {error && <div className="error-msg" style={{ marginTop: '1rem' }}>{error}</div>}

      {tasks.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>
          <p>No tasks found. Create one to get started!</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <div key={task._id} className="task-card" data-status={task.status}>
              <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <span className={`task-badge ${task.status}`}>{task.status.replace('-', ' ')}</span>
              </div>
              <p className="task-desc">{task.description}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <small style={{ color: 'var(--text-muted)' }}>
                  By: {task.user?.name || 'Unknown'} 
                </small>
                
                {/* Allow admin to edit anything, user to edit their own */}
                {(user.role === 'admin' || task.user?._id === user._id || typeof task.user === 'string') && (
                  <div className="task-actions">
                    <button className="btn" style={{ padding: '0.4rem' }} onClick={() => openForm(task)}>
                      <Pencil size={16} />
                    </button>
                    <button className="btn btn-danger" style={{ padding: '0.4rem' }} onClick={() => handleDelete(task._id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <TaskModal 
          task={editingTask} 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={fetchTasks}
          userToken={user.token}
        />
      )}
    </div>
  );
}

export default Dashboard;
