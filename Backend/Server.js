import app from "./Src/App/app.js";
import Config from "./Src/Config/Config.js"
import ConnectDB from "./Src/Config/DB.js"


await ConnectDB()

app.listen(Config.Port , ()=>{
    console.log("Server is running on port 3000");

})
