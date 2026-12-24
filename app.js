import { encodeFunctionData, parseAbi } from "https://esm.sh/viem@2";
import { privateKeyToAccount } from "https://esm.sh/viem@2/accounts";
const byId=(id)=>document.getElementById(id);
byId("buildBtn").addEventListener("click",async()=>{
 try{
  let pk=byId("pk").value.trim(); if(!pk.startsWith("0x")) pk="0x"+pk;
  const account=privateKeyToAccount(pk);
  byId("addr").textContent="Alamat: "+account.address;
  const sig=byId("sig").value.trim(); const abi=parseAbi([sig]);
  const fnName=sig.match(/function\s+([^(]+)/)?.[1]?.trim()||"withdraw";
  const withdrawCalldata=encodeFunctionData({abi,functionName:fnName,args:[]});
  const payload={chainId:10,compromisedEOA:account.address,authorization:{contractAddress:byId("delegate").value.trim()},executeRescueArgs:{stakingContract:byId("staking").value.trim(),withdrawCalldata,wctToken:byId("wct").value.trim(),recipient:byId("recipient").value.trim()}};
  byId("output").textContent=JSON.stringify(payload,null,2); byId("pk").value="";
 }catch(e){ byId("output").textContent="Error: "+e.message; }
});
