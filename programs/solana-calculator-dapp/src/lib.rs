use anchor_lang::prelude::*;

declare_id!("H6DmYrVGB7nrrJnYug6A4qHhRma759DRX9ufszkAyZCP");

#[program]
pub mod solana_calculator_dapp {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
