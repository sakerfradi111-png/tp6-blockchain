import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const avant = await provider.getBalance(alice.address);
const bob = ethers.Wallet.createRandom().connect(provider);
const tx = await alice.sendTransaction({ to: bob.address, value: ethers.parseEther("1.5") });
const recu = await tx.wait();
console.log("Bloc", recu.blockNumber, "Gaz", recu.gasUsed);
console.log(ethers.formatEther(await provider.getBalance(bob.address)));
console.log(await provider.getTransactionCount(alice.address));
const apres = await provider.getBalance(alice.address);
console.log("--- Q1 ---");
console.log("Perte Alice (ETH):", ethers.formatEther(avant - apres));
console.log("gasPrice effectif (gwei):", ethers.formatUnits(recu.gasPrice, "gwei"));
console.log("Frais = gasUsed x gasPrice (ETH):", ethers.formatEther(recu.gasUsed * recu.gasPrice));
console.log("Bob privée:", bob.privateKey);
// Q3 : Bob envoie tout son solde
const solde = await provider.getBalance(bob.address);
console.log("--- Q3 ---");
try { await bob.sendTransaction({ to: alice.address, value: solde }); }
catch (e) { console.log("Erreur:", e.error?.message ?? e.info?.error?.message ?? e.shortMessage); }
const fee = await provider.getFeeData();
const cout = 21000n * fee.maxFeePerGas;
const tx2 = await bob.sendTransaction({ to: alice.address, value: solde - cout, gasLimit: 21000n,
  maxFeePerGas: fee.maxFeePerGas, maxPriorityFeePerGas: fee.maxPriorityFeePerGas });
await tx2.wait();
console.log("Correction : envoyé", ethers.formatEther(solde - cout), "ETH ; reste Bob :", ethers.formatEther(await provider.getBalance(bob.address)));
