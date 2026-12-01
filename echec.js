import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(2);
console.log("=== Transaction échouée (REVERT) ===");
const avant = await provider.getBalance(alice.address);
// code d'initialisation 0x60006000fd = PUSH1 0, PUSH1 0, REVERT
let hash;
try { hash = (await alice.sendTransaction({ data: "0x60006000fd", gasLimit: 100000n })).hash; }
catch (e) { hash = e.error.data.txHash; console.log("Nœud :", e.error.message); }
const r = await provider.getTransactionReceipt(hash);
console.log("hash:", hash, "bloc", r.blockNumber);
const apres = await provider.getBalance(alice.address);
console.log("status:", r.status, "(0 = Fail) ; gasUsed:", r.gasUsed.toString(), "/ limite 100000");
console.log("Frais payés malgré l'échec (ETH):", ethers.formatEther(avant - apres));
console.log("=== Trou de nonce ===");
await provider.send("evm_setAutomine", [false]);
const n = await provider.getTransactionCount(alice.address, "pending");
const fee = await provider.getFeeData();
const opts = { to: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8", value: 1n, gasLimit: 21000n, maxFeePerGas: fee.maxFeePerGas, maxPriorityFeePerGas: fee.maxPriorityFeePerGas };
await alice.sendTransaction({ ...opts, nonce: n + 1 });
await provider.send("evm_mine", []);
let b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log(`tx nonce ${n+1} envoyée seule -> bloc ${Number(b.number)} contient ${b.transactions.length} tx (elle attend le nonce ${n})`);
await alice.sendTransaction({ ...opts, nonce: n });
await provider.send("evm_mine", []);
b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log(`tx nonce ${n} envoyée -> bloc ${Number(b.number)} contient ${b.transactions.length} tx (les deux passent dans l'ordre)`);
await provider.send("evm_setAutomine", [true]);
