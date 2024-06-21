// test/reconnect.test.js
import chai, { expect } from "chai";
import io from "socket.io-client";

describe("Reconnect Functionality", function () {
  let clientSocket;

  before(function (done) {
    // Start your server here if it's not already running
    clientSocket = io.connect("http://localhost:3000", {
      "reconnection delay": 0,
      "reopen delay": 0,
      "force new connection": true,
    });
    clientSocket.on("connect", done);
  });

  after(function () {
    clientSocket.close();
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
