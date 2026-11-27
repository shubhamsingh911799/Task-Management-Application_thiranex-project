import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
// import { io } from 'socket.io-client';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const username = location.state?.username || 'Kumar shubham';
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  // Dummy data for demo purposes until backend is ready
  useEffect(() => {
    setTasks([
      { id: 1, title: 'Complete demo task app', status: 'pending' },
      { id: 2, title: 'Setup Express server', status: 'completed' },
    ]);
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      status: 'pending'
    };
    
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="container mt-4 animate-fade-in">
      <div className="flex justify-between items-center mb-4 glass" style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)' }}>
        <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'bold' }}>
          Hello, {username} 👋
        </h1>
        <Button onClick={() => navigate('/login', { replace: true })} variant="secondary">Logout</Button>
      </div>

      <div className="glass" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)' }}>
        <h2 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-4)' }}>Your Tasks</h2>
        
        <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
          <div style={{ flex: 1 }}>
            <Input 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="What needs to be done?"
            />
          </div>
          <Button type="submit">Add</Button>
        </form>

        <div className="flex flex-col gap-2">
          {tasks.length === 0 ? (
            <p className="text-muted text-center" style={{ padding: 'var(--space-4)' }}>No tasks yet.</p>
          ) : (
            tasks.map(task => (
              <div 
                key={task.id} 
                className="flex justify-between items-center glass"
                style={{ 
                  padding: 'var(--space-3) var(--space-4)', 
                  borderRadius: 'var(--radius-md)',
                  opacity: task.status === 'completed' ? 0.6 : 1,
                  transition: 'all 0.2s'
                }}
              >
                <div className="flex items-center gap-4">
                  <input 
                    type="checkbox" 
                    checked={task.status === 'completed'}
                    onChange={() => toggleTaskStatus(task.id)}
                    style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                  />
                  <span style={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
                    {task.title}
                  </span>
                </div>
                <Button onClick={() => deleteTask(task.id)} variant="danger" style={{ padding: 'var(--space-1) var(--space-2)' }}>
                  Delete
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
