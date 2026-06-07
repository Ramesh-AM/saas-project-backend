require("dotenv").config();
const { initializeSocket } = require( "./src/socket/socketServer" );

const app = require("./src/app");
const connectDB = require("./src/config/db");

connectDB();

const http = require("http");

const app = require("./src/app");

const server = http.createServer(app);

const PORT = process.env.PORT || 5000;

initializeSocket(server);

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});