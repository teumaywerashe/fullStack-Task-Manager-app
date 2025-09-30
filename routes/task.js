const express = require('express');
const {
    getAllTasks,
    getTask,
    createTask,
    deleteTask,
    deleteTasks,
    updateTask,
} = require('../connections/task');
const router = express.Router();
router.route('').get(getAllTasks).post(createTask).delete(deleteTasks)
router.route('/:id').get(getTask).delete(deleteTask).patch(updateTask)
module.exports = router