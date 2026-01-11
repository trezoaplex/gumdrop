import { AccountInfo } from '@trezoa/web3.js';

import { AccountInfo as TokenAccountInfo } from '@trezoa/tpl-token';

export interface TokenAccount {
  pubkey: string;
  account: AccountInfo<Buffer>;
  info: TokenAccountInfo;
}
