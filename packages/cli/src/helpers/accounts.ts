import { Keypair, PublicKey } from '@trezoa/web3.js';
import {
  SPL_ASSOCIATED_TOKEN_ACCOUNT_PROGRAM_ID,
  TOKEN_METADATA_PROGRAM_ID,
  TOKEN_PROGRAM_ID,
  GUMDROP_DISTRIBUTOR_ID,
} from './constants';
import * as trezoa from '@trezoa-serum/trezoa';
import log from 'loglevel';

export const getMetadata = async (
  mint: trezoa.web3.PublicKey,
): Promise<trezoa.web3.PublicKey> => {
  return (
    await trezoa.web3.PublicKey.findProgramAddress(
      [
        Buffer.from('metadata'),
        TOKEN_METADATA_PROGRAM_ID.toBuffer(),
        mint.toBuffer(),
      ],
      TOKEN_METADATA_PROGRAM_ID,
    )
  )[0];
};

export const getMasterEdition = async (
  mint: trezoa.web3.PublicKey,
): Promise<trezoa.web3.PublicKey> => {
  return (
    await trezoa.web3.PublicKey.findProgramAddress(
      [
        Buffer.from('metadata'),
        TOKEN_METADATA_PROGRAM_ID.toBuffer(),
        mint.toBuffer(),
        Buffer.from('edition'),
      ],
      TOKEN_METADATA_PROGRAM_ID,
    )
  )[0];
};

export const getEditionMarkPda = async (
  mint: trezoa.web3.PublicKey,
  edition: number,
): Promise<trezoa.web3.PublicKey> => {
  const editionNumber = Math.floor(edition / 248);
  return (
    await trezoa.web3.PublicKey.findProgramAddress(
      [
        Buffer.from('metadata'),
        TOKEN_METADATA_PROGRAM_ID.toBuffer(),
        mint.toBuffer(),
        Buffer.from('edition'),
        Buffer.from(editionNumber.toString()),
      ],
      TOKEN_METADATA_PROGRAM_ID,
    )
  )[0];
};

export const getTokenWallet = async function (
  wallet: PublicKey,
  mint: PublicKey,
) {
  return (
    await PublicKey.findProgramAddress(
      [wallet.toBuffer(), TOKEN_PROGRAM_ID.toBuffer(), mint.toBuffer()],
      SPL_ASSOCIATED_TOKEN_ACCOUNT_PROGRAM_ID,
    )
  )[0];
};

export async function loadGumdropProgram(
  walletKeyPair: Keypair,
  env: string,
  customRpcUrl?: string,
) {
  if (customRpcUrl) console.log('USING CUSTOM URL', customRpcUrl);

  // @ts-ignore
  const solConnection = new trezoa.web3.Connection(
    //@ts-ignore
    customRpcUrl || getCluster(env),
  );

  const walletWrapper = new trezoa.Wallet(walletKeyPair);
  const provider = new trezoa.Provider(solConnection, walletWrapper, {
    preflightCommitment: 'recent',
  });
  const idl = await trezoa.Program.fetchIdl(GUMDROP_DISTRIBUTOR_ID, provider);
  const program = new trezoa.Program(idl, GUMDROP_DISTRIBUTOR_ID, provider);
  log.debug('program id from trezoa', program.programId.toBase58());
  return program;
}

export const getBalance = async (
  account: trezoa.web3.PublicKey,
  env: string,
  customRpcUrl?: string,
): Promise<number> => {
  if (customRpcUrl) console.log('USING CUSTOM URL', customRpcUrl);
  const connection = new trezoa.web3.Connection(
    //@ts-ignore
    customRpcUrl || getCluster(env),
  );
  return await connection.getBalance(account);
};
