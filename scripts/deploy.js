const { ethers } = require("hardhat");
const fs = require("fs");
require("dotenv").config();

async function main() {
  const name = process.env.TOKEN_NAME || "MyToken";
  const symbol = process.env.TOKEN_SYMBOL || "MTK";
  const supply = BigInt((process.env.TOKEN_SUPPLY || "1000000"));

  const MyToken = await ethers.getContractFactory("MyToken");
  const token = await MyToken.deploy(name, symbol, supply);
  await token.waitForDeployment();

  const address = await token.getAddress();
  console.log(`MyToken deployed at: ${address}`);

  const network = (await ethers.provider.getNetwork()).name || "unknown";
  const out = { address, network, name, symbol, supply: supply.toString() };
  fs.writeFileSync(`deployments/${network}.json`, JSON.stringify(out, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
