# Corrida atlética v4 — 12/10/2026

Candidata original `ART_run_athletic_v4`, produzida após o estudo das referências. **POLISH; aprovação estética pendente.** Mantém identidade, câmera, pivô e os16quadros/24fps da v3. Não houve alteração de gameplay.

- Contato mais próximo da base, propulsão traseira mais longa e recuperação do calcanhar mais explícita.
- Absorção breve e quadril alto; inclinação do torso moderada, cabeça sustentada sobre o tronco.
- Arcos de braços revistos, com mão passando junto ao quadril e abertura frontal natural.
- Oposição quadril/peito e acessórios mais contidos. A energia vem da passada; playback não foi acelerado.

Fonte: `art/characters/motion-v4/narulem_motion_v4.blend`, derivada da v3 preservada. Receita: `tools/character_pipeline/motion_v4.py`; render real Blender256×320, pack nearest64×80/32cores/alpha binário. Exports separados em `art/exports/motion-v4/` e `client/public/assets/characters/motion-v4/`.

Abrir `VER_ANIMACOES.cmd` ou [galeria offline](../client/public/art-review/motion-v4/index.html). Com Vite ativo, usar `/art-review/motion-v4/index.html` incluindo o nome do arquivo. Comparação v3/v4 a1×/0,5×,mesma câmera/escala,pause/passo/juntas/espelho. V2,v3,Foundation e corpo jogável permanecem preservados.

Validação proporcional: fonte reaberta/30ossos/pesos/curvas/juntas/comprimentos/fechamento/enquadramento PASS sem avisos; export16poses/alpha/paleta PASS;16poses inspecionadas na prancha; leitor offline Chromium e controles PASS sem erros JS; build passou com aviso conhecido de bundle grande. Evidências locais em `test-results/art-motion-v4/`, não teste físico de hardware. Não repetida a campanha histórica.

O catálogo passa a248entradas:234PLANNED/14POLISH/0APPROVED; destaque v4. Esta revisão só produz a corrida. Transições/aéreo/armas continuam sujeitos à produção gradual. Próxima decisão é a revisão visual da candidata antes de propagar o ajuste aos outros movimentos.

Reprodução: Blender `--background --python-exit-code 1 --python tools/character_pipeline/motion_v4.py -- --render`; packer `pack_motion_v2.py` com caminhos motion-v4; `review_athletic_run.py`; `sync_animation_catalog.py --import-motion art/exports/motion-v4/manifest.json`. Para edição manual, exportar o `.blend` salvo com `export_motion_v2.py --source ... --render`, sem reconstruir por cima da edição.
