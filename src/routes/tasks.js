const express = require('express');
const router = express.Router();
const controller = require('../controllers/tasksController');
const { validateTaskBody, validatePartialTaskBody } = require('../middleware/validate');

// GET /api/tasks
router.get('/', controller.getAllTasks);

// GET /api/tasks/:taskId
router.get('/:taskId', controller.getTaskById);

// POST /api/tasks
router.post('/', validateTaskBody, controller.createTask);

// PUT (replace)
router.put('/:taskId', validateTaskBody, controller.replaceTask);

// PATCH (partial)
router.patch('/:taskId', validatePartialTaskBody, controller.updateTask);

// DELETE
router.delete('/:taskId', controller.deleteTask);

module.exports = router;
