use anchor_lang::prelude::*;

declare_id!("H6DmYrVGB7nrrJnYug6A4qHhRma759DRX9ufszkAyZCP");

#[program]
pub mod solana_calculator_dapp {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }

    pub fn create(ctx:Context<Create>, init_message: String) -> ProgramResult {

    }

    pub fn add(ctx: Context<Addition>, num1: i64, num2: i64) -> ProgramResult {

    }

    pub fn multiply(ctx: Context<Multiplication>, num1: i64, num2: i64) -> ProgramResult {

    }

    pub fn subtract(ctx: Context<Subtraction>, num1: i64, num2: i64) -> ProgramResult {

    }

    pub fn divide(ctx: Context<Division>, num1: i64, num2: i64) -> ProgramResult {

    }
}

#[derive(Accounts)]
pub struct Initialize {}
