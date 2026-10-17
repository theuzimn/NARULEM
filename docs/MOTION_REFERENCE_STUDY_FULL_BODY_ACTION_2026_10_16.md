# Motion Reference Study — Full Body Action / Body Mechanics (16/10/2026)

Status: **REFERENCE STUDIED / PRINCIPLES EXTRACTED**

Source supplied by the user:

- video: `videoplayback.mp4`, ~63m15s, 640×360, 24 fps;
- transcript: `docs/references/motion/full_body_action_shot_transcript_2026-10-16.txt`;
- transcript limitation: the supplied TurboScribe text stops at ~30 minutes, so observations about the second half below come from direct visual review of the video rather than transcript text.

Original video SHA256 supplied/checked in the working session:
`c3edea8817ca552c440a514dd6c3485b0816341ec53b85bde1be2bfa31779d41`

Transcript SHA256:
`4fe8af5de393455763d5055c7eb961b25ad3c3cf1ca57bd53bee4ef9801ce3fa`

## What the source teaches

The tutorial is centered on full-body mechanics and repeatedly frames the work around three pillars: **posing, timing and staging**. The example action is a character observing a gap, anticipating, stepping, jumping, landing, rolling and recovering.

### 1. A pose is an idea

The strongest conceptual point is that every important pose should communicate one clear idea to the viewer. The animator does not begin by polishing interpolation; he first asks whether the succession of poses communicates the intended action.

For Narulem this reinforces the permanent pose-to-pose attack strategy:

- define readable key ideas first;
- judge silhouette and body intention before smoothness;
- do not add intermediate frames merely to make a curve look smooth;
- a pose that does not communicate the intended action should be replaced, not hidden with interpolation or VFX.

### 2. Rough blocking before polish

The source explicitly advocates making a rough pass quickly, checking whether the overall action works, and only then refining poses/timing. He describes spending only a few minutes on several rough poses before committing time to polish.

Narulem production rule derived from this:

`ROUGH BLOCK -> REVIEW ACTION -> STRONG KEY POSES -> BREAKDOWNS/SPACING -> POLISH`

This is especially important for expensive weapon animations: do not spend a long time cleaning a single arm/hand pose while pelvis, chest, feet and trajectory are still unsettled.

### 3. Anticipation, hold, release

The tutorial builds visible tension before the jump, then allows key poses to hold long enough to be read before the next idea begins. The source repeatedly uses anticipation followed by stronger directional movement.

This directly supports Narulem's current heavy-weapon grammar:

`LOAD -> optional HOLD -> RELEASE -> IMPACT/OVERSHOOT -> RECOVERY`

The key lesson is not a fixed frame count. The important thing is the contrast between the slower preparation and the faster release.

### 4. Center of gravity drives the body

The animator repeatedly moves the character's COG/root even on small pose changes so the body does not feel like disconnected limbs moving around a static torso.

For Narulem:

- movement begins from support/feet and center of mass;
- pelvis and torso should participate in attacks and locomotion;
- arms cannot be animated as independent sticks attached to a frozen chest;
- weapon movement must be supported by the body's weight transfer.

This matches the project hierarchy:

`feet/base -> knees -> pelvis/hips -> spine/abdomen -> chest -> clavicles/shoulders -> arms -> forearms -> wrists/hands -> weapon`

### 5. Foot contact and support are structural

The tutorial pays attention to contact poses, foot plants and which leg produces the push. Visual review of the later section also shows continued attention to launch, airborne path, landing, roll and recovery as one connected body trajectory.

For Narulem:

- every strong attack pose must have a believable support condition;
- before a heavy release, identify which foot/leg carries or transfers the load;
- after impact/overshoot, the recovery must absorb the momentum rather than snapping immediately to idle;
- feet cannot slide casually during a committed heavy action unless that slide is an intentional part of the motion.

### 6. Shape contrast matters

The source explicitly seeks a strong **C-curve** in anticipation followed by a straighter/extending pose. The point is contrast, not copying that exact C-shape.

Narulem takeaway:

- contrast compressed vs extended body states;
- avoid successive poses with nearly identical silhouette;
- use torso, pelvis, head, arms and weapon to create a readable large-scale line of action;
- pose contrast should remain visible after pixel reduction.

### 7. Spacing is as important as pose selection

The tutorial defines spacing as the distance traveled by controls/body parts over time and adjusts it while blocking. This is crucial to the current greatsword problem.

Narulem takeaway:

- the same two poses can feel weak or explosive depending on spacing;
- active attack frames should cover much more travel per frame than the load/hold section;
- fewer in-betweens and larger spacing are valid when they improve impact and readability;
- timing must be judged at 1×, not only by stepping frame-by-frame.

### 8. Silhouette and negative space

The source repeatedly checks whether limbs overlap and whether the character reads clearly from the chosen camera. He uses negative space around the body and between limbs to improve clarity.

For Narulem, however, there is an important adaptation: the gameplay camera cannot always be moved to rescue a bad pose. Therefore the pose itself must remain readable from the intended game angle.

- keep arms separated from torso when action readability needs it;
- avoid legs merging into one column in the gameplay view;
- keep weapon and hands distinguishable from the chest/head silhouette;
- test key poses directly at gameplay/pixel scale.

### 9. Staging: relationship, framing, composition

The tutorial groups staging into:

1. relationship between character and environment;
2. framing/camera;
3. composition inside the frame.

It also maintains screen direction across cuts and uses focal length/camera movement to clarify the gap and action.

Narulem application:

- cinematics/cutscenes may use these camera principles directly;
- normal gameplay should translate staging into arena spacing, foreground/background readability, enemy/player separation and visual hierarchy;
- do not depend on cinematic camera tricks to make core combat animation readable.

### 10. The later half confirms a full action chain

Direct visual review of the second half shows the animator progressing from takeoff into airborne extension, landing/contact, roll, recovery and final presentation. Graph-editor work appears later, after the main action has already been established.

This reinforces a production priority:

**the action's physical idea and key poses come first; curve polish comes after the motion already works.**

## Important warning for Narulem — do NOT copy one tutorial shortcut blindly

The tutorial sometimes translates/rotates shoulder controls aggressively to improve a silhouette for a specific camera and notes that cloth/distance can hide deformation.

That is **not** permission to break the Narulem body.

The current Hero Foundation feedback already identified displaced shoulders/arms and broken anatomy as unacceptable. Therefore:

- use the principle of silhouette clarity;
- DO NOT imitate extreme shoulder displacement if the joint visibly leaves its anatomical region;
- do not rely on clothes, pixelization or camera distance to hide a broken shoulder/axilla;
- shoulder/clavicle motion must remain structurally believable in front, 3/4, side and back views;
- the final mesh/rig must survive multiple viewpoints because Narulem reuses the body across many actions.

## Application to Hero Foundation 02

Before any final combat animation, Foundation 02 should demonstrate that it can support the mechanics above:

- stable feet/support;
- COG/pelvis movement;
- chest/pelvis counter-rotation;
- clavicle/shoulder participation without dislocation;
- large arm travel without arms becoming rings around the torso;
- readable compression/extension;
- clean silhouette in front, 3/4, side and back;
- natural recovery after large poses.

The tutorial is therefore a **body-mechanics/animation reference**, not the visual/anatomical model reference for the hero.

## Application to weapon attacks after Foundation approval

When Proxy 05c resumes:

- block each attack using a small number of strong ideas first;
- identify support foot and COG path;
- create clear anticipation/load;
- make the release substantially faster through spacing;
- preserve an obvious impact/overshoot;
- allow recovery to absorb the weapon's apparent mass;
- review at 1× and in stepping;
- only then refine curves and secondary motion.

Do not trace/copy the tutorial's exact jump, poses or choreography. Extract mechanics and workflow principles only.

## Source integrity / binary video

The original MP4 is larger than the normal GitHub single-file limit (~122 MiB in the working session). The current ChatGPT GitHub connector can commit text but cannot directly stream this binary file from the chat attachment into Git/LFS. Therefore the transcript and this study are stored now, while the Codex/local-git lane must add the original video (or an approved repository-sized study encode) from the supplied attachment and verify the remote file/hash before claiming the video itself is stored.

Target suggested path:

`docs/references/motion/full_body_action_shot_2026-10-16.mp4`

If storing the original binary, prefer Git LFS. If a reduced study encode is used instead, document that it is a proxy and preserve the original SHA256 above in this document.

## Conferência visual Codex — 16/10/2026

O original local foi conferido: **126.904.855 bytes**, SHA256 igual ao informado acima, 640×360 e duração medida pelo decodificador de **3795,812426 s**. Leitura integral dos cinco documentos do adendo antes de retomar alterações no herói.

Método de estudo: cobertura visual de toda a duração, do início ao último quadro, por 255 amostras a cada 15 s; inspeção adicional de 144 amostras a cada 0,25 s entre 62:40 e 63:15,7, cobrindo os playbacks finais repetidos. Foram inspecionadas as 16 pranchas gerais e nove pranchas de detalhe. Isso é análise visual amostrada, não a alegação de assistir continuamente a todos os 91 mil quadros ou de ouvir/transcrever a segunda metade. O transcript fornecido foi lido integralmente; seu limite de aproximadamente 30 minutos permanece explícito.

Concordância com transcript/estudo: 00–10 min estabelecem relação com cenário, enquadramento e direção de tela; 11–21 min blocam antecipação, transferência, contato e preparação; 22–31 min refinam silhueta e mostram o atalho agressivo nos ombros que Narulem deve recusar; 32–50 min refinam saída/spacing, apoios e controles; 51–58 min desenvolvem voo, contato, rolamento e recuperação; 59–63:15 refinam apresentação/curvas e exibem a sequência. A segunda metade confirma a cadeia descrita no estudo; não foi inferida apenas do transcript.

Lições para aplicar à Foundation02: começar pelo apoio e trajetória do centro do corpo; revisar poucas poses com intenção clara antes de polir curvas; diferenciar compressão, extensão e absorção; usar espaço percorrido por quadro para contrastar preparação e saída; testar o retorno ao equilíbrio. A liberação do movimento deve envolver pernas/pelve/coluna, com ombros e braços respondendo à ação. Hold é leitura, não congelamento arbitrário de todos os segmentos.

A inspeção não autoriza copiar o salto, rolamento, personagem, poses ou duração do tutorial. Também não autoriza transladar ombros livremente nem esconder a axila com roupa/câmera. Na Foundation02 serão conferidos ligação clavícula–úmero, comprimentos, apoio e centro de massa estimado, além de frente/3⁄4/lado/costas. A aprovação de colisões discretas, sozinha, não certifica anatomia ou posing. Aplicação e resultados específicos serão registrados na revisão da Foundation02.

**CONFIRMADO — original salvo e verificado no GitHub:** commit `a64a886aceb238ccba222dbc2e30e90f58ea9a41`, branch `main`, pointer remoto `a9a9b8810d19fa8920019cdace1e105f0bd537b2`. Foram lidos os 126.904.855 bytes do objeto remoto LFS e calculado SHA256 idêntico ao original, sem guardar outra cópia local de verificação. Evidência em `docs/references/motion/full_body_action_shot_2026-10-16.verification.json`; reprodução em `tools/character_pipeline/verify_motion_reference_lfs.py`. O texto anterior sobre impossibilidade do conector descreve o bloqueio histórico, agora resolvido pela lane Git local.

**Aplicação concluída na Foundation02:** revisão dos cotovelos/ombros em quatro vistas; comprimentos e ancoragem das clavículas preservados; centroide corporal aproximado dentro do apoio; compressão/extension/recovery original de 24 quadros a 12 fps. As 122 amostras geométricas passaram, incluindo as duas bases. O estudo foi aplicado sem produzir combate ou executar Proxy05c. Evidências e limitações no relatório `HERO_CHARACTER_FOUNDATION_02_REVIEW.md`.

Reprodução da amostragem: `node tools/character_pipeline/study_full_body_reference.mjs 0 3795.812426 15 board` e `node tools/character_pipeline/study_full_body_reference.mjs 3760 3795.812426 0.25 detail`. A receita usa o original LFS hidratado ou um caminho explícito como último argumento; capturas intermediárias ficam em `test-results` e não são assets do jogo.
