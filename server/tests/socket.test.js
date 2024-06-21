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

    // Start your client connection
    clientSocket = io.connect("http://localhost:3000", {
      "reconnection delay": 0,
      "reopen delay": 0,
      "force new connection": true,
      transports: ["websocket"],
    });

    // Return a promise that resolves when connected
    return new Promise((resolve) => {
      clientSocket.on("connect", resolve);
    });
  });

  after(function () {
    if (clientSocket && clientSocket.connected) {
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
