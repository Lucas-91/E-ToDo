require("dotenv").config();
const express = require("express");
const cors = require("cors")
const https = require("https");
const fs = require("fs");
const bodyParser = require('body-parser')

const authCookieMiddleware = require("./middleware/auth.js")

const DeleteUser = require("./routes/delete/user_Id.js");
const DeleteTodo = require("./routes/delete/todo_Id.js");

const UpdateUserById = require("./routes/put/user_Id.js");
const UpdateTodoById = require("./routes/put/todo_Id.js");

const PostNewUser = require("./routes/post/register.js");
const PostNewTodo = require("./routes/post/todo.js");
const CheckUser = require("./routes/post/login.js");

const GetUser = require("./routes/get/User.js");
const GetUserTodos = require("./routes/get/userTodos.js");
const GetUserByIdOrEmail = require("./routes/get/user:id_:email.js");
const GetTodo = require("./routes/get/todo.js");
const GetTodoById = require("./routes/get/todo_id.js");
const port = process.env.PORT || 4200;
const app = express();

const options = {
  key: fs.readFileSync("./ssl/key.pem"),
  cert: fs.readFileSync("./ssl/cert.pem")
};


app.use(cors({
  origin: ["https://localhost:4200", "https://127.0.0.1:5500", "https://localhost:3000"],
  credentials: true,
}));

app.use(bodyParser.json())

// DELETE
app.use("/users", authCookieMiddleware, DeleteUser);
app.use("/todos", authCookieMiddleware, DeleteTodo);
//PUT
app.use("/users", authCookieMiddleware, UpdateUserById);
app.use("/todos", authCookieMiddleware, UpdateTodoById);
//POST
app.use("/todos",authCookieMiddleware, PostNewTodo);
app.use("/register", PostNewUser);
app.use("/login", CheckUser);
// GET
app.use("/user", authCookieMiddleware, GetUser);
app.use("/user/todos", authCookieMiddleware, GetUserTodos);
app.use("/user", authCookieMiddleware, GetUserByIdOrEmail);
app.use("/todos", authCookieMiddleware, GetTodo);
app.use("/todos", authCookieMiddleware, GetTodoById);

https.createServer(options, app).listen(port, () => {
  console.log("Serveur HTTPS en local sur https://localhost:"+port);
});

