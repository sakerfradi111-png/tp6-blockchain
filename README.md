# TP 6 – Ethereum en pratique

Module Blockchain · ING-4-SSIR · TEK-UP University · 2026–2027

Simulation d'une blockchain Ethereum en local avec **Hardhat 2** et **ethers.js v6** :
nœud local, création de clés, transferts, minage à la demande, nonce.

## Installation

```bash
npm install
```

## Utilisation

1. Lancer le nœud local (laisser ce terminal ouvert) :

   ```bash
   npx hardhat node
   ```

   Serveur JSON-RPC sur `http://127.0.0.1:8545`, Chain ID `31337`, 20 comptes de 10 000 ETH.

2. Dans un second terminal, lancer les scripts :

| Commande | Script | Ce qu'il fait |
|---|---|---|
| `node cles.js` | Étape 2 | Génère une clé privée, la clé publique, l'adresse et la phrase mnémonique (sans réseau) |
| `node tp6.js` | Étape 3 · Q1, Q3 | Envoie 1,5 ETH d'Alice (compte #0) à Bob, calcule les frais, puis Bob essaie d'envoyer tout son solde |
| `node mine.js` | Étape 4 · Q2, Q4 | Coupe l'automine, mine à la demande, 5 tx dans un bloc, deux tx avec le même nonce |
| `node echec.js` | Partie 1 · Q5 | Transaction qui échoue (REVERT) mais paie quand même le gaz, et démonstration d'un trou de nonce |

Pour repartir d'une chaîne neuve, arrêter le nœud (Ctrl+C) et le relancer.

## MetaMask (étape 5)

- Réseau : URL RPC `http://127.0.0.1:8545`, Chain ID `31337`, symbole `ETH`
- Importer un compte avec la clé privée de Bob, puis envoyer 0,1 ETH vers le compte #1

## ⚠️ Sécurité

Les clés des comptes Hardhat sont **publiques**. Ne jamais envoyer de vrais ETH à ces adresses
et ne jamais utiliser ces clés sur le réseau principal.
