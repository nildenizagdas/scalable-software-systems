describe("Reconnect Functionality", function () {
  let expect;
  let io;
  let clientSocket;

  before(async function () {
    const chaiModule = await import("chai");
    const ioModule = await import("socket.io-client");
    const chaiAsPromisedModule = await import("chai-as-promised");

    chaiModule.use(chaiAsPromisedModule.default);
    expect = chaiModule.expect;
    io = ioModule.default;

    clientSocket = io("http://localhost:3000", {
      "reconnection delay": 0,
      "reopen delay": 0,
      "force new connection": true,
      transports: ["websocket"],
    });

    return new Promise((resolve, reject) => {
      clientSocket.emit("reconnectPlayers", { token: "someToken" });
      clientSocket.on("connect", () => {
        resolve();
      });
      clientSocket.on("connect_error", (error) => {
        reject(new Error("Failed to connect to server: " + error.message));
      });
    });
  });

  after(function () {
    if (clientSocket.connected) {
      clientSocket.disconnect();
    }
  });

  it("should handle reconnection properly", async (done) => {
    clientSocket.emit("reconnectPlayer", { token: "someToken" });
    console.log("pls");

    const data = await new Promise((resolve, reject) => {
      clientSocket.once("reconnected", resolve);
      clientSocket.once("error", reject);
    }).then(done, done);

    expect(data.message).to.equal("Reconnected successfully");
  });
});
