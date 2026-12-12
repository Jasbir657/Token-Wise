import dotenv from "dotenv"

dotenv.config()

const config = {

    Port : process.env.Port,
    MONGO_URI : process.env.MONGO_URI
}

export default config