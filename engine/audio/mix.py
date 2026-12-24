# mix.py : per-line voice placement + optional project-specific ambience + library-first SFX.
#   python audio/mix.py <story_dir> [--strict]
# Reads <story>/audio/cues.json and spoken lines under <story>/voice/lines/.
# Writes voice, optional music bed (silent by default), SFX, premix, normalized mix,
# and audio/sfx-report.txt. It never concatenates the sentence WAVs into one voiceover.wav.
# Music is disabled by default because no single score fits every video. A project
# may add an explicitly approved, project-local bed; do not inherit a sample score.
import sys, json, subprocess, pathlib, re
import numpy as np

SR = 48000
strict = '--strict' in sys.argv[1:]
argv = [a for a in sys.argv[1:] if a != '--strict']
if not argv:
    sys.exit('usage: python audio/mix.py <story_dir> [--strict]')
story = pathlib.Path(argv[0]); AUD = story / 'audio'
cfg = json.load(open(AUD / 'cues.json', encoding='utf-8'))
DUR = cfg['DUR']; N = int(DUR * SR)
rng = np.random.default_rng(11)

def load(p, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(p)] + (['-af', af] if af else []) + ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()
def save(p, x):
    st = np.stack([x, x], 1) if x.ndim == 1 else x
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', str(p)], input=st.astype(np.float32).tobytes(), check=True)
def band(x, lo, hi, order=4):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = 1 / (1 + (lo / np.maximum(f, 1)) ** order) / (1 + (f / hi) ** order); return np.fft.irfft(X * m, len(x))
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(d, 1e-4))
def put(buf, t, x, g=1.0, pan=0.0):                       # buf is stereo (N, 2); pan -1 .. 1
    i = int(t * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf) and j > i:
        buf[i:j, 0] += x[:j - i] * g * np.sqrt(.5 * (1 - pan)) * 1.414; buf[i:j, 1] += x[:j - i] * g * np.sqrt(.5 * (1 + pan)) * 1.414
def hz(n):                                                # 'D4' -> Hz
    m = re.match(r'([A-G])(b|#)?(-?\d)', n); k = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}[m[1]] + {'b': -1, '#': 1, None: 0}[m[2]]
    return 440 * 2 ** ((k + 12 * (int(m[3]) + 1) - 69) / 12)
def noise(n): return rng.standard_normal(n)
def rms_db(x): return 20 * np.log10(max(1e-9, float(np.sqrt(np.mean(x ** 2)))))
def peak_db(x):
    p = float(np.max(np.abs(x))) if len(x) else 0.0
    return 20 * np.log10(max(1e-9, p))
def norm_peak(x, target_db=-12):
    p = float(np.max(np.abs(x))) if len(x) else 0.0
    return x * (10 ** (target_db / 20) / p) if p > 1e-9 else x
def trim_voice(x, thr_db=-50, lead=.04, tail=.06):
    """Trim only dead air outside the spoken sentence, keeping a short safety handle."""
    hop = int(SR * .01); n = len(x) // hop
    if n == 0: return x
    lv = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
    idx = np.where(lv > thr_db)[0]
    if len(idx) == 0: return x
    a = max(0, idx[0] * hop - int(lead * SR))
    b = min(len(x), (idx[-1] + 1) * hop + int(tail * SR))
    return x[a:b] if b > a else x

# ------------------------------------------------------------------ reusable sound primitives
def mallet(f, dur=1.2, vel=1.0):                          # marimba-like: a sine with a quick 4th-harmonic knock
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 4.2) + .28 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 22) + .1 * np.sin(2 * np.pi * f * 10 * t) * np.exp(-t * 60)
    return x * np.minimum(1, t / .003) * vel * .3
def pluck(f, dur=.5, vel=1.0, bright=900):                # a soft synth pluck: saw through a low-pass that closes
    n = int(dur * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for k in range(1, 9): x += np.sin(2 * np.pi * f * k * t) / k * np.exp(-t * (3 + k * k * (500 / bright)))
    return x * np.minimum(1, t / .004) * np.exp(-t * 5) * vel * .22
def pad(fs, dur, amp=.06, bright=500, att=1.0, rel=1.0):   # detuned saws, heavily low-passed
    n = int(dur * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for f in fs:
        for d in (1, 1.004, .9965): x += ((t * f * d + rng.uniform()) % 1 * 2 - 1)
    x = band(x, 50, bright) * amp / len(fs)
    return x * np.clip(np.minimum(t / att, (dur - t) / rel), 0, 1)
def sub(f, dur, amp=.2, att=.03):                         # the floor: a pure low sine
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .15 * np.sin(4 * np.pi * f * t)) * np.clip(np.minimum(t / att, (dur - t) / .25), 0, 1) * amp
def kick(amp=.5):
    n = int(.32 * SR); t = np.arange(n) / SR; f = 46 + 70 * np.exp(-t * 34)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) * np.minimum(1, t / .002) * amp
def shaker(amp=.05, dur=.07):
    n = int(dur * SR); return band(noise(n), 3500, 9000) * env(n, .004, dur * .3) * amp
def whoosh(dur=.5, lo=200, hi=1800, amp=.3, rev=False):   # air moving: band-passed noise whose centre slides
    n = int(dur * SR); t = np.arange(n) / SR; x = noise(n); out = np.zeros(n); seg = 2048
    for i in range(0, n, seg):
        c = lo * (hi / lo) ** (i / n if not rev else 1 - i / n); y = x[i:i + seg]
        out[i:i + seg] = band(y, c * .6, c * 1.5) if len(y) > 64 else 0
    return out * np.sin(np.pi * t / dur) ** 2 * amp
def bloop(f=420, amp=.3, up=True):                         # the pop of a label: a short sine that bends
    n = int(.11 * SR); t = np.arange(n) / SR; ff = f * (1 + (.6 if up else -.35) * (1 - np.exp(-t * 40)))
    return np.sin(2 * np.pi * np.cumsum(ff) / SR) * env(n, .002, .035) * amp
def thump(amp=.6, f0=72, f1=38):                           # the weight under a big number
    n = int(.9 * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 9)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) + .2 * band(noise(n), 60, 300) * np.exp(-t * 30)) * np.exp(-t * 4.5) * np.minimum(1, t / .004) * amp
def tick(f=1500, amp=.12): n = int(.03 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * env(n, .001, .006) * amp
def ding(f, dur=1.6, amp=.3):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 3) + .2 * np.sin(2 * np.pi * f * 3.02 * t) * np.exp(-t * 6)) * np.exp(-t * 2.6) * np.minimum(1, t / .003) * amp
def reverb(x, dec=1.6, mix=.22):
    n = int(dec * SR); out = np.zeros_like(x)
    for ch in range(2):
        ir = noise(n) * np.exp(-np.arange(n) / SR * 6.9 / dec); ir = band(ir, 150, 3500); ir /= np.sqrt((ir ** 2).sum())
        L = len(x) + n; F = 1 << (L - 1).bit_length(); y = np.fft.irfft(np.fft.rfft(x[:, ch], F) * np.fft.rfft(ir, F), F)[:len(x)]
        out[:, ch] = x[:, ch] * (1 - mix) + y * mix * 3
    return out

# ------------------------------------------------------------------ voice
# Narration is supplied per project and is not shipped with this repo. A missing
# line is reported by name and skipped: the effect mix still renders, and no speech
# is ever substituted or synthesised here. Each sentence stays its own file.
voice = np.zeros((N, 2)); spans = []; missing = 0; trimmed = 0
for lid, t0 in cfg['lines']:
    p = story / 'voice' / 'lines' / f'{lid}.wav'
    if not p.exists():
        print(f'warning: missing voice line {p} - skipped, mix continues without it'); missing += 1
        continue
    raw = load(p, 'highpass=f=70,lowpass=f=13000')
    w = trim_voice(raw)
    if len(w) != len(raw): trimmed += 1
    w /= max(1e-6, np.sqrt(np.mean(w ** 2))) / .1
    put(voice, t0, w); spans.append((t0, t0 + len(w) / SR))
if missing: print(f'warning: {missing} of {len(cfg["lines"])} voice lines missing; voice stem is partial')
if trimmed: print(f'voice: trimmed dead air outside the sentence on {trimmed} of {len(cfg["lines"])} lines')

# ------------------------------------------------------------------ optional music bed
# Music is disabled by default. If a project explicitly opts in through its own
# audio/cues.json ("music_enabled": true), add a project-specific bed in a
# separate project module rather than inheriting the example story's score.
mus = np.zeros((N, 2), dtype=np.float32)

# ------------------------------------------------------------------ effects: library first
SFXDIR = pathlib.Path(__file__).resolve().parents[2] / 'sfx'
MAN = {}
try:
    raw_man = json.load(open(SFXDIR / 'manifest.json', encoding='utf-8'))
    MAN = {x['name']: x for x in raw_man['sounds']}
except Exception as e:
    print('warning: sfx manifest not loaded:', e)
PROC = {'transition', 'cut', 'label', 'number', 'tick', 'clock', 'flag', 'title', 'letter', 'flyby'}
WHOOSH_PROC = {'transition', 'cut', 'title', 'flyby'}
_lib = {}; used_lib = []; procedural = []; unmarked = []; missing_lib = []; whoosh_events = []
sfx = np.zeros((N, 2))

# ------------------------------------------------------------------ the curated library: the votes choose, the mixer places
DEC = {}
try: DEC = json.load(open(SFXDIR / 'sfx-decisions.json', encoding='utf-8'))['sounds']
except Exception as e: print('warning: sfx decisions not loaded:', e)
EV_TYPE = {'label pop': 'label', 'number lands': 'number', 'pass-by': 'flyby', 'transition': 'transition', 'hard cut': 'cut',
           'title hit': 'title', 'counter tick': 'tick', 'clock sweep': 'clock', 'flag reached': 'flag', 'letter': 'letter'}
EVENTS = set(EV_TYPE) | {'zoom', 'impact', 'ambience', 'reveal', 'glitch', 'shine', 'motion', 'build-up', 'action'}
TYPE_EV = {v: k for k, v in EV_TYPE.items()}
ONSET_ON = {'label pop', 'number lands'}                                 # as auditioned: these start on the first audible sample, others on the loudest point
TRIMS = {}
try: TRIMS = json.load(open(SFXDIR / 'sfx-trims.json', encoding='utf-8'))['trims']
except Exception as e: print('warning: sfx trims not loaded:', e)
START_ON = {'ambience', 'motion'}
CROSSES_CUTS = {'transition', 'zoom', 'pass-by'}
LEVEL_S = {1: .5, 2: .7, 3: 1.0, 4: 1.3, 5: 4.0}                        # whoosh level -> the move length it fits
EVENT_GAIN = {('soft_whoosh', 'impact'): .55}                            # reviewer note: lower when used as an impact
ceiling = 10 ** (float(cfg.get('sfx_ceiling_db', -14)) / 20)
BOUNDS = sorted(x['t0'] for x in cfg.get('shots', []) if 't0' in x)

def event_of(c): return c.get('ev') or TYPE_EV.get(c.get('s'))
def is_whoosh(name): return MAN.get(name, {}).get('category') == 'whoosh'
def library(key):                                                        # -> (samples level-matched, onset s, peak s)
    if key not in _lib:
        x = load(SFXDIR / MAN[key]['file']); hop = SR // 100
        def env10(y): n = max(1, len(y) // hop); return np.sqrt((np.resize(y, n * hop).reshape(n, hop) ** 2).mean(1))
        # the listening page's balance: gain = min(0.1 / loudest 400 ms, 0.7 / peak), measured on the untrimmed file,
        # then scaled so that the page's 0.7 peak cap sits on the SFX ceiling
        r = env10(x); w = min(40, len(r)); loud = max(np.sqrt(np.mean(r[i:i + w] ** 2)) for i in range(len(r) - w + 1))
        g = min(.1 / max(loud, 1e-9), .7 / max(float(np.abs(x).max()), 1e-9)) * ceiling / .7
        tr = TRIMS.get(key)
        if tr:                                                           # hand-set in the listening page; the file itself is never changed
            x = x[int(tr['in'] * SR):int(tr['out'] * SR)].copy(); fi, fo = (min(len(x), max(1, int(tr.get(k, .005) * SR))) for k in ('fade_in', 'fade_out'))
            x[:fi] *= np.linspace(0, 1, fi); x[-fo:] *= np.linspace(1, 0, fo)
        e = env10(x)
        _lib[key] = (x * g, int(np.argmax(e > e.max() * .1)) / 100, int(e.argmax()) / 100)
    return _lib[key]

whoosh_cap, whoosh_win = int(cfg.get('whoosh_limit', 2)), float(cfg.get('whoosh_window', 30))
def room_for_whoosh(t):
    times = sorted([w[0] for w in whoosh_events] + reserved + [t])
    return all(sum(1 for u in times if a <= u < a + whoosh_win) <= whoosh_cap for a in times)

uses = {}
def pick(c, ev):                                                         # super first, then fits, least used first
    cand = [(n, 0 if ev in v.get('super', []) else 1) for n, v in DEC.items() if n in MAN and ev in v.get('super', []) + v.get('fits', [])]
    if not room_for_whoosh(c['t']): cand = [x for x in cand if not is_whoosh(x[0])]
    if cand and c.get('d') and ev in CROSSES_CUTS:                       # match the whoosh level to the length of the move
        dist = lambda n: abs(LEVEL_S.get(DEC[n].get('level'), c['d'] + .5) - c['d'])
        best = min(dist(x[0]) for x in cand); cand = [x for x in cand if dist(x[0]) <= best + .35]
    return min(cand, key=lambda x: (uses.get(x[0], 0), x[1], x[0]))[0] if cand else None

cues = sorted(cfg['cues'], key=lambda c: c['t'])
reserved = [c['t'] for c in cues if is_whoosh(c.get('sfx')) or (not c.get('sfx') and not c.get('ev') and c.get('s') in WHOOSH_PROC)]
placed = []; notes = []

for c in cues:
    ev = event_of(c); t0, g, pan = c['t'], c.get('g', 1.0), c.get('pan', 0.0)
    s = c.get('s') or EV_TYPE.get(ev, ev)
    key = c.get('sfx')
    off = c.get('off', 0.0)
    if t0 in reserved: reserved.remove(t0)
    if c.get('ev') and ev not in EVENTS: notes.append(f'{t0:.2f}s: unknown event "{ev}"')
    if not key and c.get('ev'):
        key = pick(c, ev)
        if not key: notes.append(f'{t0:.2f}s: no voted sound available for "{ev}" (left to the fallback)')
    if key:
        entry = MAN.get(key)
        if entry and entry.get('file') and (SFXDIR / entry['file']).exists():
            x, onset, peak = library(key); v = DEC.get(key, {})
            anchor = c.get('align') or ('start' if 'off' in c or ev in START_ON else 'trim' if key in TRIMS else 'onset' if ev in ONSET_ON or not ev else 'peak')
            start = t0 + off - {'start': 0, 'onset': onset, 'peak': peak, 'trim': -TRIMS.get(key, {}).get('offset_s', 0)}[anchor]
            if start < 0: x = x[int(-start * SR):]; start = 0.0
            end = c.get('end')
            if end is None and c.get('d') and ev in START_ON: end = t0 + c['d']
            if ev not in CROSSES_CUTS and not c.get('carry'):              # tails are gone before the next cut
                nxt = next((u for u in BOUNDS if u > t0 + .05), None)
                if nxt is not None: end = min(end or 1e9, max(nxt, t0 + .25))
            if end is not None and start + len(x) / SR > end:
                x = x[:max(0, int((end - start) * SR))].copy(); f = min(len(x), int(.12 * SR))
                if f: x[-f:] *= np.linspace(1, 0, f)
            gain = g * c.get('lvl', 1.0) * EVENT_GAIN.get((key, ev), 1.0)
            put(sfx, start, x, gain, pan)
            used_lib.append(key); uses[key] = uses.get(key, 0) + 1
            vote = 'super' if ev in v.get('super', []) else 'fits' if ev in v.get('fits', []) else 'not voted for this'
            placed.append((t0, ev or s, key, vote, anchor))
            if ev and v and vote == 'not voted for this' and (v.get('super') or v.get('fits')):
                notes.append(f'{t0:.2f}s: {key} was not voted for "{ev}"')
            if ev in v.get('notes', {}): notes.append(f'{t0:.2f}s: {key} / {ev}: {v["notes"][ev]}')
            if is_whoosh(key): whoosh_events.append((t0, key))
            continue
        missing_lib.append(key)
        print(f'warning: cue "{s}" at {t0}s names library sound "{key}", which is missing; trying procedural fallback')
    if s not in PROC:
        print(f'warning: cue "{s}" at {t0}s: not in sfx manifest and no procedural fallback - SILENT')
        procedural.append(s)
        if not c.get('gap'): unmarked.append(s)
        continue
    procedural.append(s)
    if not c.get('gap'): unmarked.append(s)
    if s in WHOOSH_PROC: whoosh_events.append((t0, s))
    if s == 'transition': put(sfx, t0 - .32, whoosh(.62, 180, 1500, .32), g)                             # one picture flows into the next
    elif s == 'cut': put(sfx, t0 - .05, whoosh(.22, 400, 1800, .14), g); put(sfx, t0, thump(.3), g)
    elif s == 'label': put(sfx, t0, bloop(380 + 90 * c.get('n', 0), .26), g, pan)                        # a label pops in
    elif s == 'number': put(sfx, t0, thump(.62), g); put(sfx, t0, bloop(300, .3), g, pan); put(sfx, t0 + .05, ding(hz('A5'), 1.2, .09), g, pan)   # the number lands
    elif s == 'tick': put(sfx, t0, tick(1300 + 500 * c.get('n', 0), .09), g, pan)
    elif s == 'clock': put(sfx, t0, tick(900, .07), g, .25)                                              # the clock in the room
    elif s == 'flag': put(sfx, t0, ding(hz('D5'), 1.6, .26), g); put(sfx, t0 + .09, ding(hz('A5'), 1.6, .2), g); put(sfx, t0, thump(.4), g)
    elif s == 'title': put(sfx, t0, thump(.8, 80, 36), g); put(sfx, t0 - .35, whoosh(.5, 300, 2400, .25), g)
    elif s == 'letter': put(sfx, t0, tick(700 + 60 * c.get('n', 0), .06), g, pan)
    elif s == 'flyby': put(sfx, t0, whoosh(c.get('d', 1.2), 140, 900, .16), g)                           # something big passing

# ------------------------------------------------------------------ ambience bus
# No story-specific ambient bed is assumed. Project-local cues may add approved
# ambience when the current user brief requests it.
amb = np.zeros((N, 2), dtype=np.float32)

# ------------------------------------------------------------------ SFX policy report
def whoosh_violations(events, limit=2, window=30.0):
    ev = sorted(events); bad = []
    for i, (t, label) in enumerate(ev):
        j = i
        while j < len(ev) and ev[j][0] - t < window: j += 1
        if j - i > limit:
            bad.append({'start': round(t, 3), 'end': round(ev[j - 1][0], 3),
                        'count': j - i, 'events': [x[1] for x in ev[i:j]]})
    return bad

viol = whoosh_violations(whoosh_events, int(cfg.get('whoosh_limit', 2)), float(cfg.get('whoosh_window', 30)))
report = {
    'library_cues': len(used_lib),
    'library_unique': sorted(set(used_lib)),
    'procedural_cues': len(procedural),
    'procedural_unique': sorted(set(procedural)),
    'procedural_without_gap_note': sorted(set(unmarked)),
    'missing_library': sorted(set(missing_lib)),
    'whoosh_limit': int(cfg.get('whoosh_limit', 2)),
    'whoosh_window_s': float(cfg.get('whoosh_window', 30)),
    'whoosh_violations': viol,
    'voice_lines': len(cfg['lines']),
    'voice_missing': missing,
    'voice_trimmed': trimmed,
    'strict': strict,
}
lines = [
    'SFX REPORT',
    f'Library cues: {report["library_cues"]} ({len(report["library_unique"])} unique)',
    f'Procedural cues: {report["procedural_cues"]} ({", ".join(report["procedural_unique"]) or "none"})',
    f'Procedural without a gap note: {", ".join(report["procedural_without_gap_note"]) or "none"}',
    f'Missing library names: {", ".join(report["missing_library"]) or "none"}',
    f'Whoosh rule: at most {report["whoosh_limit"]} in any rolling {report["whoosh_window_s"]:.0f} s',
]
if viol:
    for v in viol:
        lines.append(f'  VIOLATION {v["start"]:.3f}-{v["end"]:.3f}s: {v["count"]} whooshes ({", ".join(v["events"])})')
else:
    lines.append('  no whoosh violation')
lines.append(f'Voice lines: {report["voice_lines"]} ({missing} missing, {trimmed} trimmed)')
if placed: lines += ['', 'Library placement (time, event, sound, vote, aligned on):'] + [f'  {t:8.2f}s  {e:<13} {k:<22} {v:<18} {an}' for t, e, k, v, an in placed]
if notes: lines += ['', 'Check these:'] + ['  ' + n for n in notes]
report['placed'] = [dict(zip(('t', 'event', 'sfx', 'vote', 'align'), p)) for p in placed]; report['notes'] = notes
(AUD / 'sfx-report.json').write_text(json.dumps(report, indent=1), encoding='utf-8')
(AUD / 'sfx-report.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('\n'.join(lines))

if strict and (viol or missing_lib or unmarked):
    print('STRICT SFX CHECK FAILED: fix whooshes, missing library names, or add a gap note for a genuine procedural sound.')
    sys.exit(2)

# ------------------------------------------------------------------ balance, sum, loudness
# The voice remains the anchor; optional beds remain at their authored project level.
m = np.zeros(N, bool)
for a, b in spans: m[int(a * SR):int(b * SR)] = True
if m.any(): v_db = rms_db(voice[m].mean(1))                           # no lines at all: leave the voice stem silent
# Keep no-music projects truly silent on the music stem. If a project-specific
# bed is supplied later, it can be mixed at the project level by explicit choice.
music = (mus + amb).astype(np.float32)
effects = sfx.astype(np.float32) * float(cfg.get('sfx_gain', 1.0))
def limit(st, block=.005):                        # turn down only the moments that exceed the ceiling, not the whole stem
    n = int(block * SR); m = len(st) // n + 1; a = np.zeros(m * n); a[:len(st)] = np.abs(st).max(1)
    need = np.minimum(1, ceiling / np.maximum(a.reshape(m, n).max(1), 1e-9)); low = need.copy()
    low[1:] = np.minimum(low[1:], need[:-1]); low[:-1] = np.minimum(low[:-1], need[1:])
    return (st * np.interp(np.arange(len(st)), (np.arange(m) + .5) * n, low)[:, None]).astype(np.float32)
if effects.size: effects = limit(effects)
pre = voice + music + effects
save(AUD / 'voice.wav', voice); save(AUD / 'music.wav', music); save(AUD / 'sfx.wav', effects); save(AUD / 'premix.wav', pre)
I, TP = cfg.get('lufs', -14), cfg.get('tp', -1.5)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(AUD / 'premix.wav'), '-af', f'loudnorm=I={I}:TP={TP}:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
af = f"loudnorm=I={I}:TP={TP}:LRA=7:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(AUD / 'premix.wav'), '-af', af, '-ar', '48000', str(AUD / 'mix.wav')], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(AUD / 'mix.wav'), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('mix', ' '.join(l.strip() for l in r.splitlines() if l.strip().startswith(('I:', 'LRA:', 'Peak:'))), f'| SFX peak {peak_db(effects):.1f} dBFS; music disabled by default')
