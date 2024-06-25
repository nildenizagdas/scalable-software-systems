//const reconnectPlayerHandler = require("./sockets/reconnect");
//const disconnectHandler = require("./sockets/disconnect");
//const joinSessionHandler = require("./sockets/joinSession");
//const startGameHandler = require("./sockets/startSession");
//const deleteSessionHandler = require("./sockets/deleteSession");
//const showResultHandler = require("./sockets/showResult");
//const submitAnswerHandler = require("./sockets/submitAnswer");
//const answerOptions = require("./sockets/answerOptions");
//const sendQuestion = require("./sockets/sendQuestion");
//
//module.exports = (io) => {
//  io.on("connection", (socket) => {
//    console.log("New client connected");
//
//    //reconnectPlayerHandler(socket);
//    //disconnectHandler(socket);
//    joinSessionHandler(socket);
//    startGameHandler(socket);
//    deleteSessionHandler(socket);
//    //showResultHandler(socket);
//    //submitAnswerHandler(socket);
//    //sendQuestion(socket);
//    //answerOptions(socket);
//
//    socket.on("disconnect", () => {
//      console.log("Client disconnected");
//    });
//  });
//};
