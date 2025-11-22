import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },

    description : {
        type : String,
        required : true
    },

    status : {
        type : String,
        required : true,
        enum : ["pending", "in_progress", "completed"]
    },

    updateAt : {
        type : Date,
        default : Date.now
    },

    createdAt : {
        type : Date,
        default : Date.now
    }
})

const Task = mongoose.model("Task", taskSchema);
export default Task;
