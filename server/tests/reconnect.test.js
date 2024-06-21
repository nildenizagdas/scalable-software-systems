describe("Reconnect Functionality", function () {
  let expect;
  let io;
  let clientSocket;

  before(async function () {
    // Dynamically import chai and socket.io-client
    const chaiModule = await import('chai');
    const ioModule = await import('socket.io-client');

    expect = chaiModule.expect;
    io = ioModule.default;

    // Start your server here if it's not already running
    clientSocket = io.connect("http://localhost:3000", {
      "reconnection delay": 0,
      "reopen delay": 0,
      "force new connection": true,
    });

    return new Promise((resolve) => {
      clientSocket.on("connect", resolve);
    });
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
