const chai = require("chai");
const expect = chai.expect;
const io = require("socket.io-client");

describe("Reconnect Functionality", function () {
  let clientSocket;

  before(function (done) {
    clientSocket = io.connect("http://localhost:3000", {
      "reconnection delay": 0,
      "reopen delay": 0,
      "force new connection": true,
      transports: ["websocket"],
    });
    clientSocket.on("connect", done);
  });

  after(function () {
    if (clientSocket.connected) {
      clientSocket.disconnect();
    }
  });

  it("should handle reconnection properly", function (done) {
    clientSocket.emit("reconnectPlayer", { token: "someToken" });
    clientSocket.on("reconnected", (data) => {
      expect(data.message).to.equal("Reconnected successfully");
      done();
    });
    clientSocket.on("error", (error) => {
      done(new Error("Reconnection failed: " + error.message));
    });
  });
});
