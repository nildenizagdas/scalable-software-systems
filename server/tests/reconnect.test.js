describe("Reconnect Functionality", function () {
  let expect;
  let io;
  let clientSocket;

  before(async function () {
    // Dynamically import chai and socket.io-client
    const chaiModule = await import("chai");
    const ioModule = await import("socket.io-client");
    const chaiAsPromisedModule = await import("chai-as-promised");

    chaiModule.use(chaiAsPromisedModule.default);
    expect = chaiModule.expect;
    io = ioModule.default;
    console.log("Attempting to connect to the server.");

    // Attempt to connect to the server
    clientSocket = io("http://localhost:3000", {
      "reconnection delay": 0,
      "reopen delay": 0,
      "force new connection": true,
      transports: ["websocket"], // This forces the transport to use WebSockets
    });

    return new Promise((resolve, reject) => {
      clientSocket.on("connect", () => {
        console.log("Successfully connected to the server.");
        resolve();
      });
      clientSocket.on("connect_error", (error) => {
        console.error("Connection failed:", error);
        reject(new Error("Failed to connect to server: " + error.message));
      });
    });
  });

  after(function () {
    if (clientSocket.connected) {
      console.log("Disconnecting the client socket.");
      clientSocket.disconnect();
    }
  });

  it("should handle reconnection properly", function (done) {
    console.log("Testing reconnection functionality.");

    // Emitting reconnectPlayer event
    clientSocket.emit("reconnectPlayer", { token: "someToken" });

    // Listening for a successful reconnection
    clientSocket.once("reconnected", (data) => {
      try {
        expect(data.message).to.equal("Reconnected successfully");
        console.log("Reconnection successful:", data);
        done();
      } catch (error) {
        console.error("Assertion failed during reconnection:", error);
        done(error);
      }
    });

    // Handling reconnection errors
    clientSocket.once("error", (error) => {
      console.error("Reconnection failed:", error);
      done(new Error("Reconnection failed: " + error.message));
    });
  });
});
