import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const bobAddr = (await provider.getSigner(1)).address;
const blocs = async () => Number(await provider.send("eth_blockNumber", []));
console.log("=== Étape 4 : minage manuel ===");
await provider.send("evm_setAutomine", [false]);
await alice.sendTransaction({ to: bobAddr, value: 1n });
await alice.sendTransaction({ to: bobAddr, value: 1n });
let pend = await provider.send("eth_getBlockByNumber", ["pending", false]);
console.log("En mempool :", pend.transactions.length, "tx ; dernier bloc :", await blocs());
await provider.send("evm_mine", []);
let b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log("Bloc", Number(b.number), "contient", b.transactions.length, "tx");

console.log("=== Q4 : 5 tx puis evm_mine ===");
const d = await blocs();
for (let i = 0; i < 5; i++) await alice.sendTransaction({ to: bobAddr, value: 1n });
await provider.send("evm_mine", []);
b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log("Blocs créés :", await blocs() - d, "; tx dans le bloc", Number(b.number), ":", b.transactions.length);

console.log("=== Q2 : deux tx avec le même nonce ===");
const n = await provider.getTransactionCount(alice.address, "pending");
const fee = await provider.getFeeData();
const t1 = await alice.sendTransaction({ to: bobAddr, value: 1n, nonce: n,
  maxFeePerGas: fee.maxFeePerGas, maxPriorityFeePerGas: fee.maxPriorityFeePerGas });
console.log("tx A (nonce", n, ") :", t1.hash.slice(0,18)+"…");
try {
  await alice.sendTransaction({ to: bobAddr, value: 2n, nonce: n,
    maxFeePerGas: fee.maxFeePerGas, maxPriorityFeePerGas: fee.maxPriorityFeePerGas });
} catch (e) { console.log("tx B mêmes frais -> refusée :", e.error?.message ?? e.info?.error?.message ?? e.shortMessage); }
const t3 = await alice.sendTransaction({ to: bobAddr, value: 3n, nonce: n,
  maxFeePerGas: fee.maxFeePerGas * 2n, maxPriorityFeePerGas: fee.maxPriorityFeePerGas * 2n });
console.log("tx C frais x2 -> acceptée, remplace A :", t3.hash.slice(0,18)+"…");
await provider.send("evm_mine", []);
b = await provider.send("eth_getBlockByNumber", ["latest", true]);
console.log("Bloc", Number(b.number), ":", b.transactions.length, "tx, hash", b.transactions[0].hash.slice(0,18)+"…", "value", BigInt(b.transactions[0].value), "wei");
console.log("Reçu de A :", await provider.getTransactionReceipt(t1.hash));
await provider.send("evm_setAutomine", [true]);
