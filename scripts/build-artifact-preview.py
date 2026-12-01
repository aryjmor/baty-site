"""Turn ./out (built with BATY_EXPORT=1 NEXT_PUBLIC_FLAT_PREVIEW=1) into a flat, relative-path
preview in ./preview-flat — usable as a claude.ai artifact or any sub-folder static host."""
import os, re, glob, shutil
src, dst = "out", "preview-flat"
shutil.rmtree(dst, ignore_errors=True); os.makedirs(dst)
shutil.copytree(f"{src}/_next", f"{dst}/assets"); shutil.copytree(f"{src}/images", f"{dst}/images"); shutil.copy(f"{src}/favicon.svg", dst); shutil.copytree(f"{src}/video", f"{dst}/video")
for f in glob.glob(f"{dst}/assets/static/*/_*.js"): os.remove(f)
flat = lambda r: "index.html" if r == "" else r.replace("/", "--") + ".html"
pat = re.compile(r'(\\?")/fr(?:/([a-z0-9\-/]*?))?/?(\?[^"\\]*)?(#[^"\\]*)?(\\?")')
def fix(t):
    t = t.replace("/_next/", "assets/").replace('"/images/', '"images/').replace('\\"/images/', '\\"images/').replace(" /images/", " images/").replace('"/favicon.svg', '"favicon.svg')
    return pat.sub(lambda m: m.group(1) + flat((m.group(2) or "").strip("/")) + (m.group(3) or "") + (m.group(4) or "") + m.group(5), t)
for p in glob.glob(f"{src}/fr/**/index.html", recursive=True):
    r = os.path.relpath(os.path.dirname(p), f"{src}/fr"); r = "" if r == "." else r
    open(f"{dst}/{flat(r)}", "w", encoding="utf-8").write(fix(open(p, encoding="utf-8").read()))
for f in glob.glob(f"{dst}/assets/static/chunks/*"):
    t = open(f, encoding="utf-8").read()
    t = t.replace("/_next/static/media/", "../media/") if f.endswith(".css") else t.replace("/_next/", "assets/")
    open(f, "w", encoding="utf-8").write(t)
print(sorted(os.listdir(dst)))
