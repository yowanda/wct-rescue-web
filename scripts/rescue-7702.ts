import "dotenv/config";
import { createWalletClient, encodeFunctionData, http, parseAbi } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { optimism } from "viem/chains";

const sponsorAccount = privateKeyToAccount(process.env.SPONSOR_PRIVATE_KEY as `0x${string}`);
const compromisedAccount = privateKeyToAccount(process.env.COMPROMISED_PRIVATE_KEY as `0x${string}`);

const sponsorClient = createWalletClient({
  account: sponsorAccount,
  chain: optimism,
  transport: http(process.env.OP_RPC_URL!),
});

const delegateAbi = parseAbi([
  "function executeRescue(address stakingContract, bytes withdrawCalldata, address wctToken, address recipient) external",
]);

const stakingAbi = parseAbi([
  process.env.WITHDRAW_SIG || "function withdraw() external",
]);

async function main() {
  const auth = await sponsorClient.signAuthorization({
    account: compromisedAccount,
    contractAddress: process.env.RESCUE_DELEGATE as `0x${string}`,
  });

  const fnName = (process.env.WITHDRAW_SIG || "function withdraw() external")
    .match(/function\s+([^(]+)/)?.[1]
    ?.trim() || "withdraw";

  const withdrawCalldata = encodeFunctionData({
    abi: stakingAbi,
    functionName: fnName,
  });

  const hash = await sponsorClient.writeContract({
    address: compromisedAccount.address,
    abi: delegateAbi,
    functionName: "executeRescue",
    args: [
      process.env.STAKING_CONTRACT as `0x${string}`,
      withdrawCalldata,
      process.env.WCT_TOKEN as `0x${string}`,
      process.env.SAFE_RECIPIENT as `0x${string}`,
    ],
    authorizationList: [auth],
  });

  console.log("Tx hash:", hash);
}

main().catch(console.error);
