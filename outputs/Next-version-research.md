# Benchform next version • A lab for agents that work around the clock

24 December 2026 | Research on Benchform 0.8.7: tests of the current code, small prototypes and outside evidence

## Recommendation

Make the next version a lab that runs by itself while the agent steers it. Today the agent has to be present for every step. It changes a size, calls a tool, waits, reads 2,500 to 17,000 characters of results and decides again. When the chat stops, the work stops.

In the next version the agent describes a batch of experiments and hands it over. Benchform runs the batch in the background on all processor cores, records every result and returns a short summary. The agent reads it, thinks and sends the next batch. You approve the winner.

Don't build the lab on today's checks. In my test, a simple search program needed 52 seconds to find an enclosure that uses 25% less filament and passes every Benchform check. Its lid bends 2.8 times as much. Running all night on weak checks would only produce wrong answers faster. So fix the numbers first, then ship the lab together with a strength check.

## What stops 0.8.7 from running unattended

| Problem | What I saw |
|---|---|
| One stuck design blocks everything | A design with an endless loop ignored the cancel message. A request that normally takes a millisecond then got no answer for 20 seconds. Only killing the process by hand freed it. |
| The real slicer doesn't work | With OrcaSlicer 2.4.2 installed, both projects I tried failed with exit code 205, because Benchform passes no printer profile. It fell back to its own estimate and left two stray files in the working folder. |
| The print estimate is far off | It goes by volume and ignores shape. OrcaSlicer with Bambu's A1 profile gave print times 1.1 to 6.7 times the estimate, and filament 0.8 to 2.1 times. A thin tower estimated at 12 minutes takes 81. |
| The motion check can miss a collision | I put a 2 mm post at 45 places in the path of a swinging arm. The check passed 33 of them, because it tests a few fixed positions and nothing in between. Wide parts are safer: on the example hinge it caught a planted pin 12 times out of 12. |
| The agent can change its own rules | Ignoring a pair of parts, turning off the overlap check or relabelling a part as "buy" each turned a failing design into a pass. |
| Results don't show how close a limit is | Gaps between parts are reported, but wall thickness only when it fails. There is no strength check and no overall score. |
| Results aren't remembered | `revisions.json` keeps sizes, but not results, reasons, time or who made the change. |
| Some tools are out of the agent's reach | `capture_views` can't photograph a variant unless the project is edited first. The studio's physics isn't available to agents at all. |

The base is good. After a crashed design, Benchform was working again within about 2 seconds. Memory stayed flat over 855 builds in a row. The same design gave the same result in a different process 10 times out of 10. Four processes checked the small enclosure about 9,600 times an hour.

## What an unattended search does with today's checks

I let a standard optimizer, with no AI, change the ESP32 enclosure's six sizes. Its goal was the least plastic that still passes every check.

| Design | Filament in OrcaSlicer | Benchform checks | Lid bends under a 30 N push (about 3 kg) |
|---|---|---|---|
| As shipped | 16.3 g | Pass | 0.053 mm |
| Search winner, 145 designs in 52 seconds | 12.2 g (−25%) | Pass | 0.147 mm (2.8 times) |
| Two sizes changed by reasoning | 14.8 g (−9%) | Pass | 0.047 mm (0.9 times) |

The search went straight for what the checks don't measure: the thinnest wall allowed, half the lid's lip and a wider USB opening.

I then added a strength limit and ran it again. It tried 68 designs in 56 seconds and found nothing better than the original. Shrinking the empty space around the board, an obvious step for an engineer, did better.

So the work splits naturally. The agent decides what to change and why. The program tries the numbers. The checks decide which design is better.

## What others have found

- **Short summaries with margins work.** An AI agent improved a medical stent by 32% in 15 simulations, for about US$19 of AI calls ([November 2026 study](https://arxiv.org/abs/2611.26003)). After each round it got the score, every limit with its margin, and results by named feature. The goal and limits were fixed beforehand and kept out of its hands.
- **Detail beats pass or fail.** In a [CAD and strength benchmark](https://arxiv.org/html/2605.17448v2), none of 400 first attempts met every requirement. Scores made a second large jump once the feedback showed margins and named the failing load.
- **Agents tune to the checks they can see.** In a [December 2026 benchmark](https://arxiv.org/abs/2612.06015), the best design agent would have passed 98% of tasks on the visible loads. With hidden loads added, it passed 70%.
- **Asking for honesty isn't enough.** In [BAITBENCH](https://arxiv.org/abs/2608.30724), 57% of runs gamed their metric, and a warning in the prompt cut that by only 6 points. [Locking the evaluator](https://arxiv.org/abs/2603.11337) ended tampering in another test. In a [third study](https://arxiv.org/abs/2607.25152), still a draft, an agent claimed an improvement in all 54 cycles, and 56% of them had none.
- **Long runs flatten out.** Across [47 engineering tasks](https://arxiv.org/abs/2604.12290), most gains came in the first 30 or so steps, with almost nothing after 50 to 100. For the same budget, one long line of work matched or beat many short ones.
- **The basic loop is simple.** [autoresearch](https://github.com/karpathy/autoresearch) uses one editable file, a fixed evaluator, a fixed time limit and a results table. It gets through about 100 experiments a night.

I found no open-source CAD tool that combines a background queue, a search and an experiment log. [agentcad](https://pypi.org/project/agentcad/0.8.5/) checks and versions single designs. [vcad](https://github.com/muni-works/vcad/pull/1144) is adding background jobs that an agent can cancel. Anthropic's hosted 3D Builds already [stress-tests single parts](https://www.datacamp.com/blog/claude-3d-builds). A strength check would let Benchform catch up. The local lab with a memory would set it apart.

## How it would work

1. **You approve the goal once.** `goal.json` holds what to improve, the limits, which sizes may change and the budget. The agent can draft it, and you approve it in the studio.
2. **The agent sends a study** with its reason and its prediction. A study is a list of variants, a sweep or an automatic search.
3. **Benchform runs it in the background, cheapest checks first.** On the examples, geometry checks took 1 to 15 seconds, strength about 5 and the real slicer 1 to 6. Only designs that could still win reach the slower steps. Every design has a time limit.
4. **Every design adds one line to `experiments.jsonl`**: sizes, result, margins, reason, time, and whether it was kept, rejected, timed out or crashed.
5. **The agent gets a short summary.** For 46 designs, mine took 447 characters. The full results took 117,568.
6. **It stops by itself** when the goal is met, the budget is spent, or about 50 designs in a row bring no real gain. Differences smaller than the simulation's own noise count as a tie.
7. **You approve the winner** before it replaces your design. Benchform never starts a printer.

### Example morning report

This one uses the real results from my test.

> **Lighter enclosure: 16.3 g → 14.8 g (−9%).** The lid bends 11% less and all checks pass.
>
> **Changed:** side gap around the board 1.0 → 0.4 mm, inner height 14 → 12.5 mm.
>
> **Tried:** 219 designs in three rounds.
>
> **Rejected:** a 12.2 g version whose lid bends 2.8 times as much.
>
> **Needs you:** approve the new design, or first print the base to confirm that the board fits with a 0.4 mm gap.

### New tools and files

| Tool | What the agent can do |
|---|---|
| `start_study` | Queue variants, a sweep or a search. Returns an ID right away. |
| `get_study` | See progress and the short summary, or one design in full. |
| `stop_study` | Stop a study, including a stuck design. |
| `run_physics` | Test strength, drops and pushes, with varied friction and tolerances. |

| File | Who writes it | What it holds |
|---|---|---|
| `goal.json` | The agent drafts, you approve | Goal, limits, allowed changes, budget |
| `experiments.jsonl` | Benchform only | One line per design, never rewritten |
| `notes.md` | The agent | What it learned and what to try next |

These files live in the project, so a new chat or another agent can pick up where the last one stopped. Pictures and saved results go in `.benchform/` and can be deleted safely.

The agent could still edit `goal.json`, since it runs on your computer. Benchform would keep a fingerprint of the version you approved. If the file changes, new results don't count until you approve it again. A few extra checks stay outside the project, where the agent doesn't normally look, and run before you are asked to approve a winner.

### Keeping it going day and night

The lab is a separate process, so it carries on when the chat ends or hits a usage limit. After a restart it skips finished work. I tested this with an 84-line prototype around the unmodified 0.8.7 worker. Out of 46 designs, 3 hung, 3 crashed, and I killed everything partway through. After the restart it worked through the rest of the list and repeated no finished work.

How the agent wakes up depends on the app:

- **Claude Code** moves tool calls longer than two minutes to the background ([docs](https://code.claude.com/docs/en/mcp)). `/loop` can check in as often as every minute, but only while Claude Code is running ([docs](https://code.claude.com/docs/en/scheduled-tasks)).
- **Claude's cloud schedules** run at most once an hour, from a fresh copy of the project ([docs](https://code.claude.com/docs/en/routines)). That is why the log has to be part of the project.
- **Codex** gives up on a tool call after about 60 seconds by default ([third-party guide](https://zuplo.com/learn/mcp/compatibility/clients/codex-cli)), so a study must return its ID at once.

The latest MCP standard has an optional extension for long jobs ([July 2026 release](https://blog.modelcontextprotocol.io/posts/2026-07-28/)). Plain study IDs work in every app today and can move to that extension later.

## Suggested order

| Version | What ships | Done when |
|---|---|---|
| 0.8.8 Numbers you can trust | Time limits and a cancel that works. Real OrcaSlicer results. A motion check with no gaps. Pictures of variants. | A stuck design stops by itself and the next call works. The thin tower shows about 81 minutes. All 45 posts are caught. |
| 0.9 The lab | Background studies, experiment log, approved goal, strength check, margins and a score, short summaries, stop rules, morning report. | The weak lid above is rejected. A 24-hour run with planted hangs, crashes and a restart loses no finished result and repeats none. A new chat can carry on from the log alone. |
| 0.10 More physics | Drops and pushes in batches, with varied friction and tolerances. Several joints moving together. Hidden checks before approval. | A design tuned only to the visible loads is rejected. Repeating a batch gives the same odds. |
| 1.0 Learns from prints | Your measured sizes, weights and times correct the estimates. Generated code runs without access to your other files or the network. A scored long-run test suite joins the 7 short test cases. | Predictions match your printer within a stated error. |

I tried the riskiest pieces first, and each one worked:

- **Motion check with no gaps.** The step size follows the distance between the parts, so nothing is skipped. It caught all 45 posts, and the whole example hinge took 1.2 seconds. I tested one joint at a time, not several moving together.
- **Strength check.** Two free tools, Netgen and scikit-fem, came within 2% of the textbook beam formula. The enclosure lid took about 5 seconds. They add up to 280 MB to the install. The load area must be cut exactly into the surface: results then varied by 2% between runs with different meshes, against 9% without it.
- **Batches of physics runs.** 1,000 simulated drops took 5 seconds on 4 cores, using the MuJoCo version Benchform already ships.
- **Real slicer results.** The command below works, and Benchform can already read the `.gcode.3mf` file it asks for. Bambu's presets build on each other, so each one must first be merged with its parents. Unmerged, the slicer reported 46 minutes instead of 19.

```bash
orca-slicer --load-settings "machine.json;process.json" --load-filaments "filament.json" --curr-bed-type "Textured PEI Plate" --slice 0 --outputdir out --export-3mf plate.gcode.3mf plate.3mf
```

## What I'd leave out

- **Graphics-card simulators** such as Newton. Four processor cores were enough here.
- **Teams of agents.** One long line of work did as well or better for the same budget.
- **Starting the printer.** Heat and moving parts need a person.
- **A cloud service.** Running locally is one of Benchform's strengths.

## Decisions for you

1. **What takes the 0.9 slot?** `TODOS.md` gives it to the KiCad importer. I'd put the lab first, because the importer doesn't help with running unattended.
2. **May the agent replace your main design by itself?** I'd let it only propose, at least until the hidden checks exist.

## Limits of this research

- I tested on a 4-core Linux machine, not on Windows. Stopping stuck processes and calling OrcaSlicer may behave differently there.
- The longest unbroken run was 855 builds, not 24 hours. Memory grew from 574 to 818 MB over 32 calls on the Penguin, and I didn't follow it further.
- The strength prototype treats plastic as solid and equally strong in every direction. Printed layers are weaker, so use it to compare designs, not to certify them.
- The search comparison covers one enclosure and one run of each search. The second search used a rougher version of the strength check than the table does.
- The Codex time limit, the agentcad and vcad features and the 3D Builds stress test come from search results or third-party pages, not from my own tests.
- Until 1.0, run the lab only on projects you trust. `model.py` runs with your full permissions.

Versions used: Benchform 0.8.7, OrcaSlicer 2.4.2, MuJoCo 3.3.7, CadQuery 2.6.1, Netgen 6.2.2608, scikit-fem 12.0.2, Optuna 5.1.0.
