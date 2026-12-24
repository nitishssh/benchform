"""The request loop of a Benchform worker process: one JSON request per line on stdin, one JSON reply on stdout."""

from __future__ import annotations

import faulthandler
import json
import os
import queue
import sys
import threading
from collections.abc import Callable, Iterator
from contextlib import contextmanager
from typing import Any


@contextmanager
def _traced(limit: float) -> Iterator[None]:
    """End this process when a call runs out of time, and print where it was, which mcp_server.py passes on.

    The process does this itself, because a stuck one would not notice that the process that started it is gone.
    """

    def show() -> None:
        faulthandler.dump_traceback()
        os._exit(1)

    timer = threading.Timer(limit, show)  # the design stands still while a Python thread reads its stack
    timer.daemon = True
    timer.start()
    faulthandler.dump_traceback_later(limit + 0.5, exit=True)  # but a busy CAD kernel blocks every Python thread
    try:
        yield
    finally:
        timer.cancel()
        faulthandler.cancel_dump_traceback_later()


def serve(tools: dict[str, Callable[..., Any]]) -> None:
    """Answer requests in order until stdin closes, which means the process that started this one is gone."""
    out = os.fdopen(os.dup(1), "w", encoding="utf8", newline="\n")
    os.dup2(2, 1)  # a print() in model.py must not corrupt the replies
    requests: queue.Queue[str] = queue.Queue()

    def read() -> None:
        for line in sys.stdin.buffer:
            requests.put(line.decode("utf8"))
        os._exit(0)

    threading.Thread(target=read, daemon=True).start()
    faulthandler.enable()  # a crash in the CAD kernel prints the line of model.py that led to it
    out.write(json.dumps({"ready": True}) + "\n")
    out.flush()
    while True:
        request = json.loads(requests.get())
        try:
            with _traced(request["limit"]):
                reply = {"id": request["id"], "result": tools[request["tool"]](**request["args"])}
        except Exception as exc:
            reply = {"id": request["id"], "error": str(exc) or type(exc).__name__}
        out.write(json.dumps(reply) + "\n")
        out.flush()
