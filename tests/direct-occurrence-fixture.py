"""Isolated direct-path experiment. No publisher, credentials or network."""
import json
from pathlib import Path
import sqlite3
import sys
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".claims/proposals"))
from hourly_publisher_intake import submit


def synthetic_direct(root, slot, request, journal, publish):
    intents = root / ".fleet/runtime/hourly-publisher-intents"
    filename = slot.replace("-", "").replace(":00", "") + ".json"
    record = json.loads((intents / filename).read_bytes())
    if record["slot"] != slot or record["request"] != request:
        raise ValueError("Occurrence mismatch")
    if record["owner"] != "CompanySite":
        return
    with journal:
        claim = journal.execute("INSERT OR IGNORE INTO attempts VALUES (?, ?)", (slot, request))
    if claim.rowcount:
        publish(slot, request)


with TemporaryDirectory() as tmp:
    root = Path(tmp)
    intake = root / "fixture.ps1"
    intake.touch()
    attempts = root / "attempts.sqlite"
    with sqlite3.connect(attempts) as setup:
        setup.execute("CREATE TABLE attempts(slot TEXT PRIMARY KEY, request TEXT UNIQUE)")
    setup.close()
    calls = []

    def lost_ack(slot, request):
        calls.append((slot, request))
        raise TimeoutError("Synthetic acknowledgement lost after publication")

    def fake_submit(args, **kwargs):
        request = args[args.index("-RequestId") + 1]
        return SimpleNamespace(stdout=json.dumps({"request": request}))

    with patch("hourly_publisher_intake.subprocess.run", side_effect=fake_submit):
        slots = ["2030-01-01T00:00Z", "2030-01-01T01:00Z"]
        ids = [submit(slot, root, intake, "fixture", owner, "fixture")["request"]
               for slot, owner in zip(slots, ["LaunchPad", "CompanySite"])]
    for index, expected in [(0, 0), (0, 0), (1, 1), (0, 1), (1, 1)]:
        journal = sqlite3.connect(attempts)
        try:
            synthetic_direct(root, slots[index], ids[index], journal, lost_ack)
        except TimeoutError:
            assert index == 1
        finally:
            journal.close()
        assert len(calls) == expected
    assert calls == [(slots[1], ids[1])]
    print("Zero excluded dispatches; one direct dispatch across lost acknowledgement and restart.")
