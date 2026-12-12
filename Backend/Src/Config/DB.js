import mongoose from "mongoose";
import config from "../Config/Config.js";

async function ConnectDB() {

    await mongoose.connect(config.MONGO_URI)
    console.log("MONGO DB Connected");

}

export default ConnectDB
