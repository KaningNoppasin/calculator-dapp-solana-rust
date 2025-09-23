import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { SolanaCalculatorDapp } from "../target/types/solana_calculator_dapp";
const assert = require('assert');

describe("solana-calculator-dapp", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env()
  anchor.setProvider(provider);

  const calculator = anchor.web3.Keypair.generate()
  const program = anchor.workspace.solanaCalculatorDapp as Program<SolanaCalculatorDapp>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize().rpc();
    console.log("Your transaction signature", tx);
  });

  it('Creates a calculator', async () => {
    await program.methods
            .create("Cpr.E 888 KMUTNB BKK TH")
            .accounts({
                      calculator: calculator.publicKey,
                      user: provider.wallet.publicKey,
            })
            .signers([calculator]).rpc();
    const account = await program.account.calculator.fetch(calculator.publicKey);
    console.log("Account data:", account);
    assert.ok(account.greeting === "Cpr.E 888 KMUTNB BKK TH");
  });

  it("Adds two numbers", async () => {
    await program.methods
            .add(new anchor.BN(4), new anchor.BN(2))
            .accounts({
                      calculator: calculator.publicKey,
            })
            .rpc()
    const account = await program.account.calculator.fetch(calculator.publicKey);
    console.log("Account data:", account);
    assert.ok(account.greeting === "Cpr.E 888 KMUTNB BKK TH");
    assert.ok(account.result.eq(new anchor.BN(6)));
    assert.ok(account.remainder.eq(new anchor.BN(0)));
  });

  it('Multiplies two numbers', async () => {
    await program.methods
            .multiply(new anchor.BN(4), new anchor.BN(2))
            .accounts({
                      calculator: calculator.publicKey,
            })
            .rpc()
    const account = await program.account.calculator.fetch(calculator.publicKey);
    console.log("Account data:", account);
    assert.ok(account.greeting === "Cpr.E 888 KMUTNB BKK TH");
    assert.ok(account.result.eq(new anchor.BN(8)));
    assert.ok(account.remainder.eq(new anchor.BN(0)));

  })

  it('Subtracts two numbers', async () => {
    await program.methods
            .subtract(new anchor.BN(4), new anchor.BN(2))
            .accounts({
                      calculator: calculator.publicKey,
            })
            .rpc()
    const account = await program.account.calculator.fetch(calculator.publicKey);
    console.log("Account data:", account);
    assert.ok(account.greeting === "Cpr.E 888 KMUTNB BKK TH");
    assert.ok(account.result.eq(new anchor.BN(2)));
    assert.ok(account.remainder.eq(new anchor.BN(0)));
  });

  it('Divides two numbers', async () => {
    await program.methods
            .divide(new anchor.BN(7), new anchor.BN(2))
            .accounts({
                      calculator: calculator.publicKey,
            })
            .rpc()
    const account = await program.account.calculator.fetch(calculator.publicKey);
    console.log("Account data:", account);
    assert.ok(account.greeting === "Cpr.E 888 KMUTNB BKK TH");
    assert.ok(account.result.eq(new anchor.BN(3)));
    assert.ok(account.remainder.eq(new anchor.BN(1)));
  });

});
