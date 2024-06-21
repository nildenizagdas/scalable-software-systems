import chai from "chai";
import chaiHttp from "chai-http";
import { app } from "../src/index"; // Adjust path as necessary based on your project structure
import expect from chai.expect;

chai.use(chaiHttp);

describe("API Endpoints", () => {
  it("GET /api/someEndpoint", (done) => {
    chai
      .request(app)
      .get("/api/someEndpoint")
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.be.an("object");
        done();
      });
  });

  // Add more tests as needed
});
