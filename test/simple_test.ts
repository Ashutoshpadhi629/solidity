import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("SimpleContract", () => {
  it("should set the number", async () => {
    const instance = await ethers.deployContract("SimpleContract");
    await instance.set(42);
    const storedNumber = await instance.number();
    expect(storedNumber).to.equal(42n, "The number was not stored correctly");
  });
});
