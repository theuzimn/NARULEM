"""Build an offline viewer of private video-study samples, never runtime assets.

Run from any directory. Optional --study-dir points at a copied study folder.
The generated page embeds its metadata and reads local relative image files;
it needs neither a web server nor the original video to review existing samples.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path


LABELS = {
    "early-intro-scan": "Início · presença corporal e NPC",
    "early-prison-scan": "Prisão · deslocamento e combate",
    "early-npc-scan": "Área segura · NPCs e interação",
    "middle-boss-intro": "Arena · entrada e postura do chefe",
    "middle-interaction": "Interação · máquina e protagonista",
    "middle-traversal": "Travessia · corrida e salto",
    "middle-monster-platforms": "Plataformas · combate com criaturas",
    "middle-tentacle": "Arena · tentáculo e evasão",
    "late-scout-combat": "Trecho final · combate humanoide",
    "late-scout-boss": "Trecho final · chefe e arma grande",
    "late-scout-npc": "Trecho final · inspeção de interação",
    "late-scout-eye": "Trecho final · criatura suspensa",
    "late-scout-lateboss": "Trecho final · chefe e efeitos",
    "overview": "Panorama · amostras a cada 20 segundos",
}


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def sha256(path: Path) -> str:
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def local_file(root: Path, folder: Path, name: str) -> tuple[str, Path]:
    path = (folder / name).resolve()
    if not path.is_relative_to(root):
        raise ValueError(f"Image path outside study directory: {name}")
    return path.relative_to(root).as_posix(), path


def observation_entries(path: Path) -> list:
    data = read_json(path)
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        for key in ("episodes", "segments", "observations"):
            if isinstance(data.get(key), list):
                return data[key]
        return [data]
    return []


def build(study: Path) -> dict:
    records, files, missing, note_sources = [], [], [], []
    notes = []
    for path in sorted(study.glob("episodes-*.json")):
        notes.extend(observation_entries(path))
        note_sources.append({"file": path.name, "sha256": sha256(path)})
    for index in sorted(study.glob("*/index.json")):
        source = read_json(index)
        if not isinstance(source, dict) or not {"start", "end", "samplingStepSec", "frames"} <= source.keys():
            continue
        folder = index.parent
        key = folder.name
        record = {
            "id": key, "label": LABELS.get(key, key.replace("-", " ")),
            "start": source["start"], "end": source["end"],
            "step": source["samplingStepSec"], "frames": [], "sheets": [], "notes": [],
        }
        for frame in source["frames"]:
            relative, path = local_file(study, folder, frame["file"])
            exists = path.is_file()
            if not exists:
                missing.append(relative)
            record["frames"].append({**frame, "file": relative, "exists": exists})
            files.append({"file": relative, "kind": "frame", "exists": exists,
                          "bytes": path.stat().st_size if exists else None,
                          "sha256": sha256(path) if exists else None})
        for name in source.get("sheets", []):
            relative, path = local_file(study, folder, name)
            exists = path.is_file()
            record["sheets"].append(relative)
            if not exists:
                missing.append(relative)
            files.append({"file": relative, "kind": "sheet", "exists": exists,
                          "bytes": path.stat().st_size if exists else None,
                          "sha256": sha256(path) if exists else None})
        for note in notes:
            if not isinstance(note, dict):
                continue
            explicit = next((note.get(k) for k in ("folder", "id", "episode", "directory") if note.get(k)), None)
            start = note.get("timeStart", note.get("start"))
            end = note.get("timeEnd", note.get("end"))
            overlap = (isinstance(start, (float, int)) and isinstance(end, (float, int))
                       and start <= record["end"] and end >= record["start"])
            if explicit == key or (not explicit and overlap and key != "overview"):
                record["notes"].append(note)
        if record["notes"] and record["notes"][0].get("label"):
            record["label"] = record["notes"][0]["label"]
        records.append(record)
    records.sort(key=lambda r: (r["id"] == "overview", r["start"]))
    overview = read_json(study / "overview" / "index.json")
    original = Path(overview["source"])
    episodes = [r for r in records if r["id"] != "overview"]
    report = Path(__file__).resolve().parents[2] / "docs" / "REFERENCE_VIDEO_STUDY.md"
    generated = datetime.now(timezone.utc).isoformat()
    manifest = {
        "generatedAtUtc": generated,
        "scope": "Estudo visual privado de amostras; nenhum sprite ou movimento importado no jogo.",
        "source": {"pathRecordedAtExtraction": overview["source"],
                   "availableAtRecordedPath": original.is_file(),
                   "sha256RecordedAtExtraction": overview.get("sourceSha256"),
                   "bytesRecordedAtExtraction": overview["bytes"],
                   "durationSec": overview["duration"],
                   "captureFps": overview["captureFps"],
                   "width": overview["width"], "height": overview["height"],
                   "captureFrames": overview["totalVideoFrames"]},
        "coverage": {"episodeCount": len(episodes),
                     "episodeSampleCount": sum(len(r["frames"]) for r in episodes),
                     "episodeSpanSec": round(sum(r["end"]-r["start"] for r in episodes), 3),
                     "overviewSampleCount": len(overview["frames"]),
                     "totalSampleCount": sum(len(r["frames"]) for r in records),
                     "distinctCaptureFrames": len({f["captureFrame"] for r in records for f in r["frames"]}),
                     "sheetCount": sum(len(r["sheets"]) for r in records),
                     "missingFileCount": len(missing)},
        "limits": [
            "Amostragem não equivale a assistir integralmente aos 65 minutos de vídeo.",
            "Intervalos de 0,1 / 0,5 / 1 segundo podem omitir contatos, antecipações e poses rápidas.",
            "O panorama usa intervalo de 20 segundos; serve para localizar cenas, não para medir animações.",
            "30 fps é a taxa de captura do vídeo, não a taxa de autoria das animações.",
            "A reprodução mantém os tempos entre amostras e segura cada imagem; não interpola nem inventa quadros.",
            "Edição, efeitos, interface e oclusão limitam a leitura corporal. A fonte original pode ter sido movida.",
        ],
        "observationsSources": note_sources,
        "studyReport": {"file": Path(os.path.relpath(report, study)).as_posix(),
                        "available": report.is_file()},
        "episodes": [{k: v for k, v in r.items() if k not in ("frames", "sheets")} |
                     {"sampleCount": len(r["frames"]), "sheetCount": len(r["sheets"])} for r in records],
        "missingFiles": missing, "files": files,
    }
    payload = json.dumps({"manifest": manifest, "records": records}, ensure_ascii=False).replace("<", "\\u003c")
    page = HTML.replace("__DATA__", payload)
    (study / "index.html").write_text(page, encoding="utf-8")
    (study / "evidence-manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
    return manifest


HTML = r'''<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NARULEM · Caderno de movimento</title>
<style>
:root{color-scheme:dark;--bg:#11151a;--panel:#1b222b;--line:#354150;--text:#e8edf3;--muted:#b7c3d0;--accent:#8ad6c3}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.5 system-ui,sans-serif}main{max-width:1180px;margin:auto;padding:24px}h1{font-size:clamp(1.5rem,4vw,2rem);line-height:1.2;margin:.3em 0}h2{font-size:1.2rem}p{margin:.55em 0}small,.muted{color:var(--muted)}.eyebrow{font-size:.75rem;letter-spacing:.14em;color:var(--accent)}.intro{max-width:930px}.status{padding:12px 16px;border-left:3px solid var(--accent);background:var(--panel);margin:20px 0}.panel{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:18px;margin-top:18px}.toolbar{display:flex;gap:12px;align-items:end;flex-wrap:wrap}.field{display:flex;flex-direction:column;gap:5px}.grow{flex:1;min-width:min(100%,310px)}label{font-size:.9rem;color:var(--muted)}button,select{font:inherit;min-height:44px;color:var(--text);background:#26313d;border:1px solid #526173;border-radius:6px;padding:8px 12px}button{cursor:pointer}button:hover{background:#364455}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--accent);outline-offset:3px}button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}#episode{width:100%}.stage{margin:18px 0 12px;background:#080b0f;overflow:auto;max-height:78vh;border:1px solid var(--line);padding:8px;min-height:180px}.image-wrap{min-width:100%;width:max-content;text-align:center}#frame{display:block;margin:0 auto;image-rendering:pixelated;height:auto;max-width:none}.stage.fit .image-wrap{width:100%}.stage.fit #frame{width:640px;max-width:100%}.readout{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-variant-numeric:tabular-nums}#timeline{width:100%;min-height:40px;accent-color:var(--accent)}.controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.controls button{min-width:46px}.play{min-width:135px!important}#error{color:#ffb9a8;font-weight:600}.notes{border-top:1px solid var(--line);margin-top:20px;padding-top:10px}.notes ul{padding-left:22px}.notes li{margin:5px 0}.notes strong{color:var(--accent)}details{border-top:1px solid var(--line);margin-top:20px;padding-top:12px}summary{cursor:pointer;padding:8px 0}.sheets{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,350px),1fr));gap:14px;margin-top:14px}.sheets img{display:block;width:100%;height:auto}.sheets a{display:block;color:var(--accent);text-decoration:none;border:1px solid var(--line);padding:6px}.sheets span{display:block;padding:6px}a{color:var(--accent)}footer{margin:25px 0;color:var(--muted);font-size:.88rem}#coverage-list{padding-left:22px}@media(max-width:600px){main{padding:14px}.panel{padding:12px}.toolbar>.field{width:100%}.controls .field{flex:1}.readout{font-size:.9rem}.stage{max-height:60vh}}
</style></head><body><main>
<header class="intro"><div class="eyebrow">NARULEM / ESTUDO DE REFERÊNCIA</div><h1>Caderno de movimento</h1>
<p>Dead Cells · capturas do vídeo enviado pelo usuário. Uma base de observação para criar movimentos próprios de Narulem.</p>
<p class="muted" id="coverage"></p></header>
<div class="status"><p id="source-status"></p><p><strong>Reprodução de amostras.</strong> Cada imagem permanece até a próxima captura disponível. Os intervalos podem esconder poses rápidas; 30 fps de captura não informa o FPS de autoria da animação.</p></div>
<section class="panel" aria-label="Revisão de um trecho">
<div class="toolbar"><div class="field grow"><label for="episode">Trecho observado</label><select id="episode"></select></div><div class="field"><label for="zoom">Ampliação sem recorte</label><select id="zoom"><option value="fit">Ajustar à tela</option><option value="1">1× · 640 px</option><option value="2">2× · 1280 px</option><option value="3">3× · 1920 px</option></select></div></div>
<p class="muted" id="sampling"></p>
<div class="stage fit" id="stage"><div class="image-wrap"><img id="frame" alt="" width="640" height="360"></div></div>
<p id="error" role="alert" hidden></p>
<div class="readout"><output id="time" for="timeline"></output><output id="frame-number" for="timeline"></output></div>
<label for="timeline">Posição entre as capturas do trecho</label><input id="timeline" type="range" min="0" max="0" value="0" step="1">
<div class="controls"><button id="previous" type="button" aria-label="Captura anterior">←</button><button id="play" class="play" type="button" aria-pressed="false">Reproduzir</button><button id="next" type="button" aria-label="Próxima captura">→</button><div class="field"><label for="speed">Velocidade da amostragem</label><select id="speed"><option value="1">1×</option><option value="0.5">0,5×</option></select></div><small>Use as setas no controle deslizante para avançar.</small></div>
<section class="notes" aria-labelledby="notes-heading"><h2 id="notes-heading">Observações do trecho</h2><div id="notes"></div></section>
<details id="sheets-details"><summary>Ver pranchas de todas as capturas deste trecho</summary><div class="sheets" id="sheets"></div></details>
</section>
<section class="panel"><h2>Como ler esta evidência</h2><ul id="coverage-list"></ul><p><a id="report-link" hidden>Consultar o relatório completo do estudo</a></p><p><a href="evidence-manifest.json">Abrir manifesto de evidências</a> · contagens, integridade e origem registrada.</p><p class="muted">O estudo não contém uma aprovação artística nem altera o personagem do jogo. Capturas de referência ficam nesta pasta de estudo, fora dos assets de Narulem.</p></section>
<footer id="generated"></footer>
</main><script id="study-data" type="application/json">__DATA__</script><script>
'use strict';
const study=JSON.parse(document.getElementById('study-data').textContent);
const manifest=study.manifest, records=study.records;
const $=id=>document.getElementById(id);
let active=records[0], position=0, timer=null, playing=false;
const sec=v=>Number(v).toLocaleString('pt-BR',{maximumFractionDigits:3});
const time=v=>{const m=Math.floor(v/60), s=(v-m*60).toFixed(3).padStart(6,'0');return `${String(m).padStart(2,'0')}:${s}`;};
const coverage=manifest.coverage;
$('coverage').textContent=`${coverage.episodeCount} trechos · ${coverage.episodeSampleCount} capturas em ${sec(coverage.episodeSpanSec)} segundos de intervalos selecionados. Panorama separado: ${coverage.overviewSampleCount} capturas a cada 20 s. Os ${coverage.totalSampleCount} arquivos representam ${coverage.distinctCaptureFrames} instantes distintos, com sobreposição entre seleções e panorama.`;
if(manifest.studyReport.available){$('report-link').href=manifest.studyReport.file;$('report-link').hidden=false;}
$('source-status').textContent=manifest.source.availableAtRecordedPath?'O arquivo original estava disponível no caminho registrado ao gerar este caderno.':'O vídeo original não estava mais no caminho registrado ao gerar este caderno. As capturas abaixo permanecem disponíveis; esta página não reproduz o vídeo completo.';
$('generated').textContent=`Caderno gerado em ${new Date(manifest.generatedAtUtc).toLocaleString('pt-BR')}. Funciona offline, com os arquivos desta pasta.`;
for(const r of records){const opt=document.createElement('option');opt.value=r.id;opt.textContent=`${time(r.start)}–${time(r.end)} · ${r.label}`;$('episode').append(opt);}
for(const limit of manifest.limits){const li=document.createElement('li');li.textContent=limit;$('coverage-list').append(li);}
function pause(){playing=false;clearTimeout(timer);timer=null;$('play').textContent='Reproduzir';$('play').setAttribute('aria-pressed','false');}
function show(){const f=active.frames[position];$('timeline').value=position;$('timeline').setAttribute('aria-valuetext',`Captura ${position+1}, tempo ${time(f.actualSec)}`);$('frame').src=f.file;$('frame').alt=`${active.label}, captura ${position+1} de ${active.frames.length}, ${time(f.actualSec)} no vídeo.`;$('time').textContent=`Vídeo · ${time(f.actualSec)}`;$('frame-number').textContent=`Captura ${position+1} / ${active.frames.length} · quadro de vídeo ${f.captureFrame}`;$('previous').disabled=position===0;$('next').disabled=position===active.frames.length-1;$('error').hidden=true;}
function schedule(){if(!playing)return;if(position>=active.frames.length-1){pause();return;}const delta=active.frames[position+1].actualSec-active.frames[position].actualSec;timer=setTimeout(()=>{position++;show();schedule();},Math.max(1,delta*1000/Number($('speed').value)));}
function appendNote(host,label,value){if(value===undefined||value===null)return;const block=document.createElement('div'),title=document.createElement('strong');title.textContent=label;block.append(title);const values=Array.isArray(value)?value:[value];const list=document.createElement('ul');for(const v of values){const li=document.createElement('li');li.textContent=typeof v==='string'?v:JSON.stringify(v);list.append(li);}block.append(list);host.append(block);}
function renderNotes(){const host=$('notes');host.replaceChildren();if(!active.notes.length){const p=document.createElement('p');p.className='muted';p.textContent=active.id==='overview'?'Panorama de localização. As imagens espaçadas não permitem reconstruir timing ou ciclos.':'Ainda não há notas associadas a este trecho neste caderno. A existência de capturas não confirma uma análise concluída.';host.append(p);return;}for(const note of active.notes){if(note.label){const p=document.createElement('p');p.textContent=note.label;host.append(p);}appendNote(host,'Observado nas capturas',note.observations);appendNote(host,'Limites da leitura',note.limits);appendNote(host,'Aplicação proposta a Narulem',note.narulem??note.originalNarulemSuggestions??note.application??note.proposals);appendNote(host,'Inferência a confirmar',note.inferences);}}
function choose(){pause();active=records.find(r=>r.id===$('episode').value);position=0;$('timeline').max=active.frames.length-1;$('sampling').textContent=`${active.frames.length} capturas · intervalo solicitado de ${sec(active.step)} s · cena completa, ${manifest.source.width} × ${manifest.source.height} px. Sem interpolação.`;show();renderNotes();$('sheets').replaceChildren();for(const [i,file] of active.sheets.entries()){const a=document.createElement('a');a.href=file;a.target='_blank';a.rel='noopener';const img=document.createElement('img');img.src=file;img.loading='lazy';img.alt=`Prancha ${i+1} de ${active.label}`;const label=document.createElement('span');label.textContent=`Prancha ${i+1} · abrir imagem completa`;a.append(img,label);$('sheets').append(a);}}
$('episode').addEventListener('change',choose);
$('previous').addEventListener('click',()=>{pause();position=Math.max(0,position-1);show();});
$('next').addEventListener('click',()=>{pause();position=Math.min(active.frames.length-1,position+1);show();});
$('timeline').addEventListener('input',()=>{pause();position=Number($('timeline').value);show();});
$('play').addEventListener('click',()=>{if(playing){pause();return;}if(position===active.frames.length-1){position=0;show();}playing=true;$('play').textContent='Pausar';$('play').setAttribute('aria-pressed','true');schedule();});
$('speed').addEventListener('change',()=>{if(playing){clearTimeout(timer);schedule();}});
$('zoom').addEventListener('change',()=>{const value=$('zoom').value;$('stage').classList.toggle('fit',value==='fit');$('frame').style.width=value==='fit'?'':`${manifest.source.width*Number(value)}px`;});
$('frame').addEventListener('error',()=>{pause();$('error').textContent='Não foi possível abrir esta captura. Confira se a pasta do trecho foi mantida junto ao caderno.';$('error').hidden=false;});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
choose();
</script></body></html>'''


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--study-dir", type=Path,
                        default=Path(__file__).resolve().parents[4] / "work" / "dead-cells-study")
    args = parser.parse_args()
    result = build(args.study_dir.resolve())
    print(json.dumps({"output": str(args.study_dir.resolve() / "index.html"),
                      "coverage": result["coverage"], "notes": result["observationsSources"]}, ensure_ascii=False))
