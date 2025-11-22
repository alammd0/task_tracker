import { Request, Response } from "express";
import Task from "../models/task";

// create a new task
export const createTask = async (req : Request, res : Response) => {
    try{
        const { title, description, status} = req.body;

        if(!title || !description || !status){
            return res.status(400).json({
                message : "Please provide all the required fields"
            })
        }

        if(title.length > 10){
            return res.status(400).json({
                message : "Title should not exceed 10 characters"
            })
        }

        if(description.length > 200){
            return res.status(400).json({
                message : "Description should not exceed 200 characters"
            })
        }

        const task = await Task.create({
            title,
            description,
            status
        });

        res.status(201).json({
            message : "Task created successfully",
            task,
        })
    }
    catch(error){
        res.status(500).json({
            message : "Internal server error"
        })
    }
}

// update a task 
export const updateTask = async (req : Request, res : Response) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        if(!id){
            return res.status(400).json({
                message : "Please provide the task id"
            })
        }

        // check if the task exists
        const task = await Task.findById(id);
        if(!task){
            return res.status(404).json({
                message : "Task not found"
            })
        }

        if(title){
            if(title.length > 10){
                return res.status(400).json({
                    message : "Title should not exceed 10 characters"
                })
            }
            else{
                task.title = title
            }
        }

        if(description){
            if(description.length > 200){
                return res.status(400).json({
                    message : "Description should not exceed 200 characters"
                })
            }
            else{
                task.description = description
            }
        }

        // here we can update the status
        if(status){
            task.status = status
        }

        await task.save();

        res.status(200).json({
            message : "Task updated successfully",
            task
        })
    }
    catch(error){
        res.status(500).json({
            message : "Internal server error"
        })
    }
}

// delete a task
export const deleteTask = async (req : Request, res : Response) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Please provide the task id"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        await Task.deleteOne({ _id: id });

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Internal server error"
        });

    }
}

// mark a task is progress
export const markTaskProgress = async (req : Request, res : Response) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Please provide the task id"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.status = "in_progress";

        await task.save();

        res.status(200).json({
            message: "Task marked as in progress successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// mark a task is completed
export const markTaskCompleted = async (req : Request, res : Response) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Please provide the task id"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.status = "completed";

        await task.save();

        res.status(200).json({
            message: "Task marked as completed successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// list all Done tasks
export const listDoneTasks = async (req : Request, res : Response) => {
    try {
        const tasks = await Task.find({ status: "completed" });
        res.status(200).json({
            message: "All done tasks fetched successfully",
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// list all pending tasks
export const listPendingTasks = async (req : Request, res : Response) => {
    try {
        const tasks = await Task.find({ status: "pending" });
        res.status(200).json({
            message: "All pending tasks fetched successfully",
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// list all in progress tasks
export const listInProgressTasks = async (req : Request, res : Response) => {
    try {
        const tasks = await Task.find({ status: "in_progress" });
        res.status(200).json({
            message: "All in progress tasks fetched successfully",
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// list all tasks 
export const listAllTasks = async (req : Request, res : Response) => {
    try {
        const tasks = await Task.find();
        res.status(200).json({
            message: "All tasks fetched successfully",
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}