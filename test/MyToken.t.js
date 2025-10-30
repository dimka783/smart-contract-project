const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  it("deploys with correct name/symbol and mints supply to owner", async () => {
    const [owner, user] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy("MyToken", "MTK", 1000n);
    await token.waitForDeployment();

    expect(await token.name()).to.equal("MyToken");
    expect(await token.symbol()).to.equal("MTK");

    const decimals = await token.decimals();
    const bal = await token.balanceOf(owner.address);
    expect(bal).to.equal(1000n * 10n ** BigInt(decimals));

    await expect(token.connect(user).pause()).to.be.reverted; // onlyOwner
  });

  it("pause/unpause blocks transfers", async () => {
    const [owner, user] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy("MyToken", "MTK", 1000n);
    await token.waitForDeployment();

    const decimals = await token.decimals();
    await token.pause();
    await expect(token.transfer(user.address, 1n * 10n ** BigInt(decimals))).to.be.revertedWith("Token is paused");

    await token.unpause();
    await expect(token.transfer(user.address, 1n * 10n ** BigInt(decimals))).to.emit(token, "Transfer");
  });

  it("burn reduces total supply", async () => {
    const [owner] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy("MyToken", "MTK", 1000n);
    await token.waitForDeployment();

    const decimals = await token.decimals();
    const ts1 = await token.totalSupply();
    await token.burn(10n * 10n ** BigInt(decimals));
    const ts2 = await token.totalSupply();
    expect(ts2).to.equal(ts1 - 10n * 10n ** BigInt(decimals));
  });
});
