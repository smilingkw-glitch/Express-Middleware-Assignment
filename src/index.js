const express = require("express");
const loggerMiddleware = require("./middleware/logger.middleware");
const todoRouter = require("./routes/todos.routes");

const app = express();

// JSON parser
app.use(express.json());

// App-level middleware
app.use(loggerMiddleware);

// Router
app.use("/todos", todoRouter);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

