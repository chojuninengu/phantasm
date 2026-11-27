# OBS Studio Recording Script: PHANTASM Demo Video

**Presenter**: Ju-Nine  
**Target Video Length**: Under 2 minutes 15 seconds (Limit is 3 minutes)  
**Setup**: OBS Studio - Full screen browser (`http://localhost:3000`) + clear microphone  

---

## Why This Script Is Easy To Say
- Short sentences.
- Normal everyday words (no hard tongue-twisters).
- Follows the exact steps you click on screen.

---

## Complete Spoken Script (Word-for-Word)

### Step 1: The Intro (0:00 - 0:25)
**Screen**: Browser window open to `http://localhost:3000`. The 3D graph is spinning slowly.  
**What to say**:
> "Hello everyone! I am Ju-Nine, and this is **PHANTASM**.
> 
> As codebases grow, developers leave, and old code gets forgotten. Teams become afraid to touch critical parts of their software because nobody knows what will break.
> 
> We call these abandoned pieces 'zombie modules'.
> 
> I built PHANTASM to find that dead code and bring it back to life."

---

### Step 2: The 3D Map (0:25 - 0:55)
**Action on screen**: 
1. Move the mouse to hover over `APIGateway.ts` (green tooltip pops up).
2. Hover over `OldPaymentProcessor.js` (red tooltip pops up).
3. Click and drag the mouse slightly to rotate the 3D graph.
4. Click the **Zombie Only** button in the top right.

**What to say**:
> "Right here on the screen is our 3D codebase map.
> 
> The **green** dots are healthy services that are working great.
> 
> The **yellow** dots are older code that needs attention.
> 
> And out here in **red** are our zombie modules - code that was abandoned with zero active callers.
> 
> I can spin the whole map in 3D, and with one click on 'Zombie Only', I can isolate just the broken code."

---

### Step 3: Resurrecting the Dead Code (0:55 - 1:35)
**Action on screen**:
1. Click the red node: `OldPaymentProcessor.js`. (The side panel slides out from the right).
2. Point out the low score (22%) and the author.
3. Click the green button: **Summon Seance Swarm**.
4. Watch the logs stream for 5 seconds until the green **PR Branch Ready** box appears.

**What to say**:
> "Let us inspect this red module: Old Payment Processor.
> 
> The inspector shows us everything: written over 400 days ago by an engineer who left the company, with a health score of only 22 percent.
> 
> Now, watch this. I click **Summon Seance Swarm**.
> 
> Our AI agents go to work immediately. They trace the git history, map the code functions, write new unit tests, and verify everything with zero breaking changes.
> 
> And just like that, we have a brand new pull request branch ready to merge."

---

### Step 4: Kiro Architecture and Wrap Up (1:35 - 2:05)
**Action on screen**: 
Close the side panel by clicking the X (or show your code editor with the `.kiro` folder for 5 seconds).

**What to say**:
> "Everything in PHANTASM is powered by Kiro.
> 
> We use **Kiro specs** to direct each agent task, **Kiro steering** to keep our coding standards tight, and **Kiro hooks** to stop any bugs before they happen.
> 
> PHANTASM turns scary legacy debt into clean, production-ready code in seconds.
> 
> Thank you so much for watching, and happy Kiroween!"

---

## Quick Cheat Sheet (Keep this on your phone while recording)

If you prefer not to read word-for-word, just hit these 4 points naturally:

1. **Intro (0:00 - 0:25)**: "I am Ju-Nine. PHANTASM finds abandoned zombie code in projects and brings it back to life."
2. **3D Map (0:25 - 0:55)**: "Green is healthy, yellow is decaying, red is zombie. We can rotate in 3D and filter by zombie."
3. **The Fix (0:55 - 1:35)**: "Click the red Payment Processor. Click 'Summon Seance Swarm'. The AI writes tests and generates a ready-to-merge PR branch."
4. **Kiro & Finish (1:35 - 2:05)**: "Built natively on Kiro specs, steering, and hooks. Thank you and happy Kiroween!"

---

## 3 Quick Tips for Recording
1. **Speak at your normal relaxed pace**: You have 3 full minutes on Devpost, and this script only takes about 2 minutes. There is no rush!
2. **If you make a small mistake**: Just pause for 2 seconds, take a breath, repeat that one sentence, and keep going.
3. **Audio is key**: Make sure your mic is close to you and background noise is quiet.
