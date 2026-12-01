import { ethers } from "ethers";
const w = ethers.Wallet.createRandom();
console.log("privée  ", w.privateKey, `(${w.privateKey.length-2} hex)`);
console.log("publique", w.signingKey.publicKey, `(${w.signingKey.publicKey.length-2} hex)`);
console.log("adresse ", w.address, `(${w.address.length-2} hex)`);
console.log("phrase  ", w.mnemonic.phrase);
