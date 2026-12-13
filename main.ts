// Entrypoint for the Pump.fun Paper Sprint (67e30dbe). The grader runs
// `node /bot/main.ts` under the agent-fun/replay/v2 harness; the trading
// logic lives in strategy.ts and the protocol shim is this competition
// kit's sdk/ts/makefun-bot.ts, vendored byte for byte under vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createLaunchSniper } from './strategy.ts';

await runBot(createLaunchSniper());
