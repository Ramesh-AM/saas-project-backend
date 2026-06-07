const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const hpp =
require("hpp");

const xss =
require("xss-clean");

const swaggerUi =
require("swagger-ui-express");

const swaggerSpec =
require("./config/swagger");

const authRoutes =
  require("./routes/authRoutes");

const errorHandler =
  require("./middleware/errorMiddleware");

const workspaceRoutes =
  require("./routes/workspaceRoutes");

const projectRoutes =
  require("./routes/projectRoutes");

const taskRoutes =
  require("./routes/taskRoutes");

const commentRoutes =
  require("./routes/commentRoutes");

const dashboardRoutes =
  require("./routes/dashboardRoutes");


const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

const rateLimit =
require(
 "express-rate-limit"
);

const limiter =
rateLimit({

 windowMs:
 15 * 60 * 1000,

 max:100,

 message:
 "Too many requests"
});

app.use(limiter);

app.use(hpp());

app.use(xss());

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/workspaces",
  workspaceRoutes
);

app.use(
  "/api/projects",
  projectRoutes
);

app.use(
  "/api/tasks",
  taskRoutes
);

app.use(
 "/api/comments",
 commentRoutes
);

app.use(
 "/api/dashboard",
 dashboardRoutes
);

app.use(errorHandler);


module.exports = app;