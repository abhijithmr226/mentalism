const LESSON_VISUALS = {
  "f-01": `
    <div class="visual-stage">
      <div class="visual-title">◈ Mentalism vs. Magic — Visual Comparison</div>
      <div class="visual-cards-2">
        <div class="v-card v-card-dim">
          <div class="v-icon">🎩</div>
          <h5>Traditional Magic</h5>
          <p>Happens in the <strong>hands & props</strong>.<br>Audience asks: <em>"How did they hide that?"</em></p>
        </div>
        <div class="v-card v-card-glow">
          <div class="v-icon">🧠</div>
          <h5>Mentalism</h5>
          <p>Happens inside the <strong>spectator's mind</strong>.<br>Audience asks: <em>"How could they know that?"</em></p>
        </div>
      </div>
    </div>`,

  "f-03": `
    <div class="visual-stage">
      <div class="visual-title">◈ Animated Equivoque Flow (Target: Key)</div>
      <svg viewBox="0 0 640 210" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="18" width="130" height="44" rx="10" fill="#1b2336" stroke="#7c5cff" stroke-width="2"/>
        <text x="85" y="45" fill="#f3f6fc" font-size="13" text-anchor="middle" font-weight="bold">🔑 Key  🪙 Coin  🖊 Pen</text>
        <path d="M150 40 L240 40" stroke="#7c5cff" stroke-width="2" class="svg-flow"/>
        <path d="M150 40 L240 135" stroke="#f0c26e" stroke-width="2" class="svg-flow"/>
        <rect x="240" y="18" width="165" height="44" rx="10" fill="#141a26" stroke="#2ecc71" stroke-width="2"/>
        <text x="322" y="38" fill="#2ecc71" font-size="12" text-anchor="middle" font-weight="bold">Points to Coin & Pen</text>
        <text x="322" y="54" fill="#9aa7bd" font-size="11" text-anchor="middle">"Eliminate those 2 → Key!"</text>
        <rect x="240" y="112" width="165" height="48" rx="10" fill="#141a26" stroke="#f0c26e" stroke-width="2"/>
        <text x="322" y="133" fill="#f0c26e" font-size="12" text-anchor="middle" font-weight="bold">Includes Key (e.g. Key+Coin)</text>
        <text x="322" y="150" fill="#9aa7bd" font-size="11" text-anchor="middle">"Keep those 2, drop Pen"</text>
        <path d="M405 136 L475 136" stroke="#2ecc71" stroke-width="2" class="svg-flow"/>
        <rect x="475" y="112" width="145" height="48" rx="10" fill="rgba(46,204,113,0.15)" stroke="#2ecc71" stroke-width="2"/>
        <text x="547" y="134" fill="#2ecc71" font-size="12" text-anchor="middle" font-weight="bold">Final Choice</text>
        <text x="547" y="150" fill="#f3f6fc" font-size="11" text-anchor="middle">Always ends on 🔑 Key</text>
      </svg>
    </div>`,

  "c-04": `
    <div class="visual-stage">
      <div class="visual-title">◈ The One-Ahead Principle (Animated Loop)</div>
      <svg viewBox="0 0 640 160" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="40" width="160" height="75" rx="12" fill="#1b2336" stroke="#7c5cff" stroke-width="2"/>
        <text x="100" y="70" fill="#f0c26e" font-size="13" text-anchor="middle" font-weight="bold">1. Billet #1 (Known)</text>
        <text x="100" y="92" fill="#9aa7bd" font-size="11" text-anchor="middle">Forced or Peeked</text>
        <path d="M180 78 L235 78" stroke="#7c5cff" stroke-width="2.5" class="svg-flow"/>
        <rect x="235" y="40" width="175" height="75" rx="12" fill="#1b2336" stroke="#f0c26e" stroke-width="2"/>
        <text x="322" y="70" fill="#f3f6fc" font-size="13" text-anchor="middle" font-weight="bold">2. Hold Billet #2</text>
        <text x="322" y="92" fill="#9aa7bd" font-size="11" text-anchor="middle">Name #1 aloud, open #2!</text>
        <path d="M410 78 L465 78" stroke="#2ecc71" stroke-width="2.5" class="svg-flow"/>
        <rect x="465" y="40" width="155" height="75" rx="12" fill="rgba(46,204,113,0.15)" stroke="#2ecc71" stroke-width="2"/>
        <text x="542" y="70" fill="#2ecc71" font-size="13" text-anchor="middle" font-weight="bold">3. Reveal #2 & #3</text>
        <text x="542" y="92" fill="#f3f6fc" font-size="11" text-anchor="middle">Always 1 step ahead</text>
      </svg>
    </div>`,

  "c-05": `
    <div class="visual-stage">
      <div class="visual-title">◈ Down-the-Nose Blindfold Sightline</div>
      <svg viewBox="0 0 600 170" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="110" cy="65" r="36" fill="#1b2336" stroke="#9aa7bd" stroke-width="2"/>
        <rect x="74" y="48" width="72" height="18" rx="4" fill="#7c5cff" opacity="0.85"/>
        <text x="110" y="61" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">BLINDFOLD</text>
        <line x1="138" y1="68" x2="430" y2="138" stroke="#f0c26e" stroke-width="2.5" class="svg-flow"/>
        <text x="275" y="92" fill="#f0c26e" font-size="12" font-weight="bold">Natural Nose-Bridge Gap</text>
        <rect x="430" y="110" width="130" height="44" rx="10" fill="rgba(46,204,113,0.15)" stroke="#2ecc71" stroke-width="2"/>
        <text x="495" y="136" fill="#2ecc71" font-size="12" text-anchor="middle" font-weight="bold">Object at Chest Level</text>
      </svg>
    </div>`,

  "c-06": `
    <div class="visual-stage">
      <div class="visual-title">◈ Animated Center Tear Geometry</div>
      <svg viewBox="0 0 640 165" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="30" width="110" height="100" rx="6" fill="#1b2336" stroke="#7c5cff" stroke-width="2"/>
        <circle cx="75" cy="80" r="22" fill="none" stroke="#f0c26e" stroke-width="2" class="svg-pulse"/>
        <text x="75" y="84" fill="#f3f6fc" font-size="11" text-anchor="middle">WORD</text>
        <text x="75" y="148" fill="#9aa7bd" font-size="11" text-anchor="middle">1. Write in center</text>
        <path d="M135 80 L175 80" stroke="#7c5cff" stroke-width="2" class="svg-flow"/>
        <rect x="180" y="45" width="75" height="70" rx="6" fill="#1b2336" stroke="#f0c26e" stroke-width="2"/>
        <rect x="180" y="45" width="36" height="34" rx="4" fill="rgba(240,194,110,0.25)" stroke="#f0c26e" stroke-width="1.5"/>
        <text x="217" y="148" fill="#9aa7bd" font-size="11" text-anchor="middle">2. Fold in quarters</text>
        <path d="M262 80 L302 80" stroke="#f0c26e" stroke-width="2" class="svg-flow"/>
        <line x1="345" y1="30" x2="345" y2="128" stroke="#ff7b6b" stroke-width="2.5" class="svg-flow"/>
        <line x1="308" y1="79" x2="388" y2="79" stroke="#ff7b6b" stroke-width="2.5" class="svg-flow"/>
        <rect x="312" y="46" width="32" height="32" rx="4" fill="rgba(46,204,113,0.25)" stroke="#2ecc71" stroke-width="2" class="svg-pulse"/>
        <text x="348" y="148" fill="#9aa7bd" font-size="11" text-anchor="middle">3. Tear & keep corner</text>
        <path d="M398 80 L440 80" stroke="#2ecc71" stroke-width="2" class="svg-flow"/>
        <rect x="445" y="38" width="175" height="84" rx="10" fill="rgba(46,204,113,0.14)" stroke="#2ecc71" stroke-width="2"/>
        <text x="532" y="72" fill="#2ecc71" font-size="13" text-anchor="middle" font-weight="bold">4. Wait 20s → Peek!</text>
        <text x="532" y="96" fill="#f3f6fc" font-size="11" text-anchor="middle">Time Misdirection hides all</text>
      </svg>
    </div>`,

  "c-10": `
    <div class="visual-stage">
      <div class="visual-title">◈ Si Stebbins Stack (+3 Value, CHaSeD Suits)</div>
      <div class="card-row-anim">
        <div class="playing-card black">A ♣</div>
        <div class="card-arrow">→ +3 →</div>
        <div class="playing-card red">4 ♥</div>
        <div class="card-arrow">→ +3 →</div>
        <div class="playing-card black">7 ♠</div>
        <div class="card-arrow">→ +3 →</div>
        <div class="playing-card red">10 ♦</div>
      </div>
    </div>`,

  "c-13": `
    <div class="visual-stage">
      <div class="visual-title">◈ Tension & Silence Wave</div>
      <svg viewBox="0 0 640 120" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M 20 85 Q 90 40, 160 75 T 310 65 L 430 65 L 510 20 L 610 85" fill="none" stroke="#7c5cff" stroke-width="3" class="svg-flow"/>
        <text x="90" y="108" fill="#9aa7bd" font-size="11" text-anchor="middle">Setup</text>
        <text x="235" y="108" fill="#9aa7bd" font-size="11" text-anchor="middle">Sensory Clues</text>
        <text x="370" y="52" fill="#f0c26e" font-size="12" text-anchor="middle" font-weight="bold">3-Sec Silence</text>
        <text x="510" y="108" fill="#2ecc71" font-size="12" text-anchor="middle" font-weight="bold">CLIMAX REVEAL!</text>
      </svg>
    </div>`,

  "r-02": `
    <div class="visual-stage">
      <div class="visual-title">◈ 3-Phase Drawing Duplication Timeline</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">0:00</div><div class="v-icon">✏️</div><p>Spectator draws & folds</p></div>
        <div class="v-card"><div class="v-step">0:15</div><div class="v-icon">✂️</div><p>Center Tear / Peek</p></div>
        <div class="v-card"><div class="v-step">0:35</div><div class="v-icon">⏳</div><p>20s Time Misdirection</p></div>
        <div class="v-card v-card-glow"><div class="v-step">0:50</div><div class="v-icon">🎨</div><p>3-Stage Reveal</p></div>
      </div>
    </div>`,

  "c-03": `
    <div class="visual-stage">
      <div class="visual-title">◈ How Memory Pegs Work (Number → Sound → Picture)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">Number</div><div class="v-shape-sq">32</div><p>Pick any 2-digit number</p></div>
        <div class="v-card"><div class="v-step">Sounds</div><div class="v-shape-sq">M + N</div><p>3 = M, 2 = N</p></div>
        <div class="v-card"><div class="v-step">Picture</div><div class="v-icon">🌙</div><p><strong>M</strong>oo<strong>N</strong></p></div>
        <div class="v-card v-card-glow"><div class="v-step">Link</div><div class="v-icon">🍌</div><p>Picture a Banana on the Moon!</p></div>
      </div>
    </div>`,

  "c-07": `
    <div class="visual-stage">
      <div class="visual-title">◈ How to Reveal a Book Word (Never Just Blurt It!)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">1. Feeling</div><div class="v-icon">❄️</div><p>"I feel something cold..."</p></div>
        <div class="v-card"><div class="v-step">2. Picture</div><div class="v-icon">🏔️</div><p>"I see outdoors, maybe high up..."</p></div>
        <div class="v-card"><div class="v-step">3. Letter</div><div class="v-shape-sq">S</div><p>"Starts with a sharp S sound..."</p></div>
        <div class="v-card v-card-glow"><div class="v-step">4. Hit!</div><div class="v-icon">✨</div><p>"You're thinking of SNOW!"</p></div>
      </div>
    </div>`,

  "m-02": `
    <div class="visual-stage">
      <div class="visual-title">◈ Cold Reading Flow (Simple 3-Step Loop)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🎯</div><h5>1. Give a Wide Clue</h5><p>Say something that fits most people (a Rainbow Ruse or Warm Reading) and watch their face.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🔄</div><h5>2. Follow Their Reaction</h5><p><strong>If they nod:</strong> Go deeper.<br><strong>If they shake head:</strong> Smoothly adjust without arguing.</p></div>
      </div>
    </div>`,

  "r-01": `
    <div class="visual-stage">
      <div class="visual-title">◈ Which Hand? — 3 Clues to Watch</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-icon">🤷</div><p><strong>Shoulder:</strong> Coin side sits slightly lower or stiffer</p></div>
        <div class="v-card"><div class="v-icon">✊</div><p><strong>Grip:</strong> Empty hand is often squeezed tighter</p></div>
        <div class="v-card"><div class="v-icon">👀</div><p><strong>Eyes:</strong> Quick 0.2s glance when you ask "Ready?"</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🗣️</div><p><strong>Voice:</strong> Tiny pause before they lie</p></div>
      </div>
    </div>`,

  "f-02": `
    <div class="visual-stage">
      <div class="visual-title">◈ Baseline vs. Shift (How to Spot Tells)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">😌</div><h5>1. Neutral Baseline</h5><p>Ask easy questions ("What's your name?") to see their normal breathing, blinking & posture.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">⚡</div><h5>2. Spot the Shift</h5><p>When they hide a secret, watch for a breath pause, stiff shoulders, or eye flick.</p></div>
      </div>
    </div>`,

  "c-01": `
    <div class="visual-stage">
      <div class="visual-title">◈ Animated Swami Prediction Flow</div>
      <svg viewBox="0 0 640 165" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="38" width="135" height="82" rx="10" fill="#1b2336" stroke="#7c5cff" stroke-width="2"/>
        <text x="85" y="68" fill="#f0c26e" font-size="12" text-anchor="middle" font-weight="bold">1. Spectator Says</text>
        <text x="85" y="92" fill="#f3f6fc" font-size="16" text-anchor="middle" font-weight="bold">"732!"</text>
        <path d="M153 79 L208 79" stroke="#7c5cff" stroke-width="2.5" class="svg-flow"/>
        <rect x="208" y="32" width="195" height="94" rx="10" fill="#141a26" stroke="#f0c26e" stroke-width="2"/>
        <text x="305" y="58" fill="#f0c26e" font-size="12" text-anchor="middle" font-weight="bold">2. Card Screens Thumb</text>
        <text x="305" y="80" fill="#9aa7bd" font-size="11" text-anchor="middle">"Repeat that louder please!"</text>
        <text x="305" y="104" fill="#2ecc71" font-size="13" text-anchor="middle" font-weight="bold">✍️ Write 732 blindly</text>
        <path d="M403 79 L458 79" stroke="#2ecc71" stroke-width="2.5" class="svg-flow"/>
        <rect x="458" y="38" width="162" height="82" rx="10" fill="rgba(46,204,113,0.15)" stroke="#2ecc71" stroke-width="2" class="svg-pulse"/>
        <text x="539" y="68" fill="#2ecc71" font-size="12" text-anchor="middle" font-weight="bold">3. Spin Card Out</text>
        <text x="539" y="92" fill="#f3f6fc" font-size="12" text-anchor="middle">Exact match: 732!</text>
      </svg>
    </div>`,

  "c-02": `
    <div class="visual-stage">
      <div class="visual-title">◈ Animated Hellstromism (Muscle Reading)</div>
      <svg viewBox="0 0 640 165" class="anim-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="25" width="265" height="110" rx="12" fill="rgba(46,204,113,0.1)" stroke="#2ecc71" stroke-width="2"/>
        <text x="152" y="54" fill="#2ecc71" font-size="13" text-anchor="middle" font-weight="bold">🟢 Walking TOWARD Target</text>
        <path d="M55 92 Q 105 72, 152 92 T 250 92" fill="none" stroke="#2ecc71" stroke-width="3" class="svg-flow"/>
        <text x="152" y="120" fill="#f3f6fc" font-size="11" text-anchor="middle">Wrist feels light, loose & yielding</text>
        <rect x="355" y="25" width="265" height="110" rx="12" fill="rgba(231,76,60,0.1)" stroke="#e74c3c" stroke-width="2"/>
        <text x="487" y="54" fill="#ff7b6b" font-size="13" text-anchor="middle" font-weight="bold">🔴 Turning AWAY from Target</text>
        <path d="M390 92 L420 75 L450 108 L485 75 L520 108 L555 92" fill="none" stroke="#ff7b6b" stroke-width="3" class="svg-flow"/>
        <text x="487" y="120" fill="#f3f6fc" font-size="11" text-anchor="middle">Subtle muscle tug / stiffness → Turn!</text>
      </svg>
    </div>`,

  "c-08": `
    <div class="visual-stage">
      <div class="visual-title">◈ Two-Person Telepathy (Hidden Verbal Code)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">Phrase 1</div><div class="v-icon">⌚</div><p>"What do I have?" = <strong>Watch</strong></p></div>
        <div class="v-card"><div class="v-step">Phrase 2</div><div class="v-icon">💍</div><p>"Tell me this?" = <strong>Ring</strong></p></div>
        <div class="v-card"><div class="v-step">Phrase 3</div><div class="v-icon">🔑</div><p>"Look closely" = <strong>Keys</strong></p></div>
        <div class="v-card v-card-glow"><div class="v-step">Phrase 4</div><div class="v-icon">📱</div><p>"Focus here" = <strong>Phone</strong></p></div>
      </div>
    </div>`,

  "c-09": `
    <div class="visual-stage">
      <div class="visual-title">◈ Spirit Slates & Ideomotor Effect</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🪧</div><h5>Spirit Slate Flap</h5><p>A thin matching flap hides a chalk message, then drops flat onto the table.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">📿</div><h5>Pendulum</h5><p>Unconscious expectation moves the string in Yes/No circles without trying.</p></div>
      </div>
    </div>`,

  "c-11": `
    <div class="visual-stage">
      <div class="visual-title">◈ Stage Q&A Act Formula</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">1. Collect</div><div class="v-icon">✉️</div><p>Audience writes sealed questions</p></div>
        <div class="v-card"><div class="v-step">2. Gain</div><div class="v-icon">👁️</div><p>One-Ahead / Impression / Switch</p></div>
        <div class="v-card"><div class="v-step">3. Rephrase</div><div class="v-icon">💬</div><p>Deliver as intuition, not reading</p></div>
        <div class="v-card v-card-glow"><div class="v-step">4. Uplift</div><div class="v-icon">🌟</div><p>End on warm, positive advice</p></div>
      </div>
    </div>`,

  "c-12": `
    <div class="visual-stage">
      <div class="visual-title">◈ Headline Prediction Blueprint</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">Day 1</div><div class="v-icon">🔒</div><p>Lock chest in public</p></div>
        <div class="v-card"><div class="v-step">Day 7</div><div class="v-icon">📰</div><p>Real headline prints</p></div>
        <div class="v-card"><div class="v-step">Show</div><div class="v-icon">🎩</div><p>Load/switch while unlocking</p></div>
        <div class="v-card v-card-glow"><div class="v-step">Press</div><div class="v-icon">📸</div><p>Spectator reads exact match!</p></div>
      </div>
    </div>`,

  "m-01": `
    <div class="visual-stage">
      <div class="visual-title">◈ Banachek's Psychological Subtleties</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🗣️</div><h5>"Think" vs. "Pick"</h5><p>Saying <em>"Think of a card"</em> feels 10x more impossible than <em>"Pick a card."</em></p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🎭</div><h5>The "Almost" Miss</h5><p>Struggling on 1 letter before nailing it makes mind reading feel real.</p></div>
      </div>
    </div>`,

  "m-03": `
    <div class="visual-stage">
      <div class="visual-title">◈ Bob Cassidy's 5-Effect Show Arc</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">1. Opener</div><div class="v-icon">⚡</div><p>Fast group hit</p></div>
        <div class="v-card"><div class="v-step">2. Middle</div><div class="v-icon">🤝</div><p>Calibration / Personal</p></div>
        <div class="v-card"><div class="v-step">3. Peak</div><div class="v-icon">🎨</div><p>Drawing / Book Test</p></div>
        <div class="v-card v-card-glow"><div class="v-step">4. Closer</div><div class="v-icon">🏆</div><p>Confabulation / Q&A</p></div>
      </div>
    </div>`,

  "m-04": `
    <div class="visual-stage">
      <div class="visual-title">◈ Waking Suggestion Ladder</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">1. Test</div><div class="v-icon">🧲</div><p>Magnetic Fingers</p></div>
        <div class="v-card"><div class="v-step">2. Yes-Set</div><div class="v-icon">✅</div><p>3 easy agreements</p></div>
        <div class="v-card"><div class="v-step">3. Pace</div><div class="v-icon">🌊</div><p>Describe what's true</p></div>
        <div class="v-card v-card-glow"><div class="v-step">4. Lead</div><div class="v-icon">🎈</div><p>"Notice when it lifts"</p></div>
      </div>
    </div>`,

  "m-05": `
    <div class="visual-stage">
      <div class="visual-title">◈ Routine Design Triangle (Effect → Premise → Method)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">1. Effect</div><div class="v-icon">✨</div><p>1-sentence miracle</p></div>
        <div class="v-card"><div class="v-step">2. Premise</div><div class="v-icon">🧠</div><p>Why it works</p></div>
        <div class="v-card"><div class="v-step">3. Method</div><div class="v-icon">⚙️</div><p>Cleanest secret</p></div>
        <div class="v-card v-card-glow"><div class="v-step">4. Plan B</div><div class="v-icon">🛡️</div><p>Backup out ready</p></div>
      </div>
    </div>`,

  "r-03": `
    <div class="visual-stage">
      <div class="visual-title">◈ Living & Dead Test (5 Slips)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-icon">📄</div><p>4 clean-edge slips</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">📌</div><p>1 slip has tiny rough edge</p></div>
        <div class="v-card"><div class="v-icon">🥣</div><p>Mix all 5 in a bowl</p></div>
        <div class="v-card"><div class="v-icon">🖐️</div><p>Find the 1 slip by touch!</p></div>
      </div>
    </div>`,

  "r-04": `
    <div class="visual-stage">
      <div class="visual-title">◈ Confabulation (3 Choices → 1 Locked Prediction)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-icon">✈️</div><p>Spectator A: City</p></div>
        <div class="v-card"><div class="v-icon">⏰</div><p>Spectator B: Time</p></div>
        <div class="v-card"><div class="v-icon">💵</div><p>Spectator C: Amount</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">✉️</div><p>All 3 match sealed note!</p></div>
      </div>
    </div>`,

  "r-05": `
    <div class="visual-stage">
      <div class="visual-title">◈ Stage Chair Test (Layered Methods)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">Chair 1</div><div class="v-icon">🎯</div><p>Psychological force</p></div>
        <div class="v-card"><div class="v-step">Chair 2</div><div class="v-icon">🔀</div><p>Equivoque swap</p></div>
        <div class="v-card"><div class="v-step">Chair 3</div><div class="v-icon">🔀</div><p>Equivoque swap</p></div>
        <div class="v-card v-card-glow"><div class="v-step">Chair 4</div><div class="v-icon">✉️</div><p>Multiple-out envelope</p></div>
      </div>
    </div>`,

  "b-01": `
    <div class="visual-stage">
      <div class="visual-title">◈ Annemann's Minimalist Rule</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">✏️</div><h5>Ordinary Props</h5><p>Paper, pencils, envelopes—zero magic boxes.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">⚡</div><h5>Direct Plot</h5><p>Go straight to the mind-reading moment with zero fluff.</p></div>
      </div>
    </div>`,

  "b-02": `
    <div class="visual-stage">
      <div class="visual-title">◈ Stage Projection (Koran & Nelson)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🎤</div><h5>Mic 2–3" Below Chin</h5><p>Never block your face; repeat quiet audience answers.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🌟</div><h5>Commercial Climax</h5><p>Big visual payoff everyone in the back row can feel.</p></div>
      </div>
    </div>`,

  "b-03": `
    <div class="visual-stage">
      <div class="visual-title">◈ Kenton Knepper's Presuppositions</div>
      <div class="visual-cards-2">
        <div class="v-card v-card-dim"><div class="v-icon">❌</div><h5>Weak Phrasing</h5><p><em>"See <strong>if</strong> you can picture a number."</em></p></div>
        <div class="v-card v-card-glow"><div class="v-icon">✅</div><h5>Strong Presupposition</h5><p><em>"Notice <strong>when</strong> the number becomes clear."</em></p></div>
      </div>
    </div>`,

  "b-04": `
    <div class="visual-stage">
      <div class="visual-title">◈ Memorized Deck Power (Mnemonica)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🃏</div><h5>Know All 52 Positions</h5><p>Every card has a permanent number 1–52 in your head.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🎯</div><h5>Impossible ACAAN</h5><p>Name any card & number → cut straight to it!</p></div>
      </div>
    </div>`,

  "b-05": `
    <div class="visual-stage">
      <div class="visual-title">◈ The 1089 Math Trick (Always Lands on 1089!)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">Step 1</div><p>Pick 3 digits (e.g. <strong>521</strong>)</p></div>
        <div class="v-card"><div class="v-step">Step 2</div><p>Subtract reverse: <strong>521 - 125 = 396</strong></p></div>
        <div class="v-card"><div class="v-step">Step 3</div><p>Add reverse: <strong>396 + 693</strong></p></div>
        <div class="v-card v-card-glow"><div class="v-step">Result</div><p>Always <strong>1089</strong> (Page 108, Word 9!)</p></div>
      </div>
    </div>`,

  "b-06": `
    <div class="visual-stage">
      <div class="visual-title">◈ Logical Disconnects (Waters & Maue)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🔗</div><h5>Break the Trail</h5><p>Separate the secret action from the reveal in time & space.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">📖</div><h5>Add a Story</h5><p>Give the effect a human "why" so it feels unforgettable.</p></div>
      </div>
    </div>`,

  "b-07": `
    <div class="visual-stage">
      <div class="visual-title">◈ Magic vs. The Mentalism Meta-Illusion</div>
      <div class="visual-cards-2">
        <div class="v-card v-card-dim"><div class="v-icon">🎪</div><h5>Magician</h5><p>Performs a <strong>series of separate tricks</strong>.</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">◈</div><h5>Mentalist</h5><p>Performs <strong>ONE meta-illusion</strong>: total consistency of character & premise.</p></div>
      </div>
    </div>`,

  "t-01": `
    <div class="visual-stage">
      <div class="visual-title">◈ Psychological Card Prediction (2-Way Out)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">👸</div><h5>Left Pocket: Q ♥</h5><p>Most common picture card named</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🃏</div><h5>Right Pocket: 7 ♥</h5><p>Most common middle red card</p></div>
      </div>
    </div>`,

  "t-02": `
    <div class="visual-stage">
      <div class="visual-title">◈ Grey Elephant in Denmark (Math Chain)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-step">Step 1</div><p>1–10 × 9 → Add digits = <strong>9</strong></p></div>
        <div class="v-card"><div class="v-step">Step 2</div><p>9 - 5 = <strong>4 (Letter D)</strong></p></div>
        <div class="v-card"><div class="v-step">Step 3</div><p>D → <strong>Denmark</strong> → E</p></div>
        <div class="v-card v-card-glow"><div class="v-step">Climax</div><div class="v-icon">🐘</div><p><strong>Grey Elephant!</strong></p></div>
      </div>
    </div>`,

  "t-03": `
    <div class="visual-stage">
      <div class="visual-title">◈ Synchronicity Time Prediction</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🕰️</div><h5>1. Story of Coincidence</h5><p>Frame around Carl Jung's Synchronicity</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">✉️</div><h5>2. Locked Time Match</h5><p>Spectator's chosen time matches sealed note</p></div>
      </div>
    </div>`,

  "t-04": `
    <div class="visual-stage">
      <div class="visual-title">◈ Phantom Shoulder Tap (Dual Reality)</div>
      <div class="visual-cards-2">
        <div class="v-card"><div class="v-icon">🤫</div><h5>Volunteer Experience</h5><p>Feels a gentle tap, then hears your question later</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">👀</div><h5>Audience Sees</h5><p>You standing 10 ft away when they raise their hand!</p></div>
      </div>
    </div>`,

  "t-05": `
    <div class="visual-stage">
      <div class="visual-title">◈ 5 Story Hooks (Hook → Effect → Emotion)</div>
      <div class="visual-cards-4">
        <div class="v-card"><div class="v-icon">📱</div><p>Intuition Muscle</p></div>
        <div class="v-card"><div class="v-icon">🔍</div><p>Sherlock Baseline</p></div>
        <div class="v-card"><div class="v-icon">✉️</div><p>Unmailed Letter</p></div>
        <div class="v-card v-card-glow"><div class="v-icon">🌀</div><p>Synchronicity</p></div>
      </div>
    </div>`
};
