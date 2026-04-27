# AEROSYNC — Intelligent Airport Coordination System

## Original Problem Statement
Build a single-file HTML cinematic prototype for AEROSYNC — an Intelligent Airport Coordination & emergency management platform with three interface modes (Passenger / Staff / Operations Dashboard).

## Architecture
- Single self-contained HTML file at `/app/aerosync.html`
- Also served via React frontend at `/aerosync.html` (App.js redirects on load)
- Tech: Pure HTML/CSS/JS, FontAwesome (CDN), Google Fonts (Space Grotesk + JetBrains Mono)
- No backend / database — all simulation via JS state object & setInterval

## User Personas
- **Passenger**: Travelers needing flight info, navigation, emergency support
- **Staff (Medical/Security/Operations)**: Responders, alert composers
- **Operations Controller**: Command-center user monitoring full airport

## Core Requirements (Static)
- Three interface modes selectable via top role tabs, no page reload
- Cyberpunk-aviation aesthetic (deep navy + electric blue + amber/red/green accents)
- Glass-morphism, micro-animations, pulsing live indicators
- 1440px dashboard + 390px mobile responsive
- All flows completable end-to-end in demo mode

## What's Implemented (2026-04-27)
### Passenger App (390px phone frame)
- Onboarding: Scan/PNR/Email tabs, 10 language chips, animated QR scanner
- Flight-linked confirmation, post-onboard home with flight card, mini map, live alerts strip, scrolling ticker
- MedAlert SOS: pulsing button, landmark modal, 2-step submit, connecting loader, ETA countdown, "Help arrived" close
- SmartAlert feed: 6-language preview, 24h history
- WayFinder: indoor SVG map, animated route, congestion reroute banner, restricted zone hatched overlay with persist→dispatch escalation, turn-by-turn cues
- ChildSafe: pinned card with elapsed timer, two-step "I Found" confirm modal
- SecureZone: evacuation route map, countdown, safe-zone confirm
- Push notification banner overlay

### Staff App
- Login (auto role-detect from ID prefix MED/SEC/OPS)
- Role badge (color-coded), availability toggle (available/occupied/off-duty)
- Live incident feed per role
- Medical: incoming SOS modal → head-towards / stay-back → navigation map → emergency curbed
- Security: restricted breach alerts
- Operations: alert composer with language preview
- All staff: report missing child form → broadcast to all passengers

### Operations Dashboard (widescreen)
- Top bar: airport, clock, weather, 4 live counters, global broadcast
- Center: SVG floor map with 3 terminals, gates, lounges, animated incident markers (medical/security/congestion/flight/child), passenger dots (drifting), staff markers, click-to-tooltip, heatmap overlay, hatched restricted zones
- Left: live staff tracker (8 members) with color-coded pulse, click → route plotted on map
- Right: 4 tabs (MedAlert / SmartAlert / CrowdFlow / SecureZone) with events, charts, metrics
- Bottom: ChildSafe status pill + global broadcast composer (target selector + send)

### Demo Mode
- 13 demo trigger buttons across passenger & staff panels
- Random push notifications every ~25s
- Live counters drifting (passenger count, gate delay)
- Cross-interface state propagation (trigger SOS in passenger → appears in dashboard MedAlert tab → spawn incident marker)

## Backlog
- P1: Live WebSocket-style broadcast across actual multiple sessions
- P2: Sound effects for alerts, AI voice announcement
- P2: Replay/timeline scrubber for past incidents
- P2: Multi-airport switcher
