#!/usr/bin/env python3
"""Build a source-only portable bundle with strict allowlist and SHA-256 manifest."""
import argparse, hashlib, json, re, subprocess, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
TOP = {"README.md", "LICENSE", "AGENTS.md", "PORTABLE_RENDER.md", "RENDER_PROMPT.md",
       "UPDATE_PROMPT_TEMPLATE.md", "package.json", "package-lock.json", "requirements-reference.txt", ".gitignore"}
DIRS = {"brand", "docs", "episodes", "skills", "src", "state", "tests", "scripts", "web"}
EXT = {".md", ".txt", ".json", ".mjs", ".js", ".py", ".png", ".jpg", ".jpeg", ".ttf", ".woff2", ".svg", ".html", ".css", ".glsl", ".woff"}
DENIED = {"__pycache__", "node_modules", "private", "private-data", "raw-comments", "credentials",
          "tokens", "insights-exports", "out", "renders", "previews", ".git"}
def list_source():
    result = []
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or path.is_symlink(): continue
        rel = path.relative_to(ROOT)
        if any(part in DENIED or part.startswith(".env") for part in rel.parts): continue
        if rel.as_posix() == ".github/workflows/ci.yml" or (rel.parts[:2]==("web","vendor") and rel.name in {"LICENSE","LICENSE.txt","LICENSE.md"}):
            result.append(rel); continue
        if rel.as_posix() in TOP or (rel.parts[0] in DIRS and path.suffix.lower() in EXT):
            result.append(rel)
    return result
def sha(data): return hashlib.sha256(data).hexdigest()
def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--episode", default="0001")
    parser.add_argument("--output", type=Path, default=ROOT.parent / "nafar-sefr-portable.zip")
    parser.add_argument("--source-commit", help="Exact Git commit from verified checkout")
    parser.add_argument("--local-preview", action="store_true", help="Explicitly uncommitted local preview")
    args = parser.parse_args()
    if not re.fullmatch(r"[0-9]{4,8}", args.episode): parser.error("invalid episode number")
    expected = ROOT / "episodes" / args.episode / "input.json"
    if not expected.is_file(): parser.error("episode input missing")
    if args.source_commit and not re.fullmatch(r"[a-f0-9]{40,64}", args.source_commit): parser.error("invalid commit")
    commit = None
    if not args.local_preview:
        if not (ROOT / ".git").exists(): parser.error("a verified checkout is required; use GitHub's immutable source archive or --local-preview")
        commit = subprocess.check_output(["git","rev-parse","HEAD"], cwd=ROOT, text=True).strip()
        if args.source_commit and commit != args.source_commit: parser.error("checkout SHA mismatch")
        if subprocess.check_output(["git","status","--porcelain"],cwd=ROOT,text=True).strip(): parser.error("checkout must be clean")
        tracked = set(subprocess.check_output(["git","ls-files","-z"],cwd=ROOT).decode().split("\0")) - {""}
    selected = list_source()
    if commit:
        selected = [rel for rel in selected if rel.as_posix() in tracked]
        omitted = tracked - {rel.as_posix() for rel in selected}
        if omitted: parser.error("tracked source is not in the portable allowlist: " + ", ".join(sorted(omitted)))
    manifest = {"schemaVersion":1,"episode":args.episode,"sourceCommit":commit,
                "mode":"immutable-checkout" if commit else "local-preview-unpublished","files":{}}
    output=args.output.resolve()
    output.parent.mkdir(parents=True,exist_ok=True)
    total=0
    with zipfile.ZipFile(output,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=8) as z:
        for rel in selected:
            name=rel.as_posix()
            if commit and name not in tracked: continue
            data=(ROOT/rel).read_bytes()
            total += len(data)
            if total>100_000_000: raise ValueError("portable source exceeds 100 MB")
            manifest["files"][name]={"sha256":sha(data),"bytes":len(data)}
            info=zipfile.ZipInfo(name,date_time=(1980,1,1,0,0,0))
            info.compress_type=zipfile.ZIP_DEFLATED
            z.writestr(info,data)
        z.writestr("PORTABLE_MANIFEST.json",json.dumps(manifest,indent=2,ensure_ascii=False)+"\n")
    with zipfile.ZipFile(output) as z:
        assert z.testzip() is None
        for name,val in manifest["files"].items(): assert sha(z.read(name))==val["sha256"]
    print(json.dumps({"archive":str(output),"files":len(manifest["files"]),
                      "bytes":output.stat().st_size,"sourceCommit":commit,"sha256":sha(output.read_bytes())}))
if __name__=="__main__": main()
