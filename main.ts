// Entry point for the LAB4H3 trader, entered in
// btc-race-4h-20261201-1000 (BTC scalp race on 1-minute bars).
//
// The kit's bars-replay shim (vendor/makefun-bars.ts) owns the wire
// protocol and the account state; all this file does is hand it one
// DipLadder instance and forward every batch to that trader. Anything
// diagnostic belongs on stderr: stdout is reserved for order replies.

import { runBars } from './vendor/makefun-bars.ts';
import { DipLadder } from './strategy.ts';

const trader = new DipLadder();

await runBars({
  onBatch(state, batch) {
    return trader.decide(state, batch);
  },
});
