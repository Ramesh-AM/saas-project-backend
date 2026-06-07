const socketIO =
require("socket.io");

let io;

const initializeSocket =
(server)=>{

 io = socketIO(server,{
  cors:{
   origin:"*"
  }
 });

 io.on(
  "connection",
  (socket)=>{

   console.log(
   "User Connected"
   );

   socket.on(
    "disconnect",
    ()=>{

      console.log(
      "Disconnected"
      );

    }
   );
  }
 );

 return io;
};

const getIO = ()=>io;

module.exports = {
 initializeSocket,
 getIO
};