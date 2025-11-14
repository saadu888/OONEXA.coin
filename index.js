require("dotenv").config();
const StellarSDK = require("stellar-sdk");

const server = new StellarSDK.Server("https://api.testnet.minepi.com");

// Issuer and Distributor Keys
const ISSUER_SECRET = process.env.ISSUER_SECRET;
const DISTRIBUTOR_PUBLIC = process.env.DISTRIBUTOR_PUBLIC;

const issuerKeypair = StellarSDK.Keypair.fromSecret(ISSUER_SECRET);

async function mintToken() {
  const asset = new StellarSDK.Asset("OX", issuerKeypair.publicKey());

  const account = await server.loadAccount(issuerKeypair.publicKey());

  const transaction = new StellarSDK.TransactionBuilder(account, {
    fee: "100000",
    networkPassphrase: StellarSDK.Networks.TESTNET
  })
    .addOperation(
      StellarSDK.Operation.payment({
        destination: DISTRIBUTOR_PUBLIC,
        asset: asset,
        amount: "10000000" // your supply
      })
    )
    .setTimeout(60)
    .build();

  transaction.sign(issuerKeypair);

  const result = await server.submitTransaction(transaction);

  console.log("MINTED SUCCESSFULLY!");
  console.log(result);
}

mintToken();
