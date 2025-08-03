import React, { useState, useEffect } from 'react';
import './styles.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [removingIds, setRemovingIds] = useState(new Set());
  const [form, setForm] = useState({ title: '', description: '', status: 'pendente' });
  const [editingId, setEditingId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      if (Array.isArray(data)) {
        setTasks(data);
      } else if (Array.isArray(data.tasks)) {
        setTasks(data.tasks);
      } else {
        console.error("A resposta da API não contém uma lista de tarefas.");
        setTasks([]);
      }
    } catch (error) {
      console.error("Erro ao buscar tarefas:", error);
      setTasks([]);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (editingId) {
      await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setEditingId(null);
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    }

    setForm({ title: '', description: '', status: 'pendente' });
    fetchTasks();
  };

  const handleEdit = task => {
    setForm({ title: task.title, description: task.description, status: task.status });
    setEditingId(task.id);
  };

  const handleDelete = id => {
    setRemovingIds(prev => new Set(prev).add(id));

    setTimeout(async () => {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
      setRemovingIds(prev => {
        const copy = new Set(prev);
        copy.delete(id);
        return copy;
      });
    }, 400);
  };

  return (
    <>
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          padding: '8px 12px',
          cursor: 'pointer',
          backgroundColor: darkMode ? '#f1f1f1' : '#222',
          color: darkMode ? '#222' : '#f1f1f1',
          border: 'none',
          borderRadius: '4px',
          zIndex: 1000,
        }}
      >
        {darkMode ? '☀️ Claro' : '🌙 Escuro'}
      </button>

      <div className={`layout-container ${darkMode ? 'dark' : ''}`}>
        <div className="form-section">
          <h1>Gerenciador de Tarefas</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Título"
              value={form.title}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Descrição"
              value={form.description}
              onChange={handleChange}
              rows={3}
            />
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="pendente">Pendente</option>
              <option value="em andamento">Em andamento</option>
              <option value="concluída">Concluída</option>
            </select>
            <button type="submit">{editingId ? 'Atualizar' : 'Adicionar'}</button>
          </form>
        </div>

        <div className="tasks-groups">
          {['pendente', 'em andamento', 'concluída'].map(status => (
            <div key={status} className="task-group">
              <h3>
                {status === 'pendente'
                  ? 'Pendentes'
                  : status === 'em andamento'
                  ? 'Em andamento'
                  : 'Concluídas'}
              </h3>
              {tasks
                .filter(t => t.status === status)
                .map(task => (
                  <div
                    key={task.id}
                    className={`tasks ${status.replace(' ', '-')} ${
                      removingIds.has(task.id) ? 'task-remove' : ''
                    }`}
                  >
                    <strong>{task.title}</strong>
                    <p>{task.description}</p>
                    <p>
                      <b>Status:</b> {task.status}
                    </p>
                    <div className="task-actions">
                      <button onClick={() => handleEdit(task)}>Editar</button>
                      <button onClick={() => handleDelete(task.id)}>Excluir</button>
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
