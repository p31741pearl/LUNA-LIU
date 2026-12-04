#!/usr/bin/env python3
"""初篩腳本：只讀 ~/.claude/projects/*/*.jsonl（不含 subagent），2026 年的 user 訊息。
輸出 wrapped_stats.json（只含統計 + 候選句，不含對話 ID / 路徑）。本機執行，不上傳。"""
import json, glob, os, re, collections, datetime
KW = ["？？？","???","為什麼又","到底","幹嘛","認真","亂","不是說了","白痴","靠北","氣死","你有沒有在聽","蛤","又來","搞什麼","怎麼又","說過","跟你說"]
files = [f for f in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")) if "subagent" not in f]
seen, rows, sessions, total = set(), [], set(), 0
for f in files:
    for line in open(f, encoding="utf-8", errors="ignore"):
        try: d = json.loads(line)
        except: continue
        if d.get("type") != "user" or d.get("isSidechain") or d.get("isMeta"): continue
        ts = (d.get("timestamp") or "")[:10]
        if not ts.startswith("2026"): continue
        c = d.get("message", {}).get("content")
        if isinstance(c, list):
            if any(isinstance(x, dict) and x.get("type") == "tool_result" for x in c): continue
            c = "".join(x.get("text", "") for x in c if isinstance(x, dict))
        if not isinstance(c, str): continue
        c = c.strip()
        if not c or c.startswith(("<", "[Request interrupted", "Caveat")) or "<system-reminder" in c: continue
        total += 1; sessions.add(os.path.basename(f))
        if c in seen: continue
        seen.add(c); rows.append((ts, c[:200]))
hot = [(t, c) for t, c in rows if any(k in c for k in KW) or re.search(r"[?？]{2,}", c)]
months = collections.Counter(t[:7] for t, _ in hot)
days = collections.Counter(t for t, _ in hot)
kwc = collections.Counter({k: sum(c.count(k) for _, c in hot) for k in KW})
out = dict(
  range=[min(t for t,_ in rows), max(t for t,_ in rows)] if rows else None,
  total_messages=total, unique_messages=len(rows), sessions=len(sessions),
  hot_messages=len(hot), multi_question=sum(1 for _, c in hot if re.search(r"[?？]{2,}", c)),
  only_question=[t for t, c in rows if re.fullmatch(r"[?？\s]+", c)].__len__(),
  by_month=sorted(months.items()), top_day=days.most_common(1), top5_phrases=kwc.most_common(5),
  candidates=[{"date": t, "text": c} for t, c in hot][:400])
json.dump(out, open("wrapped_stats.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("OK -> wrapped_stats.json  訊息", total, "場數", len(sessions), "火氣", len(hot))
