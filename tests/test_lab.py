# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2","python-fcl==0.7.0.11"]
# ///
"""Tests for the lab: the goal and its approval, the log, the search, and the real background process with planted faults."""

from __future__ import annotations

import json
import os
import signal
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "outputs/Benchform/plugins/benchform/skills/benchform/scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

HOME = tempfile.TemporaryDirectory(prefix="benchform-home-")
os.environ["BENCHFORM_HOME"] = HOME.name  # never touch the approvals of the person who runs the tests
os.environ["BENCHFORM_ORCASLICER"] = "off"
os.environ["BENCHFORM_LAB_WORKERS"] = "2"

import experiments as ex
import goal as goals
import lab
import mcp_server
import search
import studies
import studio

GOAL = {
    "title": "Bigger box",
    "improve": {"measure": "volumeCm3", "want": "higher"},
    "limits": {"volumeCm3": {"max": 9.0}},
    "change": {"a": [10, 40], "b": [10, 40]},
    "newShapes": True,
    "budget": {"designs": 100, "hours": 1},
}
# Some sizes hang, some crash, some fail, and all others work
MODEL = '''
import faulthandler, time
import cadquery as cq
title = "Box"
steps = ["Print it"]
params = {"a": ("Length", 20.0, 10.0, 40.0, 0.5), "b": ("Width", 20.0, 10.0, 40.0, 0.5), "c": ("Height", 5.0, 2.0, 12.0, 0.5)}
def build(p):
    if p["a"] == 13.0:
        while True: pass
    if p["a"] == 14.0: faulthandler._sigsegv()
    if p["a"] == 15.0: raise ValueError("no such box")
    if p["b"] == 11.0: time.sleep(0.4)
    return [("box", "Box", cq.Workplane("XY").box(p["a"], p["b"], p["c"]).val(), "#aabbcc", "print")]
'''


class Project(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory(prefix="benchform lab é ")
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name).resolve()
        (self.root / "model.py").write_text(MODEL, encoding="utf8")
        self.write_goal()

    def write_goal(self, **changes: object) -> None:
        (self.root / "goal.json").write_text(json.dumps({**GOAL, **changes}), encoding="utf8")

    def status(self) -> ex.Status:
        return ex.Status(self.root, ex.Log(self.root).refresh())

    def approve(self) -> None:
        """What the user's click in the studio does."""
        ex.set_approval(self.root, self.status().approval)


class Goal(Project):
    def test_messages_say_what_to_fix(self) -> None:
        params = {"a": ("Length", 20.0, 10.0, 40.0, 0.5)}
        cases = [
            ({"improve": {"measure": "filamentG"}}, "improve must look like"),
            ({"improve": {"measure": "weight", "want": "lower"}}, "'weight' is not something Benchform measures.*lid.bendMm"),
            ({"improve": {"measure": "volumeCm3", "want": "lower", "target": "low"}}, "improve.target must be a number"),
            ({"limits": {"heightMm": {"most": 3}}}, "limit heightMm must look like"),
            ({"change": {"z": [1, 2]}}, "change.z is not a dimension of this model"),
            ({"change": {"a": [5, 20]}}, "must lie within the model's own range, 10.0 to 40.0"),
            ({"change": {"a": [20, 12]}}, "must lie within"),
            ({"change": {}, "newShapes": False}, "must list the dimensions that may change"),
            ({"budget": {"designs": 0}}, "budget.designs must be a number above 0"),
            ({"weights": 1}, "Unknown: \\['weights'\\]"),
        ]
        for change, message in cases:
            self.write_goal(**{"change": {"a": [10, 40]}, **change})
            with self.subTest(message=message), self.assertRaisesRegex(goals.GoalError, message):
                goals.read_goal(self.root, params, ["lid"])
        (self.root / "goal.json").unlink()
        self.assertIn("no goal.json", self.status().goal_error)

    def test_a_change_needs_a_new_approval(self) -> None:
        self.assertFalse(self.status().approved)
        self.approve()
        self.assertTrue(self.status().approved)
        rules = self.status().rules
        self.write_goal(budget={"designs": 500})
        self.assertFalse(self.status().approved, "a larger budget has to be approved")
        self.assertEqual(self.status().rules, rules, "but results still count")
        self.write_goal()
        self.assertTrue(self.status().approved)
        for name, text in (("rig.json", '{"geospec": {"minWallMm": 0.1}}'), ("model.py", MODEL + "\n# lighter")):
            before = (self.root / name).read_text(encoding="utf8") if (self.root / name).exists() else None
            (self.root / name).write_text(text, encoding="utf8")
            self.assertFalse(self.status().approved, name)
            self.assertNotEqual(self.status().rules, rules, name)
            if before is None:
                (self.root / name).unlink()
            else:
                (self.root / name).write_text(before, encoding="utf8")
        self.assertTrue(self.status().approved)
        ex.set_approval(self.root, None)
        self.assertFalse(self.status().approved)


class TheLog(Project):
    def test_a_line_that_was_cut_off_loses_nothing_else(self) -> None:
        log = ex.Log(self.root)
        log.add({"type": "study", "reason": "one"})
        with open(log.path, "ab") as file:
            file.write(b'{"type": "study", "id": "S2", "rea')
        self.assertEqual(ex.Log(self.root).refresh()[0]["reason"], "one")
        self.assertEqual(log.add({"type": "study", "reason": "zwei ü"})["id"], "S2")
        self.assertEqual([r["reason"] for r in ex.Log(self.root).refresh()], ["one", "zwei ü"])
        self.assertEqual([r["reason"] for r in log.refresh()], ["one", "zwei ü"])

    def test_writers_at_the_same_time_get_their_own_numbers(self) -> None:
        def write() -> None:
            log = ex.Log(self.root)
            for _ in range(15):
                log.add({"type": "study", "reason": "x"})

        threads = [threading.Thread(target=write) for _ in range(4)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join()
        ids = [r["id"] for r in ex.Log(self.root).refresh()]
        self.assertEqual(ids, [f"S{n}" for n in range(1, 61)])

    def test_differences_within_the_noise_are_a_tie(self) -> None:
        self.write_goal(improve={"measure": "filamentG", "want": "lower", "target": 14.0}, limits={})
        status = self.status()
        start = {"values": {"filamentG": 16.0}, "problems": [], "params": {}, "labels": {}, "labHours": 0}
        status._add({"type": "start", "id": "D1", "rules": status.rules, **start})
        design = {"values": {"filamentG": 15.95}, "problems": []}
        self.assertEqual(status.judge(design)[0], "rejected")
        self.assertIn("no real gain", status.judge(design)[1])
        self.assertEqual(status.judge({**design, "values": {"filamentG": 15.8}})[0], "kept")
        self.assertEqual(status.judge({"values": {"filamentG": 9.0}, "problems": ["the lid bends"]}), ("rejected", "the lid bends"))
        self.assertIsNone(status.finished())
        status._add({"type": "study", "id": "S1"})
        kept = {"id": "D2", "study": "S1", "result": "kept", "reason": "", "rules": status.rules, "params": {}, "labHours": 0}
        status._add({"type": "design", **kept, "values": {"filamentG": 13.9}, "problems": []})
        self.assertIn("the goal is met", status.finished())
        status._add({"type": "recheck", "design": "D2", "rules": status.rules, "passed": False})
        self.assertEqual(status.best["id"], "D1", "a winner that does not come out the same again is dropped")


class Search(unittest.TestCase):
    def test_finds_the_best_design_and_never_repeats(self) -> None:
        """A shelf: as little plastic as possible, stiff enough, and one corner of the sizes collides."""
        sizes = {"depth": search.grid(2, 12, 0.5, 2), "ribs": search.grid(1, 8, 1, 1), "wall": search.grid(1, 4, 0.2, 1)}

        def look(p: dict[str, float]) -> dict:
            stiff = p["depth"] ** 2 * p["wall"] * 0.2 + p["ribs"] * 1.5
            problems = ["it bends"] if stiff < 20 else ["it collides"] if p["depth"] > 9 and p["ribs"] > 3 else []
            amount = p["depth"] * p["wall"] + p["ribs"] * 1.2
            return {"params": p, "values": {"g": amount}, "margins": {"bend": 5 * (stiff - 20)}, "problems": problems}

        everything = [look({"depth": d, "ribs": r, "wall": w}) for d in sizes["depth"] for r in sizes["ribs"] for w in sizes["wall"]]
        true_best = min(d["values"]["g"] for d in everything if not d["problems"])
        best = look({"depth": 8.0, "ribs": 3.0, "wall": 3.0})
        tried, taken = [best], {ex.design_key(best["params"])}
        for _ in range(70):
            params = search.propose(sizes, best["params"], tried, lambda p: ex.design_key(p) in taken, "g", True)
            self.assertNotIn(ex.design_key(params), taken)
            self.assertTrue(all(value in sizes[key] for key, value in params.items()), params)
            taken.add(ex.design_key(params))
            tried.append(look(params))
            if not tried[-1]["problems"] and tried[-1]["values"]["g"] < best["values"]["g"]:
                best = tried[-1]
        self.assertLess(best["values"]["g"], 1.03 * true_best)

    def test_ends_when_every_design_is_taken(self) -> None:
        sizes, taken = {"a": [1.0, 2.0, 3.0], "b": [1.0, 2.0]}, set()
        while params := search.propose(sizes, {"a": 1.0, "b": 1.0}, [], lambda p: ex.design_key(p) in taken, "g", True):
            taken.add(ex.design_key(params))
        self.assertEqual(len(taken), 6)


class Background(Project):
    """The real process with real CAD workers."""

    worker = None

    @classmethod
    def setUpClass(cls) -> None:
        cls.worker = mcp_server.Worker(mcp_server.script_command(mcp_server.WORKER))

    @classmethod
    def tearDownClass(cls) -> None:
        cls.worker.close(idle=True)

    def tearDown(self) -> None:
        ex.set_approval(self.root, None)
        self.wait(lambda: not lab.is_running(self.root), "the lab ends without an approval")

    def tool(self, name: str, **args: object) -> str:
        return studies.TOOLS[name](self.worker, threading.Event(), str(self.root), **args)

    def study(self, **plan: object) -> dict:
        return json.loads(self.tool("start_study", reason="To see.", prediction="It works.", **plan))

    def wait(self, ready: object, what: str, seconds: float = 60) -> None:
        until = time.monotonic() + seconds
        while not ready():
            self.assertLess(time.monotonic(), until, what)
            time.sleep(0.1)

    def begin(self) -> None:
        self.wait(lambda: self.status().start, "the starting design is measured without an approval")
        self.approve()
        lab.launch(self.root)

    def test_faults_and_a_restart_lose_and_repeat_nothing(self) -> None:
        reply = self.study(sweep={"b": [11, 12, 13], "a": [10, 11, 12, 13, 14, 15, 16, 17, 18]}, timeout_sec=2)
        self.assertEqual((reply["study"], reply["designs"], reply["approved"]), ("S1", 27, False))
        self.wait(lambda: self.status().start and not lab.is_running(self.root), "the lab waits for the approval")
        self.assertEqual(self.status().designs, [])
        self.begin()
        self.wait(lambda: len(self.status().designs) >= 4, "designs come in")
        for process in self.lab_processes():
            os.kill(process, signal.SIGKILL)  # as if the computer went down
        self.wait(lambda: not lab.is_running(self.root), "it is down")
        before = (self.root / ex.LOG).read_bytes()
        self.assertTrue(self.status().open_studies())
        summary = self.tool("get_study", wait_sec=60)  # which also starts the lab again
        self.assertIn("Ended: all its designs were measured", summary)
        self.assertTrue((self.root / ex.LOG).read_bytes().startswith(before), "nothing in the log changed")
        designs = self.status().designs
        self.assertEqual(len({ex.design_key(d["params"]) for d in designs}), 27)
        self.assertEqual(len(designs), 27)
        for design in designs:
            a, b = design["params"]["a"], design["params"]["b"]
            with self.subTest(a=a, b=b):
                if a in (13, 14):
                    self.assertEqual(design["result"], {13: "timed out", 14: "crashed"}[a])
                    self.assertIn("model.py line", design["reason"])
                elif a == 15:
                    self.assertEqual((design["result"], design["reason"]), ("rejected", "the model gives no design: no such box"))
                else:
                    self.assertAlmostEqual(design["values"]["volumeCm3"], a * b * 5 / 1000, places=3)

    def lab_processes(self) -> list[int]:
        rows = subprocess.run(["ps", "-A", "-o", "pid=,args="], capture_output=True, text=True).stdout.splitlines()
        return [int(row.split()[0]) for row in rows if row.endswith(f"lab.py {self.root}")]

    def test_search(self) -> None:
        self.study(search=30)
        self.begin()
        self.assertIn("Ended:", self.tool("get_study", wait_sec=60))
        status = self.status()
        self.assertGreater(status.value(status.best), 7.5)
        self.assertLessEqual(status.value(status.best), 9.0)
        self.assertTrue(status.rechecked[status.best["id"]]["passed"])
        self.assertIn("The studio shows it under Lab", status.needs_user())

    def test_a_new_shape_leaves_the_model_alone_until_it_is_used(self) -> None:
        (self.root / "ideas").mkdir()
        idea = MODEL.replace('0.5)}', '0.5), "rib": ("Rib", 1.0, 0.0, 5.0, 0.5)}')
        self.assertNotEqual(idea, MODEL)
        (self.root / "ideas" / "ribbed.py").write_text(idea, encoding="utf8")
        for model in ("../model.py", "ideas/none.py"):
            with self.assertRaisesRegex(ValueError, "not a Python file in the project"):
                self.study(variants=[{"a": 30}], model=model)
        self.study(variants=[{"a": 30, "rib": 2}], model="ideas/ribbed.py")
        self.begin()
        self.assertIn("new shape from ideas/ribbed.py, Length 20 → 30, Rib 2", self.tool("get_study", wait_sec=60))
        self.assertEqual((self.root / "model.py").read_text(encoding="utf8"), MODEL)
        kept = self.status().kept[-1]
        session = studio.ModelSession(self.root)
        session.lab_action({"action": "use", "design": kept["id"], "revision": 1})
        self.assertEqual((session.versions[-1]["a"], session.versions[-1]["rib"]), (30, 2))
        self.assertEqual((self.root / "model.py").read_text(encoding="utf8"), idea)
        self.assertEqual((self.root / f"model-before-{kept['id']}.py").read_text(encoding="utf8"), MODEL)

    def test_studio_approves_stops_and_uses(self) -> None:
        self.study(sweep={"a": [13, 21, 22, 23]}, timeout_sec=600)
        self.wait(lambda: self.status().start, "the starting design is measured")
        session = studio.ModelSession(self.root)
        self.assertTrue(session.status_payload()["lab"]["needsUser"])
        shown = session.lab_payload()
        self.assertIn(("Improve", "Higher plastic volume (now 2 cm³)"), shown["goal"])
        self.assertIn(("May change", "Length: 10 to 40 (now 20)"), shown["goal"])
        with self.assertRaisesRegex(ValueError, "changed while you looked"):
            session.lab_action({"action": "approve", "approval": "old"})
        self.assertTrue(session.lab_action({"action": "approve", "approval": shown["approval"]})["approved"])
        self.wait(lambda: len(self.status().designs) == 3, "the hanging design does not hold up the others")
        self.assertTrue(lab.is_running(self.root))
        self.assertEqual(json.loads(self.tool("stop_study"))["stopped"], ["S1"])
        self.wait(lambda: not lab.is_running(self.root), "a stuck design can be stopped", 20)
        best = self.status().kept[-1]
        self.assertEqual(best["params"]["a"], 23)
        payload = session.lab_action({"action": "use", "design": best["id"], "revision": 1})
        self.assertEqual((len(payload["versions"]), payload["p"]["a"]), (2, 23))
        self.assertTrue(self.status().approved, "using a design does not end the approval")
        self.assertIsNone(self.status().needs_user())
        self.assertFalse(session.lab_action({"action": "stop"})["approved"])

    def test_wrong_studies_are_refused_with_a_reason(self) -> None:
        cases = [
            ({"variants": [{"a": 50}]}, "a 50 is outside what the goal allows, 10 to 40"),
            ({"variants": [{"c": 6}]}, "does not allow changing c. It allows: a, b"),
            ({"variants": [{"x": 6}]}, "x is not a dimension of this model"),
            ({"variants": [{"a": "big"}]}, "a must be a number"),
            ({"variants": []}, "variants must be a list"),
            ({"sweep": {"a": 3}}, "sweep must give each dimension a list"),
            ({"sweep": {"a": list(range(10, 40)), "b": list(range(10, 40))}}, "900 designs, but only 100 are left"),
            ({"search": 0}, "search must be the largest number"),
            ({"search": 5, "variants": [{"a": 12}]}, "exactly one of variants"),
            ({}, "exactly one of variants"),
        ]
        for plan, message in cases:
            with self.subTest(message=message), self.assertRaisesRegex(ValueError, message):
                self.study(**plan)
        with self.assertRaisesRegex(ValueError, "Give a reason"):
            self.tool("start_study", reason=" ", prediction="x", search=3)
        self.assertEqual(self.status().studies, {})
        self.assertIn("Needs the user", self.tool("get_study"))
        (self.root / "goal.json").unlink()
        self.assertIn('"improve"', self.tool("get_study"), "an example helps the agent to draft one")


if __name__ == "__main__":
    unittest.main(verbosity=2)
