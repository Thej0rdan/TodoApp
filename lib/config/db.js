import mongoose from "mongoose"

export const ConnectDB = async () => {
    await mongoose.connect('mongodb+srv://jordanadams:!nsuff3rable@todocluster.sjc01nf.mongodb.net/todo-app')
    console.log("DB connected")
}
