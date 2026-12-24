import { encodeFunctionData, parseAbi } from "https://esm.sh/viem@2";

const byId = (id) => document.getElementById(id);

byId("buildBtn").addEventListener("click", () => {
  const sig = byId("sig").value.trim();
  const abi = parseAbi([sig]);
  const fnName = sig.match(/function\s+([^(]+)/)?.[1]?.trim() || "withdraw";

  const withdrawCalldata = encodeFunctionData({
    abi,
    functionName: fnName,
    args: [],
  });

  const payload = {
    chainId: 10,
    targetCompromisedEOA: byId("compromised").value.trim(),
    authorization: {
      contractAddress: byId("delegate").value.trim(),
    },
    executeRescueArgs: {
      stakingContract: byId("staking").value.trim(),
      withdrawCalldata,
      wctToken: byId("wct").value.trim(),
      recipient: byId("recipient").value.trim(),
    },
  };

  byId("output").textContent = JSON.stringify(payload, null, 2);
});
