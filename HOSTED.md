# Keep price alerts running while your laptop is off

[Check availability](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github) · [Set a free 24h BTC, ETH or SOL alert](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github#try) · [Preview prices only](https://t.me/CryptoPinoBot?start=demo) · [Free local bot](https://locomotive-production-fccf7f06.up.railway.app/bot)

[Choose a free 24-hour watch](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github#try). Select SOL, BTC or ETH. Enter an exact USD target with up to two decimals, or choose a move of 2% or 5% in either direction. Review the fixed USD threshold, open Telegram, tap Start and confirm using the bot keyboard. Opening the link alone does not use your trial. To skip the web form, [open the bot](https://t.me/CryptoPinoBot?start=trial) and send `/trial SOL 100` with your own asset and USD target. Get a baseline, then alerts when five-minute Kraken samples cross your target. Moves between checks can be missed. One threshold per new private chat before its first invoice. No automatic charge. Use `/stop` to pause. Paid activation replaces this watch, so add your thresholds again.

Open [@CryptoPinoBot](https://t.me/CryptoPinoBot?start=demo) and tap Start or send `/demo`. You get real Kraken quotes plus a clearly simulated threshold crossing. No signup or payment for the preview. For account access send `/login` and enter the one-time code only on the official plans page.

With active monitoring, send `/add SOL 100` for a USD threshold. Use `/list` to see the IDs and `/remove 1` to delete your own alert with ID 1. `/stop` pauses notifications and `/resume` resets the baseline. No commands authorize trades.

Choose USD thresholds for BTC, ETH or SOL. The shared Railway worker reads Kraken and sends a baseline and subsequent crossings to one private Telegram chat. It never places trades. A move that reverses between samples can be missed. Deployments and outages can interrupt monitoring.

### Is my free alert still running?

Send `/status` in the private chat. With an active trial and one alert, look for the time of the last successful Kraken check in UTC. A new timestamp and an unchanged price mean the bot checked again. The timestamp can lag during an outage.

For example, with a $100 target and a $99 reading, the next trigger is ≥ $100. After a reading of exactly $100, the next trigger is < $100. Trial checks run every five minutes. A quiet chat can simply mean no crossing was observed. After `/resume`, wait for a fresh first reading.

If the first price never arrives, check `/status` and `/list` in the private bot chat. [Tell us where you got stuck](https://github.com/Damfortx/agent-tools-x402/issues/new?template=hosted.yml). The form is public. Omit screenshots, price targets, sign-in codes and payment details.

### Would a five-minute check catch your alert?

Suppose your target is $100. These are simulated prices, one minute apart.

| Minute | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Price in USD | 98 | 99 | 101 | 102 | 99 | 98 |

A check at minutes 0 and 5 sees $98 both times. A check every minute sees an upward crossing at minute 2 and a downward crossing at minute 4. Even one-minute checks can miss shorter moves. If you need to know about every trade at your target, sampled alerts are a poor fit.

Run `node examples/sampling.mjs` offline to reproduce both results. To test your own sequence, pass a target followed by at least six one-minute prices to [the example](examples/sampling.mjs). For instance, `node examples/sampling.mjs 50 49 50 50 50 51 51` detects the same upward crossing at minute 1 and minute 5 respectively. The first price sets the baseline. A price equal to the target counts as above.

### Compare plans

| 30-day plan | Thresholds | Target cadence | USDC |
|---|---:|---:|---:|
| Personal | 3 | 5 minutes | 9 |
| Pro | 15 | 1 minute | 29 |
| Agency | 60 | 30 seconds | 99 |

Check [live status](https://locomotive-production-fccf7f06.up.railway.app/plans.json) first. When ready, open the bot linked on the official plans page, send /start and enter the temporary code on that page only. Use /status to check access, /stop to mute or /resume to restart. Muting does not extend access.

Checkout is on the website. Use a Solana Pay wallet that supports USDC and memos. Check the recipient, amount and memo before signing. Network fees are separate. Never send a plain transfer. If confirmation is delayed, use the transaction signature in your private account. Do not pay twice. Each renewal is manual. If access expires, reactivation clears previous thresholds.

The free script runs locally and does not need a subscription. The 33 x402 API tools are separate pay-per-call services.
