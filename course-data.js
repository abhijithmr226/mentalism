const COURSE_DATA = {
  sections: [
    {
      id: "foundations",
      title: "Part 1: Beginner Foundations",
      lessons: [
        {
          id: "f-01",
          title: "1. Mentalism vs. Magic & Framing",
          level: "Beginner",
          source: "Bob Cassidy (Fundamentals) • Derren Brown (Pure Effect)",
          summary: "Understand why mentalism happens in the spectator's mind, not in your hands, and how to build a believable persona.",
          blocks: [
            {
              heading: "The Core Difference",
              html: `<p>Traditional magic happens in props and sleight of hand; audiences ask <em>"How did you do that trick?"</em> Mentalism happens inside the spectator's thoughts; audiences ask <em>"How could you possibly know that?"</em></p>
              <ul>
                <li><strong>Props:</strong> Everyday objects only (pens, paper, books, envelopes, borrowed items). Avoid flashy magic boxes.</li>
                <li><strong>Pacing:</strong> Deliberate, conversational, and tense—never rushed.</li>
                <li><strong>Premise:</strong> Give a coherent explanation for why your abilities work (psychological observation, intuition, memory, or subconscious influence).</li>
              </ul>`
            },
            {
              heading: "Persona & Ethics",
              html: `<p>Your best persona is <strong>yourself turned up by 20%</strong>—calm, curious, attentive, and respectful.</p>
              <div class="callout callout-gold"><strong>Golden Ethical Rule:</strong> Never claim real supernatural powers to exploit grief, illness, or vulnerable people. Mentalism is theatrical astonishment—always leave your volunteer feeling respected and amazed.</div>`
            }
          ],
          exercise: "Write a 2-sentence introduction explaining what you do as a mentalist without using the word 'magic' or 'trick'."
        },
        {
          id: "f-02",
          title: "2. Observation, Calibration & Scripting",
          level: "Beginner",
          source: "Derren Brown (Tricks of the Mind) • Banachek",
          summary: "Learn baseline calibration, naturalness, justification, and how to script clear instructions.",
          blocks: [
            {
              heading: "Baseline & Shifts",
              html: `<p>Real reading starts with observing how someone behaves when answering neutral questions (<em>"What's your name?"</em>), then noticing subtle shifts when they focus on a secret or tell a lie:</p>
              <ul>
                <li>Breathing pauses or becomes shallower</li>
                <li>Micro-hesitation before answering</li>
                <li>Eye contact locking intensely or breaking briefly</li>
                <li>Subtle shoulder or jaw tension</li>
              </ul>`
            },
            {
              heading: "Justification & Naturalness",
              html: `<p>In mentalism, methods are hidden by <strong>boredom and logic</strong>, not speed. Every action needs a natural reason. If they write a word down, justify it: <em>"Write it down so it's committed in ink and nobody can accuse either of us of changing our minds later."</em></p>`
            }
          ],
          exercise: "Watch a 5-minute interview with the sound muted. Note 3 moments where the speaker's posture or breathing shifts."
        },
        {
          id: "f-03",
          title: "3. First Principles: Psychological Forces & Equivoque",
          level: "Beginner",
          source: "Banachek (Psychological Subtleties) • Max Maven",
          summary: "Perform your first zero-prop routines using statistical tendencies and Magician's Choice.",
          blocks: [
            {
              heading: "Psychological Forces",
              html: `<p>Use linguistic framing to make a seemingly free choice highly predictable:</p>
              <ul>
                <li><strong>1 to 10:</strong> Ask quickly for a number between 1 and 10 -> <strong>7</strong> is the most frequent response.</li>
                <li><strong>Two-digit odd number (1–50, both digits odd & different):</strong> Leaves only 8 options; <strong>37</strong> and <strong>35</strong> dominate.</li>
                <li><strong>Shape inside a shape:</strong> Triangle inside a circle (or circle inside a triangle).</li>
              </ul>
              <div class="callout">Always use psychological forces as openers or with a backup 'out'—never bet your climax on a 40% hit rate alone.</div>`
            },
            {
              heading: "Basic 3-Object Equivoque",
              html: `<p>Place 3 objects on the table: Key (A), Coin (B), Pen (C). Goal: force the Key.</p>
              <ol>
                <li>Ask: <em>"Point to any two."</em></li>
                <li>If they point to B & C: <em>"Great, we'll push those aside, leaving you with the Key."</em></li>
                <li>If they point to A & B (or A & C): <em>"Great, keep those two in play and push the third aside. Now point to one."</em> If they point to A, keep it; if B, push B aside leaving A.</li>
              </ol>`
            }
          ],
          exercise: "Script and perform a 3-object equivoque routine with a written prediction for 3 friends."
        }
      ]
    },
    {
      id: "corinda",
      title: "Part 2: Corinda's 13 Steps (Complete)",
      lessons: [
        {
          id: "c-01",
          title: "Step 1: The Swami Gimmick (Nail Writers)",
          level: "Beginner",
          source: "Corinda (Step 1, Pages 4–9 of your PDF) • Annemann",
          summary: "Master the tiny secret writing device that lets you write a prediction AFTER the spectator names their thought.",
          blocks: [
            {
              heading: "All 6 Types of Writers (From Corinda Pages 4–6)",
              html: `<p>A Swami (or Nail/Thumb Writer) is a tiny lead tip worn on your thumb or fingernail. Corinda lists 6 exact types:</p>
              <ul>
                <li><strong>A. "The" Swami Gimmick:</strong> Tiny square metal holder on the thumbnail. Smallest and least visible, but pulls off easily if your nail is short.</li>
                <li><strong>B. "C" Type (Delta Wing):</strong> The most popular model. Has two side wings that lock firmly under the thumbnail; uses thick heavy black lead with a rounded tip.</li>
                <li><strong>C. The Band Writer:</strong> A bendable metal clip around the ball of the thumb or finger—great if your nails are too short! (Can even be clipped to a toe for writing on a card inside a shoe.)</li>
                <li><strong>D. Overnail Writer:</strong> A C-type with an extra top clamp for extra grip.</li>
                <li><strong>E. Adhesive Writer ("BOON"):</strong> Invented by Eric Mason—a tiny flat disc with lead in the center that sticks straight to the thumb pad (gets firmer as you press while writing).</li>
                <li><strong>F. Thumbtip Nailwriter:</strong> A fake thumbtip with lead in the tip. Easy to put on, but you lose the natural "feel" of writing.</li>
              </ul>
              <div class="callout"><strong>3 Hardware Checks Before Performing:</strong> (1) Lead is glued tight, (2) Lead isn't too long so it won't snap, (3) Back of the tube is sealed so the lead doesn't push straight through.</div>`
            },
            {
              heading: "Getting It On/Off & The Right Card (Pages 6–8)",
              html: `<ul>
                <li><strong>Where to Hide It (Holdouts):</strong> Keep it in a trouser or jacket pocket (stick <em>both</em> thumbs in naturally), in a pencil slit/magnetic holdout, or tucked on your wristwatch strap.</li>
                <li><strong>No "Manicure" Look:</strong> You may glance briefly when putting it on, but <strong>never look at your thumb when taking it off</strong>.</li>
                <li><strong>The Secret of the Card:</strong> Use a stiff white visiting card, <strong>3½ × 2½ inches</strong> (not smaller, and thick like double cartridge paper so it doesn't bend while you write).</li>
                <li><strong>Forget It's There:</strong> Practice in front of a mirror *without* the gimmick first so your hands look 100% relaxed.</li>
              </ul>`
            },
            {
              heading: "Full Corinda Routine: The 732 Audience Prediction (Page 9)",
              html: `<ol>
                <li><strong>Setup:</strong> Put the Swami on your right thumb. Hold the card casually in your left fingertips—don't wave it around.</li>
                <li><strong>Pick a Volunteer:</strong> Point with your right hand at someone, asking them to point to any person in the room. Transfer the card to your right hand naturally as you gesture with your left.</li>
                <li><strong>Cover & Write:</strong> Hold the card against your chest/front so the card itself <strong>screens your thumb from every angle</strong>. Ask the person to call out any number loud and clear.</li>
                <li><strong>The Time-Misdirection Line:</strong> As they say their number, immediately call back: <em>"Will you repeat that a little louder please!"</em> In the 2 seconds it takes to say that line, write the number big and bold.</li>
                <li><strong>Clean Delivery:</strong> Shoot your arm out to full length and spin the card into their lap—or hand it over holding the card between thumb & 2nd finger (1st finger covering the gimmick). It reads: <em>"I predict the first number you think of will be [Number]!"</em></li>
              </ol>`
            },
            {
              heading: "Common Mistakes to Avoid",
              html: `<ul>
                <li>Writing tiny, cramped numbers that look suspiciously different from normal handwriting.</li>
                <li>Using thin, floppy paper instead of a stiff 3½ × 2½ inch card.</li>
                <li>Ditching the gimmick visibly right after writing—just rest your hand casually in your pocket.</li>
              </ul>`
            }
          ],
          exercise: "Get a stiff 3.5 x 2.5 inch card and practice writing digits 0–9 blind while looking straight ahead and saying 'Will you repeat that a little louder please?'."
        },
        {
          id: "c-02",
          title: "Step 2: Pencil, Lip, Sound, Touch & Muscle Reading",
          level: "Intermediate",
          source: "Corinda (Step 2, PDF Pages 14–28) • Hellstromism",
          summary: "Detect real physical micro-cues—from watching a pencil eraser or lips to feeling unconscious muscle tension.",
          blocks: [
            {
              heading: "1. Pencil, Lip, Sound & Touch Reading (Pages 15–25)",
              html: `<ul>
                <li><strong>Pencil Reading (p. 15):</strong> Stand a few feet away and watch the <em>top/eraser end</em> of a pencil. Curved letters/numbers (0, 3, 8, O) move smoothly; straight strokes (1, 4, 7, A, T) snap sharply.</li>
                <li><strong>Lip Reading:</strong> Watch subtle mouth shapes when a spectator whispers or mouths a word/number silently.</li>
                <li><strong>Sound Reading (p. 21):</strong> Listen to chalk on a blackboard or a pen on thick paper—3 quick strokes = 'A'/'H'/'4'; 2 taps = 'i'/'='.</li>
                <li><strong>Touch Reading (p. 24):</strong> Use tiny fingernail notches on card edges (e.g., Red/Black or Even/Odd) to identify cards purely by fingertip touch.</li>
              </ul>`
            },
            {
              heading: "2. Muscle Reading / Hellstromism (Pages 26–28)",
              html: `<ol>
                <li><strong>The Setup:</strong> Leave the room while a volunteer hides a small object (e.g., a watch or ring) anywhere in the room.</li>
                <li><strong>The Grip:</strong> Return, hold the volunteer's wrist lightly with your fingertips, and ask them to stare mentally at the object and think <em>"GO!"</em></li>
                <li><strong>Yield vs. Resistance:</strong> When you walk <em>toward</em> the object, their arm feels light and yielding. When you turn <em>away</em>, you feel a tiny tug or stiffness.</li>
                <li><strong>Non-Contact (p. 27–28):</strong> Let go of their arm and stand behind them—watch shoulder lean and breathing pauses as they mentally shout "LEFT," "RIGHT," or "STOP."</li>
              </ol>`
            }
          ],
          exercise: "Practice Muscle Reading with a partner hiding a coin in a room, and test listening to 0–9 written with a felt pen."
        },
        {
          id: "c-03",
          title: "Step 3: Mnemonics & Mental Systems",
          level: "Intermediate",
          source: "Corinda (Step 3, PDF Pages 29–41) • Feinaigle • Harry Lorayne",
          summary: "Build real superhuman memory using the Major System, 4×4 Magic Square, Knight's Tour, and Calendar Calculation.",
          blocks: [
            {
              heading: "The Major System & Feinaigle Pegs (Pages 30–32)",
              html: `<p>Convert digits 0–9 into consonant sounds (ignore vowels and H/W/Y): <strong>0=S/Z, 1=T/D, 2=N, 3=M, 4=R, 5=L, 6=J/SH/CH, 7=K/G, 8=F/V, 9=P/B</strong>.</p>
              <p><code>1=Tie, 2=Noah, 3=Ma, 4=Rye, 5=Law, 6=Shoe, 7=Key, 8=Ivy, 9=Bee, 10=Toes, 11=Tot, 12=Tin, 13=Tomb, 14=Tire, 15=Towel, 16=Dish, 17=Tack, 18=Dove, 19=Tub, 20=Nose</code></p>`
            },
            {
              heading: "Lightning Math, Magic Square & Stage Feats (Pages 33–38)",
              html: `<ul>
                <li><strong>Squaring 25–50 Shortcut (p. 33):</strong> Take <code>(N - 25)</code> for the hundreds, and <code>(50 - N)²</code> for the last two digits! Example: <code>37²</code> → 37-25 = <strong>12</strong>, 50-37 = 13 → 13² = 169 → 1200 + 169 = <strong>1369</strong>!</li>
                <li><strong>The 4×4 Magic Square (p. 34–35):</strong> Base grid (sums to 34): <code>[8,11,14,1] / [13,2,7,12] / [3,16,9,6] / [10,5,4,15]</code>. Add <code>(N - 34)</code> to cells <strong>13, 14, 15, 16</strong> to match ANY number <code>N</code>!</li>
                <li><strong>The Knight's Tour (p. 36) & Calendar Calculation (p. 37):</strong> Move a chess knight across all 64 squares blindfolded, or name the weekday of any historical date.</li>
              </ul>`
            }
          ],
          exercise: "Test the 25–50 squaring shortcut on 38² and build a Magic Square for the number 50."
        },
        {
          id: "c-04",
          title: "Step 4: Predictions",
          level: "Intermediate",
          source: "Corinda (Step 4, PDF Pages 42–62) • Annemann",
          summary: "Master Pocket Indexes, Body Indexes, Billet Knives, One-Ahead, and Chest Predictions.",
          blocks: [
            {
              heading: "Corinda's Prediction Arsenal (Pages 43–62)",
              html: `<ul>
                <li><strong>Q.5 Pocket Index & Body Index (p. 46–48, 53):</strong> Pre-arranged card or slip files in your pockets so you can pull out *any* named card/number in under 2 seconds.</li>
                <li><strong>Billet Knife & Envelope Loads (p. 45):</strong> Unloading a prediction slip from the tip of a paper knife or slit envelope as you open it.</li>
                <li><strong>One-Ahead & Multiple Outs:</strong> Stay one step ahead across 3 choices, or prepare 3–4 pocket outs.</li>
                <li><strong>Corinda's Classics (p. 56–62):</strong> <em>One Pound Note Serial Number Prediction</em> (forcing 4 numbers that add up to a bill's serial), <em>"Psi Function"</em> (blackboard prediction), and the <em>Locked Prediction Chest</em>.</li>
              </ul>`
            }
          ],
          exercise: "Design a 3-way Multiple Out prediction using three pockets or three folded slips."
        },
        {
          id: "c-05",
          title: "Step 5: Blindfolds & X-Ray Eyes",
          level: "Intermediate",
          source: "Corinda (Step 5, PDF Pages 63–80)",
          summary: "Perform Sightless Vision, Downward Glimpse + One Ahead, and blindfolded Noughts & Crosses.",
          blocks: [
            {
              heading: "Blindfolds & Sightless Vision (Pages 65–80)",
              html: `<ul>
                <li><strong>Types of Blindfolds (p. 65–68):</strong> Thin black silk (stage), thin white cloth (close-up), dough/coins + tape, and the full <em>Hood Blindfold Act</em>.</li>
                <li><strong>Downward Glimpse + One Ahead (p. 69):</strong> Look down the natural gap along the nose bridge while holding objects at chest height.</li>
                <li><strong>Marked/Notched Cards (p. 70):</strong> Tiny edge/pip marks read during the downward glimpse.</li>
                <li><strong>Noughts & Crosses Blindfolded (p. 79):</strong> Classic stage game played on a blackboard while sightless.</li>
              </ul>`
            }
          ],
          exercise: "Test a simple cloth blindfold at home to understand the exact natural angle of the down-the-nose sightline."
        },
        {
          id: "c-06",
          title: "Step 6: Billets (Center Tears, Switches & Peeks)",
          level: "Intermediate",
          source: "Corinda (Step 6, PDF Pages 81–99) • Annemann • Slydini • Eric Mason",
          summary: "The workhorse of pure mentalism: Center Tears, Annemann/Slydini/Mason Billet Switches, and Q&A peeks.",
          blocks: [
            {
              heading: "1. The Center Tear (Pages 83–88)",
              html: `<ol>
                <li>Ask them to <strong>PRINT in capital letters</strong> inside a small center circle, then fold in half and in half again (quarters).</li>
                <li>Tear vertically, then horizontally—retaining the folded center corner while dropping the rest into an ashtray or pocket.</li>
                <li>Wait 15–20 seconds (time misdirection) before peeking!</li>
              </ol>`
            },
            {
              heading: "2. Billet Switches (Pages 89–95)",
              html: `<ul>
                <li><strong>Annemann's Basic Billet Switch (p. 89):</strong> Finger-palm a dummy billet and exchange it naturally during a hand-to-hand transfer.</li>
                <li><strong>Slydini Cigarette-Style Switch (p. 90):</strong> Adapted from Slydini's Torn & Restored Cigarette for invisible table switches.</li>
                <li><strong>Eric Mason's "Drop" Switch (p. 92):</strong> Dropping a pen/clip creates natural misdirection to switch the billet as you bend down.</li>
              </ul>`
            }
          ],
          exercise: "Practice folding and tearing a 3x3 inch billet 20 times while asking them to print clearly in capital letters."
        },
        {
          id: "c-07",
          title: "Step 7: Book Tests & Fogel Interview",
          level: "Intermediate",
          source: "Corinda (Step 7, PDF Pages 100–116) • Maurice Fogel",
          summary: "Zarkamorta II, Page 72 torn-page test, Pinhole book test, The Clip Book, and Maurice Fogel's stage advice.",
          blocks: [
            {
              heading: "Corinda's Book Tests & Fogel's Advice (Pages 101–116)",
              html: `<ul>
                <li><strong>Zarkamorta II (p. 101):</strong> Corinda's full theatrical "Ceremony of Reincarnation" routine.</li>
                <li><strong>Torn Page 72 & Pinhole Book Test (p. 103–104):</strong> Forcing a single page cleanly so only one pinhole or torn page is ever used.</li>
                <li><strong>The Clip Book by Vivian St. John (p. 110):</strong> Handing a book to a spectator to open anywhere while using a subtle corner/pocket steal.</li>
                <li><strong>Interview with Maurice Fogel (p. 112–116):</strong> Dress respectably (no silly "Oriental garb"), project authority the instant you step on stage, and treat every effect seriously.</li>
              </ul>`
            }
          ],
          exercise: "Pick any novel on your shelf, memorize the first noun on page 108, and script a 3-stage sensory reveal."
        },
        {
          id: "c-08",
          title: "Step 8: Two-Person Telepathy",
          level: "Intermediate",
          source: "Corinda (Step 8, PDF Pages 117–136) • Walford Taylor",
          summary: "Walford Taylor's 'Telepathy for Two', number/alphabet/object codes, radio-mentalism, and musical/time codes.",
          blocks: [
            {
              heading: "Walford Taylor's Coding System (Pages 121–136)",
              html: `<ul>
                <li><strong>Basic Number & Alphabet Code (p. 121–123):</strong> Assign short natural words to digits 1–9 so any number, month, or letter is spoken inside a normal question.</li>
                <li><strong>Object & Brand Codes (p. 124–126):</strong> Pre-mapped lists for everyday items (Key, Wallet, Lipstick, Watch) and even pen brands (Parker, Waterman, Biro) or countries.</li>
                <li><strong>Time Codes & White Elastic Indicator (p. 131–132):</strong> Counting silent beats before speaking, or using a hidden elastic signal.</li>
                <li><strong>Radio-Mentalism & Musical Codes (p. 127, 136):</strong> Secret push-button/light cues or coding 1–100 song requests to a pianist.</li>
              </ul>`
            }
          ],
          exercise: "Design a 10-item verbal code with a partner where every question sounds completely natural."
        },
        {
          id: "c-09",
          title: "Step 9: Mediumistic Stunts (Theatrical Séance)",
          level: "Advanced",
          source: "Corinda (Step 9, PDF Pages 137–150) • Robert Nelson",
          summary: "Ectoplasm, Telekinecards ('The Third Hand'), Table Lifting, Spirit Slates, and ethical framing.",
          blocks: [
            {
              heading: "Corinda's Séance Effects (Pages 138–150)",
              html: `<ul>
                <li><strong>Ectoplasm (p. 141):</strong> A pocket handkerchief treated with luminous paint (except one corner) glows eerily in a darkened room while you are tied in a chair.</li>
                <li><strong>Telekinecards / "The Third Hand" (p. 144):</strong> Moving cards or objects on a board using a classic Spirit Cabinet concealed-thread principle.</li>
                <li><strong>Table Lifting & Spirit Slates (p. 146, 150):</strong> Using leverage, ideomotor expectation, or a loose matching slate flap.</li>
              </ul>
              <div class="callout callout-gold"><strong>Ethics Note:</strong> Perform these strictly as historical ghost-story theater or psychological demonstrations—never claim real spirit contact.</div>`
            }
          ],
          exercise: "Read about the Ideomotor Effect and test a simple pendulum held still over a drawn cross."
        },
        {
          id: "c-10",
          title: "Step 10: Card Tricks for Mentalists",
          level: "Intermediate",
          source: "Corinda (Step 10, PDF Pages 151–165) • Patrick Page • Dr. Thornton",
          summary: "Beyond the Veil, Coincimental, Out of This World, and Si Stebbins—cards framed as pure mind reading.",
          blocks: [
            {
              heading: "Corinda's Mental Card Classics (Pages 152–165)",
              html: `<ul>
                <li><strong>Rule #1 (p. 153–154):</strong> Never fan or flourish cards like a sleight-of-hand conjurer—handle them casually like test symbols.</li>
                <li><strong>Beyond the Veil by Patrick Page (p. 158):</strong> Two packs—spectator chooses one, cuts anywhere, and names the card while you match it cleanly.</li>
                <li><strong>Dr. Thornton's "Coincimental" (p. 165):</strong> Two alphabet/card decks match impossibly through subtle arrangement.</li>
                <li><strong>Out of This World & Si Stebbins (+3, CHaSeD):</strong> Spectator deals red/black cards face-down by intuition, or you glimpse the bottom card to know the top card.</li>
              </ul>`
            }
          ],
          exercise: "Drill the Si Stebbins stack (+3, CHaSeD) in the Practice Lab until you can name the next card in <2 seconds."
        },
        {
          id: "c-11",
          title: "Step 11: Question & Answer (Q&A) Readings",
          level: "Advanced",
          source: "Corinda (Step 11, PDF Pages 166–180) • Bob Cassidy • Robert Nelson",
          summary: "Perspex/waxed impression boards, legal/ethical traps, catch questions, and voice inflections.",
          blocks: [
            {
              heading: "Corinda's Stage Q&A Manual (Pages 168–180)",
              html: `<ol>
                <li><strong>Impression Boards (p. 173):</strong> Using clear Perspex/plastic boards, waxed paper, or powder to capture audience questions secretly.</li>
                <li><strong>Legal & Ethical Traps (p. 170, 174):</strong> Never give medical, legal, or financial advice, and never risk slander—keep answers warm and uplifting.</li>
                <li><strong>Voice Inflections & Catch Questions (p. 177–179):</strong> How to handle trick/catch questions calmly and use vocal tone to invite nodding confirmation.</li>
              </ol>`
            }
          ],
          exercise: "Write 5 universal, uplifting Q&A responses that blend Barnum insight with practical encouragement."
        },
        {
          id: "c-12",
          title: "Step 12: Publicity Stunts",
          level: "Advanced",
          source: "Corinda (Step 12, PDF Pages 181–193) • Maurice Fogel • Ray Haner",
          summary: "Visiting cards, Ray Haner's leaflets, Maurice Fogel's headline stunt, and Blindfold Drives.",
          blocks: [
            {
              heading: "Corinda's Publicity Blueprint (Pages 183–193)",
              html: `<ul>
                <li><strong>Visiting Cards & Leaflets (p. 186, 191):</strong> Every billet or prediction card doubles as your business card/booking tool.</li>
                <li><strong>The 4-Stage Campaign (p. 188):</strong> Get something to sell → Let them know → Sell it → Keep selling it.</li>
                <li><strong>Maurice Fogel's Headline Prediction (p. 190–192):</strong> Sealed chest/envelope locked in public a week early, loaded/switched cleanly on show night.</li>
                <li><strong>Blindfold Drives & Walks (p. 193):</strong> High-impact street publicity (requires extreme safety and permits).</li>
              </ul>`
            }
          ],
          exercise: "Outline a safe, modern 'social media headline prediction' you could lock in an envelope for a local event."
        },
        {
          id: "c-13",
          title: "Step 13: Patter & Presentation + Claude Interview",
          level: "Beginner",
          source: "Corinda (Step 13, PDF Pages 194–211) • Claude",
          summary: "Master 6 tricks perfectly, politeness, 4 types of misdirection, and Claude's stagecraft tips.",
          blocks: [
            {
              heading: "Corinda & Claude's Golden Rules (Pages 196–211)",
              html: `<ul>
                <li><strong>6 Tricks Perfectly (p. 197):</strong> <em>"It is an achievement in one life to be able to do six tricks perfectly."</em> Don't hoard 50 sloppy tricks.</li>
                <li><strong>Politeness & Etiquette (p. 198):</strong> Good manners win the audience before you do a single trick.</li>
                <li><strong>4 Ways to Misdirect (p. 205):</strong> Speech, Action, Sound, and Touch.</li>
                <li><strong>Interview with Claude (p. 207–211):</strong> Arrive center stage calmly, watch footlights/angles so you don't look distorted, and eliminate nervous habits.</li>
              </ul>`
            }
          ],
          exercise: "Record yourself performing a 2-minute script on your phone. Listen back and mark every place you rushed."
        }
      ]
    },
    {
      id: "modern",
      title: "Part 3: Modern Psychological & Master-Level",
      lessons: [
        {
          id: "m-01",
          title: "Banachek: Psychological Subtleties",
          level: "Intermediate",
          source: "Banachek (Psychological Subtleties Vol. 1–3)",
          summary: "Replace mechanical props with human psychology, dual reality, and natural memory distortion.",
          blocks: [
            {
              heading: "Exact Verbal Psychological Forces",
              html: `<ul>
                <li><strong>1–10:</strong> <em>"Quickly, name a number between 1 and 10."</em> (~35% say <strong>7</strong>).</li>
                <li><strong>1–50 Odd Digits:</strong> <em>"Think of a two-digit number between 1 and 50 where both digits are odd and different, like 13—no, don't use 13."</em> (<strong>37</strong> and <strong>35</strong> dominate).</li>
                <li><strong>Shape in a Shape:</strong> <em>"Picture a simple geometric shape, and a different simple shape inside it."</em> (<strong>Triangle inside a Circle</strong> or vice versa).</li>
                <li><strong>Playing Card:</strong> <em>"Picture a card—make it bright and vivid, not an Ace..."</em> (Queen of Hearts / 7 of Hearts / 3 of Diamonds).</li>
              </ul>`
            },
            {
              heading: "Core Subtleties",
              html: `<ul>
                <li><strong>'Think' vs 'Pick':</strong> Always say <em>"Think of a card"</em> instead of <em>"Pick a card."</em></li>
                <li><strong>Dual Reality:</strong> Volunteer experiences a constrained choice; audience perceives total freedom.</li>
                <li><strong>The 'Almost' Miss:</strong> Struggling on one letter before getting it right makes mind reading feel authentic.</li>
                <li><strong>Time Distortion:</strong> Recap the effect 30 seconds later, subtly emphasizing how fair everything was without over-claiming.</li>
              </ul>`
            }
          ],
          exercise: "Take any beginner trick you know and rewrite the script to replace 'pick' with 'imagine' or 'think of'."
        },
        {
          id: "m-02",
          title: "Ian Rowland: The Full Facts of Cold Reading",
          level: "Intermediate",
          source: "Ian Rowland (Full Facts Book of Cold Reading)",
          summary: "Master Barnum statements, Rainbow Ruses, Shotgunning, Fishing, and Warm Reading.",
          blocks: [
            {
              heading: "The Core Cold Reading Toolkit",
              html: `<ul>
                <li><strong>Rainbow Ruse:</strong> Give both a trait and its opposite (<em>"Usually practical and logical, yet with a creative side few people see"</em>).</li>
                <li><strong>Fine & Subtle Flattery:</strong> Compliment them in a way everyone wants to believe (<em>"You're someone who notices details other people walk right past"</em>).</li>
                <li><strong>Shotgunning:</strong> Offer 3–4 broad possibilities and watch which one lights up their expression.</li>
                <li><strong>Fishing & Converting:</strong> Frame guesses as impressions; if they nod, expand; if they shake their head, pivot smoothly (<em>"No, not a brother—someone who felt like an older mentor"</em>).</li>
                <li><strong>The Vanishing Negative:</strong> Ask a bold question (<em>"Do you have a scar on your left knee?"</em>). If yes -> miracle; if no -> <em>"Good, that's what I thought—it's actually on the right, or a near-miss from childhood."</em></li>
                <li><strong>Warm Reading:</strong> Shared human milestones (box of old photos, a crossroads decision, an unmailed letter/message).</li>
              </ul>`
            }
          ],
          exercise: "Write 3 Rainbow Ruses and 3 Warm Reading statements in your own conversational voice."
        },
        {
          id: "m-03",
          title: "Bob Cassidy: Fundamentals & The 22 Steps",
          level: "Advanced",
          source: "Bob Cassidy (Fundamentals • Artful Mentalism)",
          summary: "Structure a professional act, eliminate 'heat,' and handle skeptics with authority.",
          blocks: [
            {
              heading: "Cassidy's Golden Principles",
              html: `<ul>
                <li><strong>No 'Mental Magic':</strong> Don't mix card flourishes or coin vanishes with mind reading.</li>
                <li><strong>Too-Perfect Theory:</strong> If an effect is impossibly neat, audiences suspect trickery. Add realistic human struggle.</li>
                <li><strong>Handling Skeptics:</strong> Never argue or challenge a heckler. Acknowledge their skepticism warmly (<em>"I love a healthy skeptic—let's test this together"</em>) and use 100% surefire methods with them.</li>
                <li><strong>The 5-Effect Act:</strong> Opener (quick group hit) -> Calibration -> Deep Personal Piece -> High-Stakes Prediction -> Emotional Closer (e.g., Q&A or Confabulation).</li>
              </ul>`
            }
          ],
          exercise: "Map out a 15-minute 4-effect setlist with rising stakes and a consistent premise."
        },
        {
          id: "m-04",
          title: "Derren Brown & Ormond McGill: Suggestion & Hypnosis",
          level: "Advanced",
          source: "Derren Brown (Pure Effect) • Ormond McGill (New Encyclopedia of Stage Hypnotism)",
          summary: "Use waking suggestion, compliance framing, yes-sets, and pseudo-hypnosis safely.",
          blocks: [
            {
              heading: "Waking Suggestion & Compliance",
              html: `<ul>
                <li><strong>Suggestibility Tests:</strong> Magnetic Fingers & Heavy/Light Arms to spot imaginative volunteers.</li>
                <li><strong>Yes-Set:</strong> 3 undeniable agreements before your first suggestion.</li>
                <li><strong>Pacing & Leading:</strong> State what is already true (<em>"Your breathing is slowing..."</em>) before leading to what happens next (<em>"...and your hand feels lighter"</em>).</li>
                <li><strong>Presuppositions (Kenton Knepper):</strong> <em>"Notice when your hand lifts"</em> instead of <em>"See if it lifts."</em></li>
              </ul>`
            }
          ],
          exercise: "Practice the Magnetic Fingers suggestibility test with a friend using calm, vivid imagery."
        },
        {
          id: "m-05",
          title: "Max Maven, Osterlind & Jermay: Routine Architecture",
          level: "Advanced",
          source: "Max Maven (Prism) • Richard Osterlind • Luke Jermay (7 Deceptions)",
          summary: "Design original routines from Effect -> Premise -> Method, with bulletproof Plan B & Plan C outs.",
          blocks: [
            {
              heading: "Original Routine Design",
              html: `<ol>
                <li><strong>Start with the Effect:</strong> Write the one-sentence miracle you want them to tell friends tomorrow.</li>
                <li><strong>Choose the Premise:</strong> Why can you do this?</li>
                <li><strong>Select the Cleanest Method:</strong> Strip away unnecessary props and moves.</li>
                <li><strong>Build Plan A, B & C:</strong> Always have a soft pivot if a psychological force misses.</li>
              </ol>`
            }
          ],
          exercise: "Design one completely original routine using the Premise -> Method -> Effect triangle and write out Plan A and Plan B."
        }
      ]
    },
    {
      id: "routines",
      title: "Part 4: Full Step-by-Step Routines",
      lessons: [
        {
          id: "r-01",
          title: "Routine 1: Which Hand? (Multi-Phase Calibration)",
          level: "Beginner",
          source: "Banachek • Max Maven • Classic Street Mentalism",
          summary: "A zero-prop, 3-phase coin-in-hand routine combining real physical tells, psychological framing, and a clean closer.",
          blocks: [
            {
              heading: "Effect & Setup",
              html: `<p><strong>Effect:</strong> A spectator hides a coin in either hand behind their back three times; you correctly identify which hand holds it every time, building from observation to pure intuition.</p>
              <p><strong>Props:</strong> Any borrowed coin (or small ring/key).</p>`
            },
            {
              heading: "Phase-by-Phase Execution",
              html: `<ol>
                <li><strong>Phase 1 (Calibration):</strong> Ask them to hide the coin behind their back and bring both closed fists forward. Say: <em>"Don't try to trick me yet—just hold it naturally."</em> Look for:
                  <ul>
                    <li><strong>Shoulder drop:</strong> The hand holding the coin often sits slightly lower or stiffer.</li>
                    <li><strong>Knuckle tension:</strong> The empty fist is often clenched *tighter* than the coin fist (overcompensating), or vice versa.</li>
                    <li><strong>Eye glance:</strong> Watch where their eyes flick for 0.2 seconds right after you ask <em>"Are you ready?"</em></li>
                  </ul>
                </li>
                <li><strong>Phase 2 (The Reverse Psychology Tell):</strong> Ask them to switch or keep it. Say: <em>"In a moment I'm going to ask you which hand it's in—and I want you to say 'Left,' whether it's true or not."</em> Watch their micro-hesitation or vocal pitch when they say "Left."</li>
                <li><strong>Phase 3 (The Climax):</strong> Have them hold both fists out and ask them to mentally scream <em>"THIS ONE!"</em> inside their head. Wait 3 seconds in silence, then tap the back of the chosen hand.</li>
              </ol>
              <div class="script-box">"Notice how when you try to hide something, your body still votes before your mouth does."</div>`
            }
          ],
          exercise: "Perform 'Which Hand?' 10 times with friends. Keep a tally of which physical tell (shoulder, grip, eye flick, vocal hesitation) was most reliable."
        },
        {
          id: "r-02",
          title: "Routine 2: The 3-Phase Drawing Duplication",
          level: "Intermediate",
          source: "Corinda (Step 6) • Annemann • Richard Osterlind",
          summary: "A spectator draws any simple image in secret; you recreate it stroke-by-stroke on a blank card.",
          blocks: [
            {
              heading: "Setup & Props",
              html: `<p>Two blank business cards or 3x3 paper squares, and two thick black Sharpie/felt pens (thick lines are easy to peek and look bold from a distance).</p>`
            },
            {
              heading: "Step-by-Step Handling",
              html: `<ol>
                <li><strong>The Draw:</strong> Hand them one card and pen. Turn away completely: <em>"Draw something simple but recognizable—not a stick figure, something with a clear shape, like a house, a boat, or a star. Fold it in half twice so nobody can see."</em></li>
                <li><strong>The Peek (Center Tear or Switch):</strong> Take the folded card casually while handing them the second blank card: <em>"Hold this blank one between your palms."</em> Tear or open-peek their card naturally as you turn to grab a pen, or use an Acid/Window peek.</li>
                <li><strong>Time Misdirection (Crucial!):</strong> Put the torn pieces in your pocket or ashtray. Wait 20 seconds while asking them to visualize the drawing in neon lines.</li>
                <li><strong>The Reveal:</strong> Draw it in 3 stages—first a hesitant line, then ask <em>"Is there something curved or pointed near the top?"</em> (they nod), then turn your card around to match theirs!</li>
              </ol>`
            }
          ],
          exercise: "Rehearse the transition from taking their folded card to putting the pieces away while talking smoothly for 20 seconds before drawing."
        },
        {
          id: "r-03",
          title: "Routine 3: The Living & Dead Test",
          level: "Intermediate",
          source: "Theodore Annemann • Corinda (Step 6)",
          summary: "One of the most emotionally gripping routines in mentalism: identifying the single different name among five folded slips.",
          blocks: [
            {
              heading: "Effect & Method",
              html: `<p><strong>Effect:</strong> Five spectators each write a name—four write the name of someone living, and one writes the name of a person who has passed away (or a secret personal memory/fear). All five slips are mixed in a bowl. You eliminate the four living names one by one and reveal the final name.</p>
              <p><strong>Classic Method (Subtle Edge/Corner Difference):</strong> Tear 5 slips from a pad. Four slips have clean machine-cut edges on all sides (or are folded twice); the 5th slip (handed to the "Dead" writer) has one tiny torn corner, a rough edge, or is slightly wider/textured—completely invisible to the eye, unmistakable to your fingertips.</p>`
            },
            {
              heading: "Ethical Modern Framing",
              html: `<p>Instead of "Dead" (which can be heavy at casual parties), frame it as: <em>"Four people write a city they'd like to visit; one person writes a secret childhood memory/crush."</em> Same powerful method, zero emotional risk.</p>`
            }
          ],
          exercise: "Prepare 5 index cards where 1 has a subtle fingernail nick or rough edge. Practice finding it blindfolded inside a paper bag in under 3 seconds."
        },
        {
          id: "r-04",
          title: "Routine 4: Confabulation (The Locked Prediction)",
          level: "Advanced",
          source: "Alan Shaxon • Bob Cassidy • Stage Classic",
          summary: "A show-stopping closer: multiple spectators name a destination, a time, and an amount of money—all matching a prediction locked in a wallet/envelope from the start.",
          blocks: [
            {
              heading: "Structure of Confabulation",
              html: `<ol>
                <li><strong>The Setup:</strong> At the start of your show, place a sealed envelope (or zipped wallet) in full view—or hand it to an audience member to hold.</li>
                <li><strong>The Choices:</strong> Ask Spectator A for a city/country, Spectator B for a time of day, Spectator C for a random dollar amount (or companion name).</li>
                <li><strong>The Method:</strong> Combine a <strong>Swami/Pocket Writer</strong> (or off-stage assistant / subtle load into a slit envelope inside a zippered wallet) while recapping the choices on stage.</li>
                <li><strong>The Climax:</strong> Have the audience member open the envelope themselves and read aloud: <em>"At 4:15 PM, I will be flying to Tokyo with $372 in my pocket."</em></li>
              </ol>`
            }
          ],
          exercise: "Write a Confabulation template script leaving 3 blanks (Place, Time, Number) and practice recapping all 3 smoothly while keeping the audience's eyes on you."
        },
        {
          id: "r-05",
          title: "Routine 5: The Chair Test (Stage Closer)",
          level: "Advanced",
          source: "Corinda • David Berglas • Derren Brown",
          summary: "Four spectators freely choose four chairs on stage; sealed envelopes under each chair predict exactly who sits where.",
          blocks: [
            {
              heading: "Core Principles Combined",
              html: `<p>A great Chair Test looks completely impossible because it layers <strong>3 simple methods</strong>:</p>
              <ul>
                <li><strong>Chair 1:</strong> Pre-show or subtle psychological force (e.g., color/number preference).</li>
                <li><strong>Chairs 2 & 3:</strong> Equivoque / Magician's Choice on who swaps seats.</li>
                <li><strong>Chair 4:</strong> Double-sided envelope / multiple-out card, or Dual Reality phrasing (<em>"Notice the red ribbon on the envelope you chose..."</em>).</li>
              </ul>`
            }
          ],
          exercise: "Diagram a 3-chair version on paper using 1 psychological force and 1 two-person equivoque swap."
        }
      ]
    },
    {
      id: "books-deep-dive",
      title: "Part 5: Book-by-Book Deep Study Guides",
      lessons: [
        {
          id: "b-01",
          title: "Annemann: Practical Mental Magic",
          level: "Beginner",
          source: "Theodore Annemann (Practical Mental Effects / Magic)",
          summary: "Synthesizing Annemann's direct, no-fluff approach: everyday props, billet switches, and clean psychological plots.",
          blocks: [
            {
              heading: "Core Annemann Philosophy",
              html: `<p>Annemann stripped away theatrical magician fluff. His golden rule: <strong>use ordinary items</strong> (envelopes, business cards, pencils, books) and <strong>go straight to the mind-reading moment</strong>.</p>
              <ul>
                <li><strong>Billet & Pellet Switches:</strong> Switching a spectator's folded slip for a blank/dummy slip during a casual gesture (e.g., dropping it into a hat or picking up a pen).</li>
                <li><strong>Envelope Systems:</strong> Using slit envelopes, window envelopes, or double-envelopes so a prediction appears sealed before the choice is made.</li>
                <li><strong>The Telephone Test:</strong> Having a spectator call an "off-stage medium" (your partner) and using a simple verbal cue in how you greet them to transmit a chosen card or word.</li>
              </ul>`
            }
          ],
          exercise: "Practice a casual billet switch using two folded 2x2 slips while picking up a pen from the table."
        },
        {
          id: "b-02",
          title: "Al Koran & Robert Nelson: Commercial Stage Classics",
          level: "Intermediate",
          source: "Al Koran (Professional Presentations) • Robert Nelson (Encyclopedia of Mentalism)",
          summary: "Audience-tested stage and parlor classics: the Koran Medallion, 5-Star Miracle, and Nelson's Q&A mastery.",
          blocks: [
            {
              heading: "Key Contributions",
              html: `<ul>
                <li><strong>Al Koran's Commercial Structure:</strong> Every routine had a clear visual hook, strong audience participation, and a surprise climax (e.g., a spectator's freely thought-of 3-digit number engraved on a medallion worn around your neck).</li>
                <li><strong>Robert Nelson's Q&A System:</strong> Emphasized <em>showmanship over method</em>—combining sealed-envelope peeks, impression devices, and warm, uplifting cold reading to create unforgettable stage moments.</li>
                <li><strong>Handling Large Rooms:</strong> Projecting energy, repeating quiet spectator answers into the mic, and pacing reveals briskly.</li>
              </ul>`
            }
          ],
          exercise: "Script a 3-sentence introduction for a stage Q&A act that establishes warmth, mystery, and clear rules for writing questions."
        },
        {
          id: "b-03",
          title: "Kenton Knepper: Wonder Words & Linguistic Framing",
          level: "Advanced",
          source: "Kenton Knepper (Wonder Words • Thinking Through Mentalism)",
          summary: "How tiny shifts in wording reshape memory, compliance, and perceived impossibility.",
          blocks: [
            {
              heading: "Linguistic Tools",
              html: `<ul>
                <li><strong>Presuppositions:</strong> Embedded assumptions inside normal sentences (<em>"Notice <strong>when</strong> the image becomes clear"</em> vs. <em>"See <strong>if</strong> you can picture it"</em>).</li>
                <li><strong>Ambiguity & Dual Meaning:</strong> Using words that sound open-ended in the moment but narrow down in hindsight.</li>
                <li><strong>Reframing the Recap:</strong> Summarize what happened using clean, universal language so the audience remembers an even purer impossibility.</li>
              </ul>`
            }
          ],
          exercise: "Rewrite 3 instructions in your favorite routine using presuppositions ('when', 'notice how', 'as you')."
        },
        {
          id: "b-04",
          title: "Juan Tamariz & Cyclical/Memorized Deck Systems",
          level: "Intermediate",
          source: "Juan Tamariz (Mnemonica) • Si Stebbins",
          summary: "Turn an ordinary deck of cards into a precision mentalism instrument without flashy sleights.",
          blocks: [
            {
              heading: "From Cyclical Stacks to Full Memorized Decks",
              html: `<ul>
                <li><strong>Si Stebbins (+3, CHaSeD):</strong> Add 3 to the card's value (J=11, Q=12, K=13, wrap past 13) and cycle suits <strong>C</strong>lubs → <strong>H</strong>earts → <strong>S</strong>pades → <strong>D</strong>iamonds. Glimpsing the bottom card tells you the top card instantly.</li>
                <li><strong>Full Memorized Deck (Mnemonica / Aronson):</strong> Every card 1–52 has a fixed position in your memory. Allows impossible-looking ACAAN (Any Card At Any Number), estimation tricks, and naming thought-of cards from a spread.</li>
              </ul>`
            }
          ],
          exercise: "Use the Si Stebbins Card Trainer in the Practice Lab to calculate 10 consecutive cards without looking at a deck."
        },
        {
          id: "b-05",
          title: "Karl Fulves & Harry Lorayne: Mathematical & Memory Miracles",
          level: "Beginner",
          source: "Karl Fulves (Self-Working Mental Magic) • Harry Lorayne (The Memory Book)",
          summary: "Zero-sleight mathematical principles and practical memory demonstrations anyone can learn in an afternoon.",
          blocks: [
            {
              heading: "Classic Principles",
              html: `<ul>
                <li><strong>The 1089 Principle:</strong> Have someone pick any 3-digit number (first and last digits differ by at least 2), reverse it, subtract smaller from larger, then reverse and add. The result is always <strong>1089</strong>—great for a book test (page 108, word 9)!</li>
                <li><strong>Grey Elephant in Denmark:</strong> Classic mathematical chain (pick 1–10, multiply by 9, add digits, subtract 5 -> D -> Denmark -> Elephant -> Grey) framed as a rapid intuition warm-up.</li>
                <li><strong>Lorayne's Link System:</strong> Chaining 20 random audience words together with absurd, vivid mental cartoons so you recall them forward and backward.</li>
              </ul>`
            }
          ],
          exercise: "Test the 1089 principle on paper with 3 different starting numbers, then use it to force page 108, line 9 in any novel."
        },
        {
          id: "b-06",
          title: "T.A. Waters & Rick Maue: Deep Theory & Storytelling",
          level: "Advanced",
          source: "T.A. Waters (Mind, Myth & Magick) • Rick Maue (Book of Haunted Magick)",
          summary: "Elevate mechanics into unforgettable theater using emotional stakes and the Too-Perfect Theory.",
          blocks: [
            {
              heading: "Theater & Emotional Stakes",
              html: `<ul>
                <li><strong>Logical Disconnects:</strong> Separate the cause from the effect so the audience cannot trace a straight line back to the method.</li>
                <li><strong>Too-Perfect Theory:</strong> An impossibly neat outcome feels like a puzzle; a small human struggle or emotional story makes it feel real.</li>
                <li><strong>Meaningful Premises:</strong> Frame effects around memory, intuition, coincidence, or human connection rather than "watch what I can do."</li>
              </ul>`
            }
          ],
          exercise: "Take a dry number prediction and add a 30-second personal story about coincidence or intuition before the reveal."
        },
        {
          id: "b-07",
          title: "Darwin Ortiz & Henning Nelms: The Meta-Illusion & Showmanship",
          level: "Intermediate",
          source: "Darwin Ortiz (Strong Magic) • Henning Nelms (Magic and Showmanship)",
          summary: "A magician performs a series of tricks; a mentalist performs ONE meta-illusion—being genuinely able to read or influence minds.",
          blocks: [
            {
              heading: "The One Meta-Illusion",
              html: `<p>In traditional magic, each trick is its own isolated puzzle. In mentalism, <strong>your entire show is one single illusion</strong>: that you truly possess the premise you claim (intuition, observation, or psychological influence).</p>
              <ul>
                <li><strong>No Flashy Distractions:</strong> You can't hide behind sight gags or flashy props. It's just you, a pen/paper, and your voice—so <em>you'd better have something interesting to say</em>.</li>
                <li><strong>Consistency of Character (Nelms):</strong> Every word, gesture, and prop must match your stated character. One "trick" moment breaks credibility for the whole set.</li>
                <li><strong>Strong Magic (Ortiz):</strong> Eliminate unnecessary moves, build emotional hooks, and structure reveals so the audience experiences astonishment rather than a puzzle.</li>
              </ul>`
            }
          ],
          exercise: "Write down your single 'Meta-Illusion' premise in 1 sentence, then check every routine in your set to ensure nothing contradicts it."
        }
      ]
    },
    {
      id: "bonus-tricks",
      title: "Part 6: Bonus Tricks, Stories & Patter",
      lessons: [
        {
          id: "t-01",
          title: "Trick: The Psychological Card Prediction (No Gimmicks)",
          level: "Beginner",
          source: "Classic Psychological Mentalism",
          summary: "Predict a spectator's thought-of card using a layered verbal frame and a 2-way out—with an ordinary deck.",
          blocks: [
            {
              heading: "How It Works",
              html: `<ol>
                <li><strong>The Setup:</strong> Place two cards in separate pockets before you start: <strong>Queen of Hearts</strong> (left pocket) and <strong>7 of Hearts</strong> (right pocket), or write both on opposite sides of a folded card.</li>
                <li><strong>The Patter:</strong> <em>"Picture a playing card—make it bright and vivid, not an Ace or a King, something right in the middle or a picture card..."</em></li>
                <li><strong>The Reveal:</strong> If they say Queen of Hearts or 7 of Hearts, pull out the exact matching pocket! If they name another card, smoothly say: <em>"Interesting—close! Let's actually use the deck to lock onto that exact thought..."</em> and transition into a Si Stebbins or key-card reveal.</li>
              </ol>`
            }
          ],
          exercise: "Practice the 2-sentence verbal card frame on 5 friends and track how often they pick Queen of Hearts, 7 of Hearts, or 3 of Diamonds."
        },
        {
          id: "t-02",
          title: "Trick: Grey Elephant in Denmark (Full Script + Outs)",
          level: "Beginner",
          source: "Classic Mathematical Warm-Up",
          summary: "A fun 60-second group opener that turns simple math into a mind-blowing animal & country reveal.",
          blocks: [
            {
              heading: "Step-by-Step Script",
              html: `<ol>
                <li><em>"Think of a number from 1 to 10. Multiply it by 9."</em></li>
                <li><em>"If you got a 2-digit number, add the two digits together (e.g. 18 → 1+8 = 9)."</em> (Always equals <strong>9</strong>!)</li>
                <li><em>"Subtract 5."</em> (Always equals <strong>4</strong>!)</li>
                <li><em>"Turn that number into a letter: 1=A, 2=B, 3=C, 4=D..."</em> (Always <strong>D</strong>!)</li>
                <li><em>"Think of a country starting with that letter. Take the LAST letter of that country (Denmark → K) and think of a large animal starting with K... wait, no, second letter E → Elephant! Think of its color."</em></li>
                <li><strong>Climax:</strong> <em>"There are no grey elephants in Denmark!"</em></li>
              </ol>
              <div class="callout"><strong>Pro Tip:</strong> If someone picks Dominican Republic or Kangaroo, smile and say: <em>"You're the one creative rebel in the room—I love it!"</em></div>`
            }
          ],
          exercise: "Perform this as a 60-second icebreaker for a group of 3+ people."
        },
        {
          id: "t-03",
          title: "Trick: Synchronicity Time Prediction",
          level: "Intermediate",
          source: "Classic Parlor Mentalism",
          summary: "A spectator sets a hidden time on an analog watch or drawn clock—matching your prediction sealed in an envelope.",
          blocks: [
            {
              heading: "Story & Method",
              html: `<p><strong>The Story:</strong> Tell a brief story about Carl Jung's idea of <em>Synchronicity</em>—meaningful coincidences where two people's minds align on the exact same moment.</p>
              <p><strong>Simple Method:</strong> Use a <strong>Swami/Thumb Writer</strong> or a <strong>One-Ahead / Equivoque Clock</strong> (ask them to pick a quarter of the day, then an hour, then a minute in 15-minute blocks) while your sealed card sits on the table.</p>`
            }
          ],
          exercise: "Write a 20-second intro story about 'coincidence and timing' to use before any time or number prediction."
        },
        {
          id: "t-04",
          title: "Trick: The Phantom Shoulder Tap (PK Touches Concept)",
          level: "Advanced",
          source: "Banachek • Luke Jermay",
          summary: "A seated volunteer with eyes closed feels a gentle tap on their shoulder while you stand across the room.",
          blocks: [
            {
              heading: "Psychological & Physical Principle",
              html: `<p>One of the strongest illusions in parlor/stage mentalism. The secret relies on <strong>Dual Reality & Time Displacement</strong>:</p>
              <ul>
                <li>You quietly tap the volunteer's shoulder while standing behind them <em>before</em> walking across the room, framing the question so they raise their hand only when asked <em>"Did you feel something just now?"</em></li>
                <li>The audience sees you standing 10 feet away when the volunteer confirms they felt the tap!</li>
              </ul>
              <div class="callout callout-gold"><strong>Safety & Respect:</strong> Always ask permission before touching someone's shoulder and keep the touch light and respectful.</div>`
            }
          ],
          exercise: "Study how Dual Reality makes the audience's timeline differ from the volunteer's experience."
        },
        {
          id: "t-05",
          title: "5 Ready-to-Use Mentalism Stories & Openers",
          level: "Beginner",
          source: "Bob Cassidy • Derren Brown • Storytelling Tradition",
          summary: "Turn simple tricks into unforgettable theater with 5 short, natural stories you can drop into any set.",
          blocks: [
            {
              heading: "The 5 Stories",
              html: `<ul>
                <li><strong>1. The Intuition Muscle:</strong> <em>"Have you ever checked your phone 2 seconds before someone texted you? Intuition isn't magic—it's a muscle we all have and rarely train."</em> (Great opener for <em>Which Hand?</em>)</li>
                <li><strong>2. The Sherlock Baseline:</strong> <em>"People think mind readers look for secret tells, but really we just watch what changes when you try to hide something."</em> (Great for <em>Lie Detection</em>)</li>
                <li><strong>3. The Unmailed Letter:</strong> <em>"Everyone carries one memory or thought they've never said out loud..."</em> (Great for <em>Living & Dead</em> or <em>Billet Peek</em>)</li>
                <li><strong>4. Synchronicity:</strong> <em>"Carl Jung wrote about moments where two strangers think of the exact same song at the exact same second..."</em> (Great for <em>Drawing Duplication</em>)</li>
                <li><strong>5. The Childhood Memory:</strong> <em>"Our earliest memories aren't stored in words—they're stored in pictures, colors, and feelings."</em> (Great for <em>Book Tests</em>)</li>
              </ul>`
            }
          ],
          exercise: "Pick 2 stories above and practice saying them out loud in your own natural words before starting a routine."
        }
      ]
    }
  ],

  studyPlan: [
    { week: 1, title: "Mindset, Persona & Observation", goal: "Read Part 1 (Lessons 1–2). Practice baseline observation and perform 'Which Hand?' 5 times." },
    { week: 2, title: "Equivoque & Framing", goal: "Master 3-Object Equivoque using the Practice Lab Simulator. Perform it for 3 friends." },
    { week: 3, title: "Corinda Step 13 & Step 1 (Patter & Swami)", goal: "Study pacing/silence and practice blind 0–9 digit writing with a pencil/nail writer." },
    { week: 4, title: "Corinda Step 6 (Billets & Center Tear)", goal: "Practice folding and tearing 3x3 billets while maintaining eye contact + 20s time misdirection." },
    { week: 5, title: "3-Phase Drawing Duplication", goal: "Combine Center Tear + Time Misdirection + 3-stage sensory reveal into one smooth routine." },
    { week: 6, title: "Corinda Step 3 (Major System Memory)", goal: "Train 0–9 Major System consonants in the Practice Lab and build a 20-spot Memory Palace." },
    { week: 7, title: "Corinda Step 7 (Book Tests)", goal: "Practice the 1089 book test and a simple page force on any borrowed novel." },
    { week: 8, title: "Banachek & Psychological Subtleties", goal: "Rewrite your 3 favorite scripts to remove 'pick' and add realistic 'almost' misses." },
    { week: 9, title: "Ian Rowland (Cold Reading)", goal: "Use the Cold Reading Generator to practice 5 Rainbow Ruses and smooth hit/miss conversions." },
    { week: 10, title: "Corinda Step 10 (Si Stebbins & Mental Cards)", goal: "Master the Si Stebbins formula in the Practice Lab and perform a thought-of-card reveal." },
    { week: 11, title: "Bob Cassidy & Act Structure", goal: "Build a cohesive 15-minute 4-effect setlist (Opener -> Calibration -> Personal -> Closer)." },
    { week: 12, title: "Stage Closer & Full Review", goal: "Script a Confabulation or Living & Dead Test, take the Practice Quiz, and perform your full set." }
  ],

  glossary: [
    { term: "ACAAN", def: "Any Card At Any Number — a spectator names any card and any number 1–52, and the card is found at that exact position." },
    { term: "Barnum / Forer Effect", def: "The psychological tendency for people to believe vague, general personality descriptions apply specifically to them." },
    { term: "Billet", def: "A small slip of paper (business card, sticky note, or torn square) on which a spectator writes a secret thought." },
    { term: "Boon Writer", def: "A tiny thumb-tip writing gimmick held by flesh or adhesive wax, used to secretly write predictions after a choice is made." },
    { term: "Center Tear", def: "A classic billet technique where a folded slip is torn into pieces while secretly retaining and peeking the center containing the written word." },
    { term: "Cold Reading", def: "Making accurate-sounding statements about a stranger using universal human psychology, observation, and conversational feedback." },
    { term: "Confabulation", def: "A stage closer where multiple random audience choices (place, time, number) all match a prediction sealed from the start of the show." },
    { term: "Dual Reality", def: "A framing technique where the volunteer on stage experiences one version of events while the audience perceives a far more impossible version." },
    { term: "Equivoque", def: "Also called 'Magician's Choice' — guiding a spectator through seemingly free choices so they always land on your predetermined outcome." },
    { term: "Fishing", def: "Probing gently with open-ended impressions ('I sense a J name or a connection to water...') and expanding on whatever the spectator confirms." },
    { term: "Heat", def: "Audience suspicion directed at a prop, move, or moment. Good mentalism eliminates heat before it starts." },
    { term: "Hellstromism", def: "Contact Mind Reading (Muscle Reading) — locating a hidden object by lightly holding a spectator's wrist and feeling unconscious muscle tension." },
    { term: "Ideomotor Effect", def: "Unconscious micro-movements of muscles caused by thought or expectation (drives pendulums, muscle reading, and table tipping)." },
    { term: "Impression Pad", def: "A pad of paper containing hidden carbon/pressure-sensitive material that captures what a spectator writes after they tear off the top sheet." },
    { term: "Living & Dead Test", def: "A classic routine where one 'different' slip of paper (e.g., a deceased person's name) is identified among several others." },
    { term: "Major System", def: "A phonetic memory system converting digits 0–9 into consonant sounds to build vivid, memorable Peg Words." },
    { term: "Memory Palace", def: "Also called Method of Loci — memorizing lists or decks by placing absurd visual images along a familiar physical route." },
    { term: "One-Ahead Principle", def: "Knowing item #1 in advance, pretending to read #2 while naming #1, then opening #2 to learn it for #3." },
    { term: "Out (Multiple Outs)", def: "A pre-planned contingency or alternate reveal so you still succeed no matter what choice the spectator makes." },
    { term: "Pacing & Leading", def: "Stating undeniable current truths ('Your breathing is slowing...') before introducing a suggestion ('...and your hand feels heavier')." },
    { term: "Pencil Reading", def: "Determining what a spectator wrote or drew by watching the top of the pen/pencil or listening to the strokes." },
    { term: "Pre-Show", def: "Gathering information or setting up a volunteer quietly before the main show begins." },
    { term: "Rainbow Ruse", def: "A cold reading statement that attributes both a trait and its opposite to the same person ('Usually logical, yet deeply creative')." },
    { term: "Shotgunning", def: "Offering a broad statement with 3–4 hooks and watching the spectator's face to see which hook lands." },
    { term: "Si Stebbins Stack", def: "A classic cyclical 52-card stack (+3 value, CHaSeD suit order) allowing instant knowledge of any card." },
    { term: "Swami Gimmick", def: "A tiny lead/grease-pencil tip worn under the fingernail or on the thumb for secret writing." },
    { term: "Time Misdirection", def: "Separating a secret move (like a peek) from the reveal by 15–30+ seconds so the audience forgets you ever touched the prop." },
    { term: "Too-Perfect Theory", def: "Bob Cassidy / Rick Maue's principle that an impossibly clean effect invites reverse-engineering; slight human struggle makes it believable." },
    { term: "Warm Reading", def: "Using universal shared human experiences (childhood scars, boxes of old photos) that apply to almost everyone." },
    { term: "Yes-Set", def: "Getting 3 small, undeniable agreements in a row before delivering a psychological suggestion." }
  ],

  books: [
    { title: "13 Steps to Mentalism", author: "Tony Corinda", level: "Beginner", focus: "The complete encyclopedia: Swami, Muscle Reading, Mnemonics, Predictions, Blindfolds, Billets, Book Tests, 2-Person, Séance, Cards, Q&A, Publicity, Patter." },
    { title: "Practical Mental Magic / Effects", author: "Theodore Annemann", level: "Beginner", focus: "Over 200 direct, practical routines using paper, pencils, books, and envelopes." },
    { title: "Fundamentals of Professional Mentalism", author: "Bob Cassidy", level: "Beginner", focus: "Persona, act structure, ethics, and the 22 Steps to Mentalism." },
    { title: "Psychological Subtleties (Vols. 1–3)", author: "Banachek", level: "Intermediate", focus: "Verbal forces, dual reality, outs, and masking methods with natural human behavior." },
    { title: "The Full Facts Book of Cold Reading", author: "Ian Rowland", level: "Intermediate", focus: "Deconstructs 38 cold reading techniques, Barnum statements, and linguistic tools." },
    { title: "The Memory Book", author: "Harry Lorayne", level: "Beginner", focus: "Master the Major System, Peg Lists, and Memory Palaces for real-world memory stunts." },
    { title: "Pure Effect", author: "Derren Brown", level: "Advanced", focus: "Theatrical framing, direct mind reading, and blending psychology with classic methods." },
    { title: "Tricks of the Mind", author: "Derren Brown", level: "Intermediate", focus: "Mnemonics, suggestion, hypnosis, NLP framing, and cognitive illusions." },
    { title: "Wonder Words", author: "Kenton Knepper", level: "Advanced", focus: "Linguistic framing, presuppositions, and subtle verbal suggestion." },
    { title: "Prism (The Color Series)", author: "Max Maven", level: "Advanced", focus: "Minimalist, tightly scripted, clever psychological routines." },
    { title: "Mind Mysteries / Making Real Magic", author: "Richard Osterlind", level: "Intermediate", focus: "Commercial, audience-tested mentalism handlings and center tears." },
    { title: "7 Deceptions / Building Blocks", author: "Luke Jermay", level: "Advanced", focus: "Touch, suggestion, and unconventional psychological framing." },
    { title: "The Artful Mentalism of Bob Cassidy", author: "Bob Cassidy", level: "Advanced", focus: "Deep theory on Q&A, billets, and theatrical believability." },
    { title: "The New Encyclopedia of Stage Hypnotism", author: "Ormond McGill", level: "Advanced", focus: "Classic stage hypnosis, suggestibility tests, inductions, and safety." },
    { title: "Mnemonica", author: "Juan Tamariz", level: "Advanced", focus: "The gold-standard memorized deck system for ACAAN and card mentalism." },
    { title: "The Encyclopedia of Mentalism", author: "Robert Nelson", level: "Intermediate", focus: "Q&A acts, sealed readings, publicity stunts, and classic stage mentalism." },
    { title: "Professional Presentations", author: "Al Koran", level: "Intermediate", focus: "Strong commercial routines including the Koran Medallion and Gold Medallion." },
    { title: "Mind, Myth & Magick", author: "T.A. Waters", level: "Advanced", focus: "A massive encyclopedic collection of original mentalism methods and concepts." },
    { title: "Thinking Through Mentalism", author: "Kenton Knepper & S. Seguin", level: "Intermediate", focus: "Psychological framing and turning simple principles into organic miracles." },
    { title: "Self-Working Mental Magic", author: "Karl Fulves", level: "Beginner", focus: "Accessible, zero-sleight mathematical and psychological mentalism effects." },
    { title: "Book of Haunted Magick", author: "Rick Maue", level: "Advanced", focus: "The Too-Perfect Theory, dark storytelling, and theatrical framing." },
    { title: "Strong Magic", author: "Darwin Ortiz", level: "Intermediate", focus: "The bible of showmanship, impact, conviction, and turning tricks into unforgettable theater." },
    { title: "Magic and Showmanship", author: "Henning Nelms", level: "Intermediate", focus: "Classic theatrical handbook on character consistency, meaning, and commanding a room." }
  ],

  quiz: [
    {
      q: "In Corinda's 13 Steps, what is Step 1?",
      options: ["Billets", "The Swami Gimmick (Nail Writers)", "Book Tests", "Cold Reading"],
      answer: 1,
      explain: "Step 1 of Corinda's 13 Steps to Mentalism covers The Swami Gimmick (Nail/Thumb Writers)."
    },
    {
      q: "Why should mentalists avoid saying 'Look, this is a completely normal pad of paper!'?",
      options: ["It wastes time", "It draws suspicion ('heat') to props that should feel boring and ordinary", "It violates copyright", "It ruins the Swami lead"],
      answer: 1,
      explain: "Over-proving fairness creates suspicion. Treat props casually so the audience assumes they are ordinary."
    },
    {
      q: "What is a 'Rainbow Ruse' in Ian Rowland's cold reading system?",
      options: ["Using colored envelopes", "Attributing both a personality trait and its opposite to the same person", "Reading someone's aura", "A card force"],
      answer: 1,
      explain: "A Rainbow Ruse pairs a trait with its opposite (e.g., 'usually logical, yet deeply creative'), making it resonate with almost anyone."
    },
    {
      q: "In Banachek's Psychological Subtleties, which phrasing sounds fairer to an audience?",
      options: ["'Pick a card'", "'Take a card'", "'Think of a card'", "'Select one card'"],
      answer: 2,
      explain: "'Think of a card' frames the experience as pure mind reading rather than a physical card trick."
    },
    {
      q: "What is the 'One-Ahead Principle'?",
      options: ["Memorizing 52 cards", "Knowing item #1, pretending to read #2 while naming #1, then peeking #2 for #3", "Using two Swami gimmicks", "Asking 3 yes-questions"],
      answer: 1,
      explain: "One-Ahead lets you stay one step ahead of the audience across multiple billets or predictions."
    },
    {
      q: "In the Major Memory System, which consonant sounds represent the digit 3?",
      options: ["S / Z", "T / D", "M", "R"],
      answer: 2,
      explain: "In the Major System, 3 = M (think of the 3 downstrokes in the letter M)."
    },
    {
      q: "What is 'Dual Reality' in mentalism?",
      options: ["Using two books", "The volunteer experiences one version of events while the audience perceives a more impossible version", "Two-person telepathy", "Performing on TV and stage"],
      answer: 1,
      explain: "Dual Reality creates a gap between what the volunteer actually did/saw and what the wider audience believes happened."
    },
    {
      q: "When should you reveal a word after peeking a Center Tear?",
      options: ["Immediately", "After 15–30 seconds of time misdirection and sensory buildup", "Before they write it", "Only at the end of the show"],
      answer: 1,
      explain: "Time misdirection separates the secret action from the reveal so the audience forgets you ever touched the paper."
    },
    {
      q: "What is the 'Too-Perfect Theory' championed by Bob Cassidy and Rick Maue?",
      options: ["Always use 100% memorized decks", "If an effect is impossibly neat, smart audiences reverse-engineer it; slight human struggle feels more real", "Never rehearse too much", "Always use 3 envelopes"],
      answer: 1,
      explain: "Adding a tiny, realistic moment of struggle or an 'almost' miss makes mind reading feel authentic rather than mechanical."
    },
    {
      q: "In Two-Person Telepathy (Corinda Step 8), how are objects typically transmitted?",
      options: ["Bluetooth earpieces only", "Verbal trigger codes, timing/pause beats, and subtle physical cues", "Morse code on a drum", "Swami writers"],
      answer: 1,
      explain: "Classic two-person telepathy uses natural conversational trigger words, pause timing, and subtle cues."
    },
    {
      q: "What is a 'Yes-Set' in suggestion and influence?",
      options: ["Saying 'yes' 10 times fast", "Getting 3 small, undeniable agreements in a row before delivering a suggestion", "A card stack", "A type of billet fold"],
      answer: 1,
      explain: "A Yes-Set builds momentum and compliance before you introduce your main suggestion."
    },
    {
      q: "In 'Which Hand?' (Coin-in-Hand), why might the EMPTY fist be clenched tighter?",
      options: ["The spectator is tired", "People often overcompensate by tensing the empty hand to 'hide' nothing", "It's a Swami trick", "Gravity"],
      answer: 1,
      explain: "Overcompensation is a classic tell—observing baseline vs. shift reveals which hand is acting naturally vs. forcefully."
    },
    {
      q: "What is 'Confabulation' in stage mentalism?",
      options: ["A cold reading miss", "A closer where multiple audience choices (place, time, number) match a prediction sealed from the start", "A book test", "A blindfold drive"],
      answer: 1,
      explain: "Confabulation combines multiple free-sounding audience choices into one locked-in final prediction."
    }
  ],

  benefits: {
    "f-01": {
      performable: ["Frame any simple effect as genuine psychological intuition rather than a 'magic trick'", "Deliver a confident 30-second opener introducing your mentalist persona"],
      skills: ["Presence & vocal authority", "Audience framing", "Ethical boundaries"],
      checks: ["Can explain what you do without saying 'magic' or 'trick'", "Have a consistent persona (e.g., observer, intuitionist)"]
    },
    "f-02": {
      performable: ["Spot baseline shifts during casual conversation", "Justify writing thoughts down without arousing suspicion"],
      skills: ["Active observation", "Emotional calibration", "Naturalness under pressure"],
      checks: ["Can run a 30-second neutral baseline conversation", "Can give a logical reason for every prop used"]
    },
    "f-03": {
      performable: ["Perform the 1–10 & 1–50 psychological number forces", "Execute a clean 3-object Equivoque prediction with zero props"],
      skills: ["Statistical intuition", "Fluid verbal steering", "Handling unexpected choices calmly"],
      checks: ["Can complete 3-object Equivoque without hesitating on any branch", "Have a backup 'out' if a psychological force misses"]
    },
    "c-01": {
      performable: ["Perform the Sealed Number Prediction using a Swami/Thumb Writer", "Secretly record any named 2-digit number after it is spoken"],
      skills: ["Blind motor control", "Eye-contact misdirection", "Time misdirection"],
      checks: ["Can write digits 0–9 blind legibly", "Never glance down at your hands while writing"]
    },
    "c-02": {
      performable: ["Find a hidden object in a room using Hellstromism (Muscle Reading)", "Read curved vs. straight strokes via Pencil Reading"],
      skills: ["Tactile sensitivity", "Micro-cue detection", "Calm physical leadership"],
      checks: ["Can feel yield vs. resistance in a partner's wrist", "Can locate a hidden coin in under 2 minutes"]
    },
    "c-03": {
      performable: ["Memorize and recall a 20-item audience list forward, backward, and by number", "Convert any 2-digit number into a vivid mental Peg image"],
      skills: ["Rapid phonetic encoding", "Visual memory", "Mental organization"],
      checks: ["Know 0–9 Major System consonants cold", "Can recall 20 random items by exact position"]
    },
    "c-04": {
      performable: ["Perform a sealed prediction held by a spectator from the start", "Run a 3-item One-Ahead routine or 3-way Multiple Out"],
      skills: ["Structural planning", "Ahead-of-the-audience thinking", "Suspense building"],
      checks: ["Can manage One-Ahead without mixing up items #1 and #2", "Keep predictions in spectator's hands before reveal"]
    },
    "c-05": {
      performable: ["Identify borrowed objects or colors while wearing a double blindfold", "Perform sightless vision demonstrations"],
      skills: ["Angle & posture control", "Physical composure", "Theatrical focus"],
      checks: ["Can read a card held at waist/chest height naturally", "Apply tape/blindfold smoothly without fidgeting"]
    },
    "c-06": {
      performable: ["Duplicate any thought-of word or drawing using the Center Tear", "Switch a spectator's folded billet cleanly"],
      skills: ["Invisible billet handling", "Conversation while tearing", "Delayed reveal pacing"],
      checks: ["Can tear a 3x3 billet while maintaining eye contact", "Always wait 15–30 seconds before revealing"]
    },
    "c-07": {
      performable: ["Reveal a freely chosen word from an ordinary novel or borrowed book", "Perform the Hoy Book Test or 1089 Book Test"],
      skills: ["Sensory reveal layering", "Page-force control", "Improvisational recovery"],
      checks: ["Describe image/emotion before naming the word", "Can execute a clean page force or peek"]
    },
    "c-08": {
      performable: ["Transmit 10+ everyday objects and numbers silently with a partner", "Run a blindfolded stage telepathy segment"],
      skills: ["Partner synchronization", "Natural verbal coding", "Timing & rhythm"],
      checks: ["Trigger phrases sound completely conversational", "Can handle a deliberate 'miss' and recover smoothly"]
    },
    "c-09": {
      performable: ["Perform an atmospheric pendulum/ideomotor demonstration", "Stage a theatrical Spirit Slate message reveal"],
      skills: ["Storytelling atmosphere", "Ideomotor control", "Ethical framing"],
      checks: ["Frame clearly as historical theater/psychology", "Pendulum moves smoothly via unconscious expectation"]
    },
    "c-10": {
      performable: ["Name a thought-of card using the Si Stebbins stack", "Perform a clean mental ACAAN or psychological card force"],
      skills: ["Rapid modulo arithmetic", "Casual card handling", "Eliminating 'magician' tells"],
      checks: ["Can calculate the next Si Stebbins card in <2 seconds", "Handle cards casually without flashy flourishes"]
    },
    "c-11": {
      performable: ["Deliver a 5–10 minute stage Q&A reading for multiple audience members", "Blend One-Ahead/peeks with warm cold reading"],
      skills: ["Stage pacing", "Emotional warmth", "Rephrasing questions into impressions"],
      checks: ["Never read a spectator's question word-for-word", "Balance humor with meaningful moments"]
    },
    "c-12": {
      performable: ["Design a locked-chest or social-media headline prediction event", "Pitch and structure a media-ready publicity stunt"],
      skills: ["Event & media planning", "Long-range misdirection", "Safety & risk management"],
      checks: ["Prediction container stays visibly sealed until reveal", "Zero legal or physical safety hazards"]
    },
    "c-13": {
      performable: ["Turn any simple method into a dramatic 3-minute theater piece", "Command silence before every climax"],
      skills: ["Vocal dynamics", "Strategic pausing", "Volunteer care"],
      checks: ["Pause 2–3 seconds before naming the final hit", "Never over-explain fairness"]
    },
    "m-01": {
      performable: ["Execute verbal forces, Dual Reality framing, and realistic 'almost' misses", "Recap routines so audiences remember an even cleaner miracle"],
      skills: ["Memory distortion framing", "Subtle language control", "Organic acting"],
      checks: ["Replaced 'pick' with 'think of/imagine'", "Use deliberate hesitation on 1 letter/digit for realism"]
    },
    "m-02": {
      performable: ["Deliver a 3-minute personality reading using Rainbow Ruses & Warm Reading", "Convert misses into hits smoothly via Fishing & Vanishing Negatives"],
      skills: ["Conversational empathy", "Real-time facial cue reading", "Graceful pivoting"],
      checks: ["Can deliver 3 Rainbow Ruses naturally", "Never panic or argue if a spectator shakes their head"]
    },
    "m-03": {
      performable: ["Structure a complete 15-minute 5-effect professional act", "De-escalate skeptics and eliminate 'heat'"],
      skills: ["Setlist architecture", "Audience authority", "Too-Perfect Theory awareness"],
      checks: ["Opener -> Calibration -> Personal -> Prediction -> Closer flow", "Zero 'mental magic' props in the set"]
    },
    "m-04": {
      performable: ["Run Magnetic Fingers & Heavy/Light Arms suggestibility tests", "Use Yes-Sets, Pacing & Leading, and Presuppositions"],
      skills: ["Calming vocal cadence", "Compliance building", "Safe suggestion removal"],
      checks: ["Spot responsive volunteers in 30 seconds", "Always remove all suggestions cleanly at the end"]
    },
    "m-05": {
      performable: ["Invent an original routine from Effect -> Premise -> Method", "Build Plan A, Plan B, and Plan C outs into every piece"],
      skills: ["Creative routine design", "Risk-proofing", "Self-critique"],
      checks: ["Can describe the routine's effect in one clean sentence", "Have a working Plan B if Plan A misses"]
    },
    "r-01": {
      performable: ["Perform 'Which Hand?' anywhere with any borrowed coin", "Read shoulder, grip, eye-flick, and reverse-psychology tells"],
      skills: ["Live physical calibration", "Silence & tension", "Zero-prop confidence"],
      checks: ["Completed 10 live trials and logged your best tell", "Can run all 3 phases smoothly"]
    },
    "r-02": {
      performable: ["Perform a complete 3-Phase Drawing Duplication close-up or on stage", "Draw a spectator's secret sketch stroke-by-stroke"],
      skills: ["Peek-to-reveal time misdirection", "Progressive artistic reveal", "Audience engagement"],
      checks: ["20+ seconds between peek and drawing", "Reveal in 3 progressive stages"]
    },
    "r-03": {
      performable: ["Perform the classic Living & Dead Test with 5 spectators", "Identify the single 'different' billet blindfolded or by touch"],
      skills: ["Tactile edge detection", "Emotional storytelling", "Ethical adaptation"],
      checks: ["Can locate the marked slip in <3 seconds by touch", "Framed respectfully for the audience"]
    },
    "r-04": {
      performable: ["Perform Confabulation as a high-stakes stage/parlor closer", "Combine 3 random audience choices into one locked prediction"],
      skills: ["Multi-spectator management", "Recap control", "Climax pacing"],
      checks: ["Envelope/wallet stays in plain sight from the start", "Smooth recap while executing final load"]
    },
    "r-05": {
      performable: ["Perform a 3- or 4-chair Stage Chair Test", "Layer psychological forces, equivoque, and envelopes seamlessly"],
      skills: ["Stage blocking", "Multi-volunteer direction", "Layered-method thinking"],
      checks: ["Volunteers never collide or look confused on stage", "Each chair's reveal builds toward the final twist"]
    },
    "b-01": {
      performable: ["Execute Annemann-style billet switches and envelope predictions", "Perform a 2-person Telephone Telepathy test"],
      skills: ["Minimalist prop efficiency", "Directness of plot", "Casual sleight timing"],
      checks: ["No unnecessary moves or flourishes", "Everyday props look completely ordinary"]
    },
    "b-02": {
      performable: ["Apply Al Koran's commercial climax structure", "Manage large rooms and mic projection like Robert Nelson"],
      skills: ["Microphone discipline", "Repeating spectator answers", "Commercial pacing"],
      checks: ["Mic stays 2–3 inches below chin", "Always repeat quiet audience answers"]
    },
    "b-03": {
      performable: ["Embed Kenton Knepper presuppositions into everyday instructions", "Use linguistic ambiguity to amplify impossibility"],
      skills: ["Precision language", "Subconscious framing", "Memory shaping"],
      checks: ["Use 'when' and 'notice how' instead of 'if'", "Recap cleanly without over-claiming"]
    },
    "b-04": {
      performable: ["Use Si Stebbins or a Memorized Deck for impossible card mentalism", "Calculate stack positions rapidly under performance pressure"],
      skills: ["Stack calculation speed", "Casual false-cut cover", "Card-as-symbol framing"],
      checks: ["Can run 10 consecutive Si Stebbins cards in Practice Lab", "Deck looks completely shuffled"]
    },
    "b-05": {
      performable: ["Perform the 1089 Book Test and Grey Elephant warm-up", "Memorize 20 random words using Lorayne's Link System"],
      skills: ["Mathematical fluency", "Absurd visual association", "Zero-sleight confidence"],
      checks: ["Can explain 1089 cleanly without math confusion", "Link 20 items in under 3 minutes"]
    },
    "b-06": {
      performable: ["Turn mechanical tricks into meaningful emotional stories", "Apply logical disconnects so audiences can't backtrack"],
      skills: ["Theatrical storytelling", "Backtrack elimination", "Emotional resonance"],
      checks: ["Every routine has a human 'why'", "Cause and effect are separated in time"]
    },
    "b-07": {
      performable: ["Unify your entire set under one consistent 'Meta-Illusion'", "Hold an audience's attention with just your voice and presence"],
      skills: ["Character consistency", "Theatrical conviction", "Showmanship"],
      checks: ["Every routine fits your single stated premise", "Zero flashy 'magic trick' contradictions in your set"]
    },
    "t-01": {
      performable: ["Perform a zero-gimmick psychological card prediction with a 2-way out", "Transition smoothly if they name a different card"],
      skills: ["Verbal card forcing", "2-way out handling", "Calm recovery"],
      checks: ["Have both target cards ready", "Know your backup transition"]
    },
    "t-02": {
      performable: ["Run Grey Elephant in Denmark as a 60-second group icebreaker", "Handle creative rebels smoothly"],
      skills: ["Group pacing", "Clear math instructions", "Playful recovery"],
      checks: ["Can deliver all math steps without confusing anyone", "Keep energy upbeat"]
    },
    "t-03": {
      performable: ["Perform a Synchronicity Time Prediction with a meaningful intro story"],
      skills: ["Story-driven framing", "Time/clock equivoque", "Envelope reveal"],
      checks: ["Story takes <25 seconds", "Prediction sits in view from the start"]
    },
    "t-04": {
      performable: ["Understand and structure Dual-Reality PK Touches demonstrations safely"],
      skills: ["Time displacement", "Volunteer comfort", "Stage picture control"],
      checks: ["Always ask permission before touching", "Audience sees distance during confirmation"]
    },
    "t-05": {
      performable: ["Open any routine with one of 5 natural, engaging mentalism stories"],
      skills: ["Natural storytelling", "Emotional hook", "Audience buy-in"],
      checks: ["Practiced 2 stories out loud in your own voice", "Stories connect directly to the effect"]
    }
  }
};
