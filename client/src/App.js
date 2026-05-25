import React, { useState, useEffect } from 'react';

const API = '/api/tasks';

const styles = {
  body: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', sans-serif",
    margin: 0,
    padding: '20px',
    boxSizing: 'border-box',
  },
  card: {
    background: '#fff',
    borderRadius: '20px',
    padding: '40px',
    width: '100%',
    maxWidth: '480px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#4c3f9f',
    margin: 0,
  },
  subtitle: {
    color: '#999',
    fontSize: '0.9rem',
    marginTop: '5px',
  },
  inputRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '25px',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '12px',
    border: '2px solid #e0e0e0',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border 0.2s',
  },
  addBtn: {
    padding: '12px 20px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.4rem',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  taskList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  taskItem: (completed) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderRadius: '12px',
    background: completed ? '#f0f0f0' : '#f7f5ff',
    border: `2px solid ${completed ? '#ddd' : '#d0c9ff'}`,
    transition: 'all 0.2s',
  }),
  taskText: (completed) => ({
    flex: 1,
    fontSize: '1rem',
    color: completed ? '#aaa' : '#333',
    textDecoration: completed ? 'line-through' : 'none',
    cursor: 'pointer',
    marginLeft: '10px',
  }),
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: '#667eea',
  },
  delBtn: {
    background: 'none',
    border: 'none',
    color: '#e57373',
    fontSize: '1.2rem',
    cursor: 'pointer',
    marginLeft: '10px',
  },
  empty: {
    textAlign: 'center',
    color: '#bbb',
    padding: '20px 0',
    fontSize: '0.95rem',
  },
  stats: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
    fontSize: '0.85rem',
    color: '#999',
  }
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetch(API).then(r => r.json()).then(setTasks);
  }, []);

  const addTask = async () => {
    if (!input.trim()) return;
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input }),
    });
    const task = await res.json();
    setTasks(prev => [...prev, task]);
    setInput('');
  };

  const toggleTask = async (id) => {
    const res = await fetch(`${API}/${id}`, { method: 'PATCH' });
    const updated = await res.json();
    setTasks(prev => prev.map(t => t.id === id ? updated : t));
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const done = tasks.filter(t => t.completed).length;

  return (
    <div style={styles.body}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>✅ My Tasks</h1>
          <p style={styles.subtitle}>Stay organized, stay productive</p>
        </div>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={input}
            placeholder="Add a new task..."
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />
          <button style={styles.addBtn} onClick={addTask}>+</button>
        </div>

        {tasks.length === 0 ? (
          <div style={styles.empty}>No tasks yet. Add one above! 🎯</div>
        ) : (
          <ul style={styles.taskList}>
            {tasks.map(task => (
              <li key={task.id} style={styles.taskItem(task.completed)}>
                <input
                  type="checkbox"
                  style={styles.checkbox}
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span
                  style={styles.taskText(task.completed)}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.title}
                </span>
                <button style={styles.delBtn} onClick={() => deleteTask(task.id)}>🗑</button>
              </li>
            ))}
          </ul>
        )}

        {tasks.length > 0 && (
          <div style={styles.stats}>
            <span>Total: {tasks.length}</span>
            <span>Done: {done}</span>
            <span>Pending: {tasks.length - done}</span>
          </div>
        )}
      </div>
    </div>
  );
}