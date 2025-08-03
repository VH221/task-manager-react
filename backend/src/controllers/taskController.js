const taskModel = require('../models/taskModel');

const getTasks = async (req, res) => {
  try {
    const tasks = await taskModel.getAllTasks();
    res.json(tasks);
  } catch (error) {
    console.error('Erro no getTasks:', error);
    res.status(500).json({ error: 'Erro ao buscar tarefas' });
  }
};

const getTask = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const task = await taskModel.getTaskById(id);
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar tarefa' });
  }
};

const createTask = async (req, res) => {
  try {
    const newTask = await taskModel.createTask(req.body);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar tarefa' });
  }
};

const updateTask = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedTask = await taskModel.updateTask(id, req.body);
    if (!updatedTask) {
      return res.status(404).json({ error: 'Tarefa não encontrada para atualização' });
    }
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar tarefa' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await taskModel.deleteTask(id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar tarefa' });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
