const { v4: uuidv4 } = require('uuid');
const sampleTasks = require('../data/sampleTasks.json');

// In-memory tasks store (deep copy of sample)
const tasks = sampleTasks.map(t => ({ ...t }));

// Helper: find index
const findIndexById = (id) => tasks.findIndex(t => t.taskId === id);

// GET /api/tasks?status=&priority=&sortBy=dueDate&tag=&search=&page=&limit=
function getAllTasks(req, res) {
  let result = [...tasks];

  // filters
  const { status, priority, tag, search, sortBy, sortOrder } = req.query;
  if (status) result = result.filter(t => t.status === status);
  if (priority) result = result.filter(t => t.priority === priority);
  if (tag) result = result.filter(t => t.tags && t.tags.includes(tag));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(t =>
      (t.title && t.title.toLowerCase().includes(q)) ||
      (t.description && t.description.toLowerCase().includes(q))
    );
  }

  // sorting
  if (sortBy) {
    const order = (sortOrder === 'desc') ? -1 : 1;
    result.sort((a, b) => {
      const A = a[sortBy];
      const B = b[sortBy];
      if (A == null && B == null) return 0;
      if (A == null) return 1 * order;
      if (B == null) return -1 * order;
      if (A < B) return -1 * order;
      if (A > B) return 1 * order;
      return 0;
    });
  }

  // pagination
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.max(parseInt(req.query.limit || '50', 10), 1);
  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + limit);

  res.status(200).json({
    meta: {
      total: result.length,
      page,
      limit
    },
    data: paginated
  });
}

function getTaskById(req, res) {
  const task = tasks.find(t => t.taskId === req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.status(200).json(task);
}

function createTask(req, res) {
  const body = req.validatedBody;
  // prevent duplicate title (case-insensitive)
  if (tasks.some(t => t.title.toLowerCase() === (body.title || '').toLowerCase())) {
    return res.status(400).json({ message: 'Duplicate task title' });
  }

  const now = new Date().toISOString();
  const newTask = {
    taskId: uuidv4(),
    title: body.title,
    description: body.description || '',
    status: body.status || 'pending',
    priority: body.priority || 'medium',
    dueDate: body.dueDate ? new Date(body.dueDate).toISOString() : null,
    tags: body.tags || [],
    createdAt: now,
    updatedAt: now
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
}

function replaceTask(req, res) {
  const idx = findIndexById(req.params.taskId);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  const body = req.validatedBody;

  // prevent duplicate title (other than this task)
  if (tasks.some((t, i) => i !== idx && t.title.toLowerCase() === body.title.toLowerCase())) {
    return res.status(400).json({ message: 'Duplicate task title' });
  }

  const now = new Date().toISOString();
  const replaced = {
    taskId: req.params.taskId,
    title: body.title,
    description: body.description || '',
    status: body.status || 'pending',
    priority: body.priority || 'medium',
    dueDate: body.dueDate ? new Date(body.dueDate).toISOString() : null,
    tags: body.tags || [],
    createdAt: tasks[idx].createdAt || now,
    updatedAt: now
  };
  tasks[idx] = replaced;
  res.status(200).json(replaced);
}

function updateTask(req, res) {
  const idx = findIndexById(req.params.taskId);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  const body = req.validatedBody;

  // duplicate title check
  if (body.title && tasks.some((t, i) => i !== idx && t.title.toLowerCase() === body.title.toLowerCase())) {
    return res.status(400).json({ message: 'Duplicate task title' });
  }

  const task = tasks[idx];
  const updated = {
    ...task,
    ...body,
    dueDate: body.hasOwnProperty('dueDate') ? (body.dueDate ? new Date(body.dueDate).toISOString() : null) : task.dueDate,
    updatedAt: new Date().toISOString()
  };
  tasks[idx] = updated;
  res.status(200).json(updated);
}

function deleteTask(req, res) {
  const idx = findIndexById(req.params.taskId);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  tasks.splice(idx, 1);
  res.status(204).send();
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  replaceTask,
  updateTask,
  deleteTask
};
