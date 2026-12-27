#!/usr/bin/env python3
"""Build a source-only portable bundle with strict allowlist and SHA-256 manifest."""
import tempfile, argparse, hashlib, json, re, subprocess, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
TOP = {"GOOGLE.md", "GOOGLE_INPUTS.json", "README.md", "LICENSE", "AGENTS.md", "PORTABLE_RENDER.md", "RENDER_PROMPT.md",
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
    subprocess.run(["node","scripts/google-entry.mjs"],cwd=ROOT,check=True,stdout=subprocess.DEVNULL)
    contract = json.loads(subprocess.check_output(["node","scripts/validate-production.mjs"],cwd=ROOT))
    if args.episode != str(contract["production"]["episode"]).zfill(4): parser.error("unverified episode")
    selected = list_source()
    if commit:
        selected = [rel for rel in selected if rel.as_posix() in tracked]
        omitted = tracked - {rel.as_posix() for rel in selected}
        if omitted: parser.error("tracked source is not in the portable allowlist: " + ", ".join(sorted(omitted)))
    names = {path.as_posix() for path in selected}
    missing = set(contract["required"]) - names
    if missing: parser.error("missing production files: " + ", ".join(sorted(missing)))
    manifest = {"schemaVersion":2,"episode":args.episode,"sourceCommit":commit,
                "mode":"immutable-checkout" if commit else "local-preview-unpublished",
                "production":contract["production"],"files":{}}
    output=args.output.resolve()
    if output.suffix.lower() != ".zip" or ROOT in output.parents:
        parser.error("choose a .zip output outside the checkout")
    output.parent.mkdir(parents=True,exist_ok=True)
    total=0
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp:
        archive=Path(tmp)/"source.zip"
        with zipfile.ZipFile(archive,"w") as z:
            def write(name,data):
                info=zipfile.ZipInfo(name,date_time=(1980,1,1,0,0,0))
                z.writestr(info,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=8)
            for name in sorted(names):
                data=(ROOT/name).read_bytes()
                total += len(data)
                if total>100_000_000: raise ValueError("portable source exceeds 100 MB")
                if commit and data != subprocess.check_output(["git","show",commit+":"+name],cwd=ROOT):
                    raise ValueError("file differs from commit: "+name)
                role="variable" if name.startswith("episodes/") or name=="state/world.json" else "fixed"
                manifest["files"][name]={"sha256":sha(data),"bytes":len(data),"role":role}
                write(name,data)
            write("PORTABLE_MANIFEST.json",json.dumps(manifest,indent=2,ensure_ascii=False)+"\n")
        with zipfile.ZipFile(archive) as z:
            if z.testzip() or json.loads(z.read("PORTABLE_MANIFEST.json")) != manifest:
                raise ValueError("archive integrity check failed")
            for name,val in manifest["files"].items():
                if sha(z.read(name))!=val["sha256"]: raise ValueError("digest mismatch: "+name)
        archive.replace(output)
    print(json.dumps({"archive":str(output),"files":len(manifest["files"]),
                      "bytes":output.stat().st_size,"sourceCommit":commit,"sha256":sha(output.read_bytes())}))
if __name__=="__main__": main()
