const asyncWrapper = require('../middleware/asyncWrapper')
const Task = require('../modules/task')
    // 03-task-manager\starter\middleware\asyncWrapper.js
const getAllTasks = asyncWrapper(async(req, res) => {
    const task = await Task.find();
    res.status(200).json({ task })
})
const getTask = asyncWrapper(async(req, res) => {

    const { id: taskName } = req.params;
    const task = await Task.findOne({ _id: taskName });
    if (!task) {
        return res.status(404).json({ msg: `No task with id : ${taskID}` })
    }
    res.status(200).json({ task })
})

const createTask = asyncWrapper(async(req, res) => {
    const task = await Task.create(req.body)
    res.status(200).json({ task })
})
const deleteTask = asyncWrapper(async(req, res) => {

    const { id: taskID } = req.params;
    const task = await Task.findByIdAndDelete(taskID);
    if (!task) {
        return res.status(404).json({ msg: `No task with id : ${taskID}` })
    }
    res.status(200).json({ task })

})
const deleteTasks = asyncWrapper(async(req, res) => {

    const task = await Task.deleteMany();
    res.status(200).json({ task })

})
const updateTask = asyncWrapper(async(req, res) => {
    const { id: taskID } = req.params;
    const task = await Task.findByIdAndUpdate(taskID, req.body, {
        new: true,
        runValidators: true
    });
    if (!task) {
        return res.status(404).json(`No task with id : ${taskID}`)
    }
    res.status(200).json({ task })
})

module.exports = {
    getAllTasks,
    getTask,
    createTask,
    deleteTask,
    deleteTasks,
    updateTask,
}