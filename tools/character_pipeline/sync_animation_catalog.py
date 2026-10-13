"""Validate the authored animation catalog and publish its JSON/Markdown views.

Edit art/animation-library/catalog.json; this script never invents production status.
Use --check to detect stale views without writing. No Blender/export/gameplay mutation.
"""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'art/animation-library/catalog.json'
PUBLIC = ROOT / 'client/public/assets/characters/animation-library/catalog.json'
DOC = ROOT / 'docs/CHARACTER_ANIMATION_BIBLE.md'
MOTION_MANIFEST = ROOT / 'art/exports/motion-v2/manifest.json'
CATEGORIES = ['Base', 'Locomotion', 'Air', 'Interaction', 'Damage', 'Defense',
              'Sword', 'Greatsword', 'Katana', 'Scythe', 'Hammer', 'Spear', 'Daggers', 'Tools']


def import_motion(catalog, path):
    """Import only exported candidates, leaving requested destinations untouched."""
    manifest = json.loads(path.read_text(encoding='utf-8-sig'))
    animations = manifest.get('animations', {manifest['id']: manifest} if 'id' in manifest else {})
    assert animations, 'No motion animations in manifest'
    by_id = {e['id']: e for e in catalog['entries']}
    folder=path.parent.name
    assert re.fullmatch(r'motion-v\d+',folder), 'Expected a versioned motion export folder'
    imported = []
    for ident, clip in animations.items():
        assert re.fullmatch(r'ART_[A-Za-z0-9_]+', ident), f'Candidate id required: {ident}'
        # A naming convention maps versioned candidates to an existing destination.
        # A manifest may override this explicitly, but may never create gameplay IDs.
        match = re.fullmatch(r'ART_(.+)_v\d+', ident)
        inferred = match[1] if match else None
        if inferred == 'run_intense':
            inferred = 'run'
        destination = clip.get('destinationId', inferred)
        assert destination in catalog['coverage']['requiredIds'], f'Unknown destination: {ident} -> {destination}'
        base = by_id[destination]
        existing = by_id.get(ident)
        assert not existing or existing['status'] != 'APPROVED', f'Preserve approved version; create a new candidate: {ident}'
        status = clip.get('status', 'BLOCKOUT')
        assert status in ['BLOCKOUT', 'POLISH'], f'Import may not approve an animation: {ident}'
        image = clip.get('image', ident + '.png')
        assert Path(image).name == image, f'Unexpected image path: {ident}'
        asset = {'texture': '/assets/characters/' + folder + '/' + image,
                 'manifest': '/assets/characters/' + folder + '/' + ident + '.json'}
        item = dict(existing) if existing else {
            'id': ident, 'category': base['category'],
            'purpose': 'Candidato Blender — ' + base['purpose'],
            'weaponFamily': base['weaponFamily'], 'priority': base['priority'],
            'sourceGroup': 'R',
        }
        item.update({'frames': clip['frames'], 'fps': clip['fps'], 'loop': clip['loop'],
                     'rootMotion': clip.get('rootMotion', base['rootMotion']), 'status': status,
                     'timingBasis': 'export', 'asset': asset, 'assetAnimation': ident,
                     'destinationId': destination,
                     'condition': item.get('reviewCondition', 'Candidato renderizado e exportado para revisão; aprovação estética pendente. Destino canônico permanece PLANNED; não promover ao gameplay.')})
        item.pop('replaces', None)
        if existing:
            existing.clear()
            existing.update(item)
        else:
            catalog['entries'].append(item)
            by_id[ident] = item
        imported.append(ident)
    catalog.setdefault('continuity', (
        'Os candidatos motion-v2 exportados aparecem no grupo de versões preservadas, ligados ao destino canônico por destinationId. '
        'Os destinos da biblioteca permanecem PLANNED e nenhuma aprovação estética é automática. '
        'Continuar a revisão da corrida/idle/walk/start/stop/turn e então jump/fall/land/dash, seguindo a ordem de produção. '
        'Foundation 01 e Beta 0.4 permanecem como comparação. Nenhuma arma tem clip final Blender nesta etapa; '
        'cada família aguarda modelo real e sua própria passagem.'
    ))
    return imported


def audit_request(catalog, path):
    """Check the literal requested bullets and explicit transitions, not a guessed count."""
    text = path.read_text(encoding='utf-8-sig')
    section = text.split('# A — IDLE / PERSONALIDADE', 1)[1].split('# NÃO PRODUZIR ARMAS FINAIS ANTES DOS MODELOS', 1)[0]
    single_ids = {'walk', 'run', 'sprint', 'fall', 'dash', 'interact', 'inspect', 'push', 'pull', 'sit', 'rest',
                  'drink', 'eat', 'heal', 'gather', 'harvest', 'digging', 'stagger', 'stunned', 'downed', 'recover'}
    bullets = re.findall(r'^- ([a-z][a-z0-9]*(?:_[a-z0-9]+)*)', section, re.MULTILINE)
    requested = {ident for ident in bullets if '_' in ident or ident in single_ids}
    transition_section = text.split('# TRANSIÇÕES', 1)[1].split('# INTENSIDADE CORPORAL', 1)[0]
    transitions = {'transition_' + a + '_to_' + b for a, b in re.findall(r'^- (\w+) → (\w+)', transition_section, re.MULTILINE)}
    assert len(requested) == 224 and len(transitions) == 10, 'Request structure changed; review parser before using coverage result'
    required = set(catalog['coverage']['requiredIds'])
    actual = {e['id'] for e in catalog['entries']}
    missing = sorted((requested | transitions) - actual)
    extra = sorted(required - (requested | transitions))
    assert not missing and not extra, f'Coverage mismatch: missing={missing}, extra={extra}'
    assert required == requested | transitions, 'Declared required IDs differ from source request'
    result = {'sourceTitle': 'NARULEM ART — FULL CHARACTER ANIMATION BIBLE',
              'sourceSha256': hashlib.sha256(path.read_bytes()).hexdigest(),
              'literalAnimationIds': len(requested), 'explicitTransitions': len(transitions),
              'requiredTotal': len(required), 'missing': missing, 'unexpectedRequiredIds': extra,
              'normalization': 'parry_fail/recovery is represented by parry_fail plus the separately requested parry_recovery.',
              'requiredIds': sorted(requested | transitions)}
    return result


def validate(catalog):
    assert catalog['version'] == 1, 'Unsupported catalog version'
    assert catalog['categories'] == CATEGORIES, 'The requested Lab filters must be preserved'
    ids = set()
    for entry in catalog['entries']:
        ident = entry['id']
        assert ident not in ids, f'Duplicate id: {ident}'
        ids.add(ident)
        assert entry['category'] in CATEGORIES, ident
        assert entry['priority'] in ['P0', 'P1', 'P2', 'P3'], ident
        assert entry['status'] in ['PLANNED', 'BLOCKOUT', 'POLISH', 'APPROVED'], ident
        assert isinstance(entry['loop'], bool), ident
        assert isinstance(entry['frames'], int) and entry['frames'] > 0, ident
        assert isinstance(entry['fps'], (int, float)) and 0 < entry['fps'] <= 120, ident
        assert entry['purpose'] and entry['rootMotion'] and entry['sourceGroup'], ident
        assert entry['weaponFamily'] is None or entry['weaponFamily'] in catalog['weaponFamilies'], ident
        assert entry['timingBasis'] in ['proposal', 'export'], ident
        if entry['status'] == 'APPROVED':
            # An explicit human review record is mandatory; export success is not approval.
            assert entry.get('approval', {}).get('reviewer') and entry['approval'].get('date'), ident
            assert entry['approval'].get('evidence'), ident
        if entry['timingBasis'] == 'export':
            assert 'asset' in entry and entry.get('assetAnimation'), ident
        if entry.get('destinationId'):
            assert entry['destinationId'] in catalog['coverage']['requiredIds'], ident
        if 'asset' in entry:
            assert entry['status'] != 'PLANNED', f'Planned entry may not claim a playable asset: {ident}'
            for key in ['texture', 'manifest']:
                url = entry['asset'][key]
                assert url.startswith('/assets/'), f'Local runtime asset URL required: {ident}'
                assert (ROOT / 'client/public' / url.lstrip('/')).is_file(), f'Missing {key}: {ident}'
            manifest = json.loads((ROOT / 'client/public' / entry['asset']['manifest'].lstrip('/')).read_text(encoding='utf-8-sig'))
            animation = manifest['animations'][entry['assetAnimation']] if 'animations' in manifest else manifest
            if 'animations' not in manifest:
                assert manifest['id'] == entry['assetAnimation'], f'Per-clip id mismatch: {ident}'
            assert entry['frames'] == animation['frames'], f'Frame count differs from export: {ident}'
            assert entry['fps'] == animation['fps'], f'FPS differs from export: {ident}'
            assert entry['loop'] == animation['loop'], f'Loop differs from export: {ident}'
            if animation.get('atlasSha256'):
                image_path = ROOT / 'client/public' / entry['asset']['texture'].lstrip('/')
                assert hashlib.sha256(image_path.read_bytes()).hexdigest() == animation['atlasSha256'], f'Atlas hash differs from export: {ident}'
    assert set(catalog['coverage']['requiredIds']) <= ids, 'Requested animation is missing'
    assert set(catalog['coverage']['groups']) <= {e['sourceGroup'] for e in catalog['entries']}, 'Requested group is missing'
    return Counter(e['status'] for e in catalog['entries'])


def markdown(catalog, counts):
    lines = [
        '# NARULEM — Character Animation Bible', '',
        'Catálogo completo; produção gradual. Esta biblioteca continua a Foundation 01 e preserva a Beta 0.4 jogável. Os estados abaixo descrevem a produção artística, não a existência de novas mecânicas.', '',
        f"Atualização de autoria: {catalog['updated']}. Entradas: **{len(catalog['entries'])}**. " + ' · '.join(f"{s}: **{counts.get(s, 0)}**" for s in ['PLANNED', 'BLOCKOUT', 'POLISH', 'APPROVED']) + '.', '',
        '## Fonte e contrato', '',
        '`art/animation-library/catalog.json` é a fonte editável. `tools/character_pipeline/sync_animation_catalog.py` valida referências reais, sincroniza a cópia pública e gera este documento; `--check` verifica sem gravar. `--import-motion` incorpora somente candidatos BLOCKOUT/POLISH já exportados no manifesto motion-v2, sem alterar destinos ou aprovar. `--audit-request CAMINHO` confere os IDs contra o pedido original e registra seu SHA256. A cópia consumida pelo Lab é `/assets/characters/animation-library/catalog.json`.', '',
        'Cada entrada registra ID, categoria, propósito, família, loop/one-shot, FPS, quadros, root motion visual, prioridade e estado. `timingBasis=proposal` significa orçamento de autoria proposto: os quadros **não foram produzidos**. `timingBasis=export` significa quantidade e FPS conferidos no manifesto real. Um asset só pode ser apontado após existir. `condition` registra restrições artísticas/de gameplay; catálogo não cria comandos, hitboxes ou decisões do servidor.', '',
        'IDs genéricos como `run` são destinos da biblioteca. IDs `ART_*` preservam candidatos e referências para comparação, sem declarar aquele destino aprovado. `destinationId` liga candidato ao destino ainda planejado. `assetAnimation` identifica a faixa em manifesto agrupado Foundation ou o ID do manifesto individual motion-v2. A espada curta usa filtro `Sword` e família `shortsword`; a categoria de gameplay existente é `short_sword`, sem migração de protocolo.', '',
        '## Estado de produção e aprovação', '',
        '| Estado | Critério |', '|---|---|',
        '| PLANNED | Catalogado, com timing proposto; sem clip final produzido. |',
        '| BLOCKOUT | Pose/clip em desenvolvimento; proxies e movimentos incompletos continuam aqui. |',
        '| POLISH | Candidato exportado e em revisão/refino; não equivale a aprovação estética. |',
        '| APPROVED | Somente após revisão estética explícita, registrada com responsável, data e evidência. Nunca automático. |', '',
        'P0: corrida humana e heroica e base imediata. P1: restante do Pass 1. P2: estados do Pass 2 e primeira família de espada. P3: famílias seguintes e animações condicionais. A prioridade não autoriza pular o portão de qualidade da passagem anterior.', '',
        '## Direção de corpo inteiro', '',
        'A cadeia de energia é quadril → coluna → peito → ombros → pescoço/cabeça → membros → cabelo/tecido. Autorar line of action, centro de massa, transferência de peso, antecipação, overshoot, follow-through, sobreposição, arcos, assimetria e squash/stretch controlado. Cabelo, lenço, abas e acessórios leves atrasam e recuperam; não seguem a mesma chave de corpo rigidamente.', '',
        'Na corrida, a pose pausada deve comunicar força humana: inclinação moderada do corpo inteiro, quadril alto, peito livre, cabeça sobre o tronco, extensão traseira, joelho frontal claro, fase aérea e arcos naturais dos braços. A compressão breve do contato não pode virar agachamento permanente. Ombros e quadril se contrapõem sem torção excessiva. Aumentar playback não substitui poses melhores. Evitar a silhueta feral recusada, membros soltos, chicote de cabelo e deformação sem peso.', '',
        'Run start mostra primeiro impulso e entrada dos braços; run stop mostra freada, centro de massa avançando, pernas sustentando, tronco reagindo e secundários continuando; quick turn mostra apoio, freio, pivô de quadril/pés e retomada.', '',
        '## Passagens de produção', '',
        f"1. **Base body:** revisar o candidato em destaque `{catalog.get('featuredId', 'ART_run_heroic_v3')}`, preservando a direção humana da v3 e as comparações Foundation 01/Beta 0.4. `ART_run_intense_v2` permanece somente como comparação recusada. Aplicar o estudo ao idle, walk, start/stop, turn e depois jump/fall/land e dash, em versões originais separadas.",
        '2. **States:** interações, dano, morte, defesa e parry.',
        '3. **Espada:** uma família inteira com modelo real, grip e disciplina corporal próprios.',
        '4. **Demais famílias, uma por vez:** espada curta → espadão → katana → foice → martelo → lança → adagas duplas → picareta → pá.', '',
        'Armas finais dependem dos modelos 3D reais. Um proxy só permite teste de grip/alcance e blockout, nunca conclusão da família. Idle/walk/run também são próprios de cada família. Não reutilizar um golpe de espada trocando o sprite por martelo.', '',
        '## Root motion, transições e condições', '',
        'Root motion aqui é apenas deslocamento visual dentro do clip. O servidor continua decidindo posição e velocidade; nenhuma animação muda simulação, stamina, dano ou cooldown. Animação não pode atrasar o input real para esperar antecipação terminar. Loops de locomoção mantêm âncora estável e apoio coerente; pequenos offsets voltam à origem em transições.', '',
        'As dez transições solicitadas constam como entradas próprias. Cada arma resolve sua entrada, apoio e recuperação quando for produzida. `attack → dash` respeita exclusivamente os cancelamentos permitidos pelo servidor; a janela ativa não ganha cancelamento novo. Land → movement escolhe a saída conforme movimento real, e hurt → idle não suprime uma reação autoritativa.', '',
        'Sprint, fast fall dedicado, downed/revive, bloqueio sustentado/guard break, arremesso, push/pull, comer/buff e operações de ferramenta sem evento existente são condicionais. Os tipos atuais de input/ação estão em `shared/types.ts`, a física em `shared/physics.ts`, combate/cancelamentos em `server/src/world.ts` e coleta em `server/src/elyra.ts`. Parry normal/perfeito, pulo, dash, poção, ataque, equipamento e interações/coleta já existem; isso não significa que todas as variantes artísticas catalogadas estejam implementadas.', '',
        'O pool de long idles contém `idle_long_01..03` e gestos curtos; escolher ocasionalmente, com retorno suave à base e interrupção imediata por movimento/ação. Não tocar todos em sequência contínua nem implantar um novo sistema AFK nesta missão.', '',
        '## Revisão exigida para cada candidato terminado', '',
        'Salvar `.blend` e versão anterior; exportar GIF/vídeo/WebM, frame strip, prévia 1× e 0,5× e controle quadro a quadro. Para movimentos importantes, manter comparação anterior. Conferir quadril, peito, ombros, estabilização da cabeça, arcos de braços, apoio de pernas e atraso/recuperação de cabelo/tecido. Conferir silhueta em 64×80, contato e ausência de recorte. Validação técnica de export não substitui julgamento estético.', '',
        'Pipeline final: Blender → render real → pixelização nearest → atlas. A arte TypeScript da Beta 0.4 permanece referência e gameplay preservado; não é fallback de arte final desta biblioteca. Não substituir o corpo jogável por um conjunto parcial de faixas.', '',
        '## Direções das dez famílias', '',
        '| Família | Direção corporal |', '|---|---|',
    ]
    if catalog.get('reviewNotes'):
        position=lines.index('## Direções das dez famílias')
        lines[position:position]=['## Direção vigente da revisão', '', *catalog['reviewNotes'], '']
    for family, data in catalog['weaponFamilies'].items():
        lines.append(f"| `{family}` | {data['direction']} |")
    lines += ['', '## Catálogo', '', 'Nas tabelas, `proposto` é planejamento e `exportado` é timing do asset real. Todas as condições se aplicam antes de integrar ao gameplay.']
    for group, title in catalog['groups'].items():
        entries = [e for e in catalog['entries'] if e['sourceGroup'] == group]
        if not entries:
            continue
        lines += ['', f'### {title}', '', '| ID / propósito | Categoria / família | Tipo / timing | Root motion visual | Prioridade / estado | Condição |', '|---|---|---|---|---|---|']
        for e in entries:
            timing = 'exportado' if e['timingBasis'] == 'export' else 'proposto'
            destination = f" Destino: `{e['destinationId']}`." if e.get('destinationId') else ''
            values = [f"`{e['id']}` — {e['purpose']}" + destination, f"{e['category']} / {e['weaponFamily'] or 'base'}", f"{'loop' if e['loop'] else 'one-shot'} · {e['frames']} f / {e['fps']} fps ({timing})", e['rootMotion'], f"{e['priority']} · **{e['status']}**", e.get('condition', 'Preview artístico; integração após revisão.')]
            lines.append('| ' + ' | '.join(v.replace('|', '/') for v in values) + ' |')
    lines += ['', '## Continuidade', '', catalog['continuity'], '', '*Documento gerado da fonte JSON; editar a fonte e executar o sincronizador para preservar paridade.*', '']
    return '\n'.join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--import-motion', nargs='?', const=MOTION_MANIFEST, type=Path,
                        help='Import real per-clip assets from a motion-v2 manifest; never approves.')
    parser.add_argument('--audit-request', type=Path, help='Audit requested IDs against the original user text.')
    args = parser.parse_args()
    assert not (args.check and args.import_motion), '--check and --import-motion cannot be combined'
    catalog = json.loads(SOURCE.read_text(encoding='utf-8-sig'))
    imported = import_motion(catalog, args.import_motion) if args.import_motion else []
    audit = audit_request(catalog, args.audit_request) if args.audit_request else None
    counts = validate(catalog)
    serialized = json.dumps(catalog, ensure_ascii=False, indent=2) + '\n'
    document = markdown(catalog, counts)
    if args.check:
        assert PUBLIC.read_text(encoding='utf-8-sig') == serialized, 'Public catalog is stale'
        assert DOC.read_text(encoding='utf-8-sig') == document, 'Bible is stale'
    else:
        if imported:
            SOURCE.write_text(serialized, encoding='utf-8')
        if audit:
            (SOURCE.parent / 'coverage-audit.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        PUBLIC.parent.mkdir(parents=True, exist_ok=True)
        PUBLIC.write_text(serialized, encoding='utf-8')
        DOC.write_text(document, encoding='utf-8')
    print(json.dumps({'entries': len(catalog['entries']), 'requested': len(catalog['coverage']['requiredIds']), 'categories': len(CATEGORIES), 'weaponFamilies': len(catalog['weaponFamilies']), 'status': dict(counts), 'imported': imported, 'requestAudited': bool(audit), 'checkOnly': args.check}, ensure_ascii=False))


if __name__ == '__main__':
    main()
