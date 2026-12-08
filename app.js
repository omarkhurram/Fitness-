(function(){
'use strict';
var $=function(id){return document.getElementById(id)}, esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var demoStyle=document.createElement('style');demoStyle.textContent=".exercise-demo{margin:10px 0 14px;padding:10px;border:1px solid #34463a;border-radius:10px;background:#0b110d}.demo-heading{font-weight:700;margin-bottom:8px;color:#c6f36b}.exercise-demo video{display:block;width:100%;max-height:320px;object-fit:contain;background:#050805;border-radius:8px}.exercise-demo .small{margin:7px 0 0}.demo-video-frame{position:relative;width:100%;aspect-ratio:16/9}.demo-video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:8px}.demo-video-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.demo-video-grid video{width:100%;height:auto;aspect-ratio:4/3;object-fit:contain}@media(max-width:520px){.demo-video-grid{grid-template-columns:1fr}}\n";demoStyle.textContent+='.warm-bullets,.exercise-warmups ul{margin:8px 0 0;padding-left:22px}.warm-bullets>li,.exercise-warmups li{padding:3px 0;color:#d8e2d8;font-size:13px;line-height:1.45}.warmcheck{display:flex;align-items:flex-start;gap:7px;font-size:13px;line-height:1.45;color:#d8e2d8}.warmcheck input{flex:0 0 auto;margin:3px 0 0}.exercise-warmups{margin:12px 0;padding:10px 12px;border:1px solid #34463a;border-radius:12px;background:#101813}.exercise-warmups>b{display:block;margin:0;color:#c6f36b;font-size:12px;letter-spacing:.04em;text-transform:uppercase}.exercise-warmups ul{margin-top:5px}';document.head.appendChild(demoStyle);
var coachStyle=document.createElement('style');coachStyle.textContent="\n.coach-hero{background:linear-gradient(130deg,#1a2a1c,#111914);border-color:#405536}.coach-eyebrow{font-size:10px;letter-spacing:.16em;font-weight:900;color:#c6f36b}.coach-hero h2{margin:7px 0 2px}.coach-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0}.coach-stats>div{padding:10px 8px;border:1px solid #344336;border-radius:12px;background:#0d1510}.coach-stats b{display:block;font-size:23px;line-height:1.1;font-variant-numeric:tabular-nums}.coach-stats span{display:block;margin-top:4px;font-size:9px;color:#aab7aa}.coach-progress>div:first-child{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#aab7aa}.coach-progress>div:first-child b{color:#edf5e9}.coach-progress-track{height:6px;border-radius:99px;background:#29362f;margin-top:7px;overflow:hidden}.coach-progress-track i{display:block;height:100%;background:#c6f36b;border-radius:99px}.coach-readiness{padding:12px;border:1px solid #344c38;border-radius:12px;background:#101a13}.coach-readiness>b{font-size:13px;color:#c6f36b}.coach-readiness p{margin-bottom:4px}.coach-caution{border-color:#806c37;background:#211c10}.coach-caution>b{color:#f0ca70}.coach-section-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.coach-section-head h3{margin-bottom:3px}.coach-count,.coach-status{font-size:9px;font-weight:800;letter-spacing:.03em;color:#c6f36b;border:1px solid #3d513e;background:#18231a;border-radius:99px;padding:4px 7px;white-space:nowrap}.coach-item{padding:11px 0;border-top:1px solid #29362f}.coach-item-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.coach-item-head>b{font-size:13px}.coach-item p{margin:6px 0 0}.coach-empty{padding:18px 5px;color:#9ba99f;font-size:13px;text-align:center}.coach-footnote{border-style:dashed}.coach-footnote p{margin:0}\n@media(max-width:520px){.coach-stats b{font-size:20px}.coach-item-head{align-items:flex-start}.coach-status{font-size:8px}}\n";document.head.appendChild(coachStyle);
var wellnessStyle=document.createElement('style');wellnessStyle.textContent="\n.wellness-card{margin-top:12px}.wellness-card h3{margin-bottom:10px}.wellness-card>label{display:block;margin:10px 0}.wellness-card select{display:block;width:100%;margin-top:6px}.wellness-empty{padding:18px 8px;text-align:center;color:#9ba99f;font-size:13px}.wellness-chart{padding:8px 4px 0;border:1px solid #29362f;border-radius:12px;background:#0e1511}.wellness-chart svg{display:block;width:100%;height:auto}.wellness-axis{stroke:#59675b;stroke-width:1}.wellness-grid{stroke:#29362f;stroke-dasharray:3 4}.wellness-line{fill:none;stroke:#c6f36b;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wellness-dot{fill:#c6f36b;stroke:#101811;stroke-width:2}.wellness-date{fill:#9ba99f;font-size:9px}.wellness-history{margin-top:7px}.wellness-row{display:flex;justify-content:space-between;padding:7px 2px;border-bottom:1px solid #29362f;font-size:11px;color:#aab7aa}.wellness-row b{color:#eaf1e8}.nutrition-averages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0}.nutrition-averages>div{padding:9px;border:1px solid #29362f;border-radius:10px;background:#0e1511}.nutrition-averages .small{display:block;font-size:9px}.nutrition-averages b{display:block;margin-top:3px;font-size:17px;font-variant-numeric:tabular-nums}.nutrition-day{padding:9px 0;border-bottom:1px solid #29362f}.nutrition-day-head{display:flex;justify-content:space-between;gap:8px;font-size:11px;margin-bottom:6px}.nutrition-day-head span{color:#9ba99f}.nutrition-meter{display:grid;grid-template-columns:62px 1fr auto;align-items:center;gap:7px;margin:5px 0;font-size:10px;color:#aab7aa}.nutrition-meter>div{height:6px;border-radius:99px;background:#29362f;overflow:hidden}.nutrition-meter i{display:block;height:100%;background:#c6f36b;border-radius:99px}.nutrition-meter b{font-variant-numeric:tabular-nums;color:#eaf1e8;font-size:10px}.nutrition-meter.protein i{background:#8eb8ff}\n";document.head.appendChild(wellnessStyle);
var analyticsStyle=document.createElement('style');analyticsStyle.textContent="\n.training-analytics{margin-top:16px}.analytics-heading{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.training-analytics h2{margin-bottom:4px}.training-analytics h3{margin:0 0 5px;font-size:16px}.training-analytics>label{display:block;margin:14px 0 8px}.training-analytics select{display:block;width:100%;margin-top:6px}.analytics-divider{height:1px;background:#29362f;margin:18px 0}.analytics-empty{padding:22px 10px;text-align:center;color:#9ba99f;font-size:13px}.trend-summary{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.trend-summary>div{padding:11px;border:1px solid #29362f;border-radius:12px;background:#0e1511}.trend-summary .small{display:block;font-size:10px}.trend-summary b{display:block;margin-top:4px;font-size:18px;font-variant-numeric:tabular-nums}.trend-summary b small{font-size:10px;color:#9ba99f;font-weight:600}.trend-chart{padding:8px 4px 0;background:#0e1511;border:1px solid #29362f;border-radius:12px}.trend-chart svg{display:block;width:100%;height:auto}.trend-axis{stroke:#59675b;stroke-width:1}.trend-grid{stroke:#29362f;stroke-dasharray:3 4}.trend-line{fill:none;stroke:#c6f36b;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.trend-dot{fill:#c6f36b;stroke:#101811;stroke-width:2}.trend-date{fill:#9ba99f;font-size:9px}.trend-history{margin-top:8px}.trend-row{display:grid;grid-template-columns:75px 1fr auto;gap:8px;padding:7px 2px;border-bottom:1px solid #29362f;font-size:11px;color:#aab7aa}.trend-row b{color:#eaf1e8;font-variant-numeric:tabular-nums}.weekly-bars{height:126px;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:7px;align-items:end;padding:12px 4px 0;border-bottom:1px solid #59675b}.weekly-bar-col{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;min-width:0}.weekly-bar-col>b{font-size:10px;color:#e8f1e4}.weekly-bar-track{height:82px;width:100%;display:flex;align-items:flex-end;justify-content:center}.weekly-bar-track span{display:block;width:min(22px,80%);min-height:3px;background:linear-gradient(180deg,#c6f36b,#789b3e);border-radius:5px 5px 0 0}.weekly-bar-col small{font-size:8px;color:#9ba99f;white-space:nowrap}.weekly-total{margin-top:9px;font-size:11px;color:#aab7aa}\n@media(max-width:520px){.trend-row{grid-template-columns:68px 1fr auto;gap:5px;font-size:10px}.trend-summary b{font-size:16px}.weekly-bars{gap:4px}}\n";document.head.appendChild(analyticsStyle);
var workoutUiStyle=document.createElement('style');workoutUiStyle.textContent="\n.exercise-pager{margin:12px 0 14px;padding:14px 16px;border:1px solid #354532;border-radius:16px;background:linear-gradient(130deg,#1a281d,#111914)}\n.pager-top{display:flex;justify-content:space-between;align-items:center;gap:10px}.pager-kicker{font-size:10px;letter-spacing:.14em;font-weight:900;color:#c6f36b}.pager-count{font-size:13px;color:#e5efdf;font-weight:750}\n.pager-track{height:4px;background:#2b392d;border-radius:99px;margin:10px 0 13px;overflow:hidden}.pager-track span{display:block;height:100%;width:0;background:#c6f36b;border-radius:99px;transition:width .2s}\n.pager-controls{display:flex;align-items:center;justify-content:space-between;gap:8px}.pager-controls button{font-size:12px;padding:9px 11px}.pager-controls button:disabled{opacity:.35;cursor:default;transform:none}.pager-swipe-hint{font-size:10px;color:#9ba99f;text-align:center}\n#exercises>.exercise[hidden]{display:none!important}\nbody #restClock.rest-clock{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:120;width:154px;padding:10px;border:1px solid #52664b;border-radius:20px;background:rgba(15,23,18,.96);color:#f3f7f2;box-shadow:0 12px 40px #0009;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}\n.rest-ring-wrap{width:112px;height:112px;position:relative;margin:0 auto 8px}.rest-ring{width:100%;height:100%;transform:rotate(-90deg);overflow:visible}.rest-ring-track,.rest-ring-progress{fill:none;stroke-width:7}.rest-ring-track{stroke:#344336}.rest-ring-progress{stroke:#c6f36b;stroke-linecap:round;transition:stroke-dashoffset .22s linear}.rest-complete .rest-ring-progress{stroke:#9bdc77}\n.rest-ring-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.rest-label{font-size:9px;letter-spacing:.16em;font-weight:900;color:#a8b6a8}.rest-ring-center strong{font-size:25px;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:-.04em}.rest-state{font-size:8px;letter-spacing:.12em;font-weight:850;color:#c6f36b;margin-top:3px}\n.rest-controls{display:flex;justify-content:center;gap:5px}.rest-controls button{padding:7px 8px;font-size:10px;border-radius:9px;min-width:0}.rest-controls #restPause{background:#c6f36b;color:#11170d;border-color:#c6f36b}.rest-reset{display:block;width:100%;padding:5px!important;margin-top:5px;background:transparent!important;border:0!important;color:#9ba99f!important;font-size:10px!important}\n@media(max-width:520px){body #restClock.rest-clock{right:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:140px;padding:8px;border-radius:18px}.rest-ring-wrap{width:100px;height:100px}.rest-ring-center strong{font-size:23px}.pager-swipe-hint{max-width:110px}}\n";document.head.appendChild(workoutUiStyle);
var originalDraw=draw;
state.settings=state.settings||{calorieTarget:2300,proteinTarget:130};
/* Use the Smith variation for the higher-rep hypertrophy chest day. */
days.C.items[0][0]='Smith-machine bench press';
days.A.items[1][0]='Chest-supported machine row';
days.C.items[3][0]='Incline DB curl (hammer up, supinated down)';
days.T.items.push(['Farmer carry',2,30,45,'seconds']);
var warm={
 A:['3–4 min easy treadmill walk or bike','Arm circles × 8 each way','Scapular push-ups × 8','Unloaded shoulder-blade retractions × 6–8','Bench: empty bar × 8–10, then ~50% working weight × 4–5; optional ~70% × 2 only if needed'],
 B:['3–4 min easy treadmill walk or bike','Scapular pull-ups or active-hang depressions × 6–8','Thoracic rotations × 6 each side','First vertical pull: 1–2 easy ramp-up sets'],
 L:['4–5 min easy bike or treadmill walk','Leg swings × 8 each direction per leg','Ankle rocks × 8 each side','Bodyweight squats × 8; unloaded hip hinges × 6','2–3 submaximal jumps with full reset','First loaded leg lift: 2 easy ramp-up sets'],
 C:['3–4 min easy treadmill walk or bike','Arm circles × 8 each way','Wall slides × 8','Scapular push-ups × 6–8','Bench: empty bar × 8–10, then ~50% working weight × 4–5; optional ~70% × 2 only if needed'],
 T:['2–3 min easy walk or bike','Shoulder circles × 8 each way','Shoulder-blade squeezes × 8','Wrist open/close × 10','One light rehearsal set for the first movement']
};

var formGuides={
 'Bench press':{type:'press',setup:'Eyes under the bar; feet planted; shoulder blades gently retracted and set against the bench. Use a grip that keeps wrists stacked over forearms.',steps:'Unrack with control. Lower toward the lower-to-mid chest while elbows track roughly 30–60° from the torso. Touch softly, then press up and slightly back over the shoulders.',cues:['Keep glutes on the bench and feet firmly planted.','Keep wrists stacked; do not let them fold backward.','Use a repeatable pain-free depth; do not bounce off the chest.'],avoid:'Flaring elbows straight out, bouncing, lifting hips, or forcing painful shoulder depth.',rom:'Use the deepest controlled touch that your shoulder comfort and setup allow.'},
 'Bench press (volume)':{type:'press',setup:'Same setup as strength bench. A slightly closer grip or Smith machine is fine if it improves control and comfort.',steps:'Lower smoothly for about 2 seconds, pause briefly without relaxing, then press while maintaining upper-back position.',cues:['Prioritize controlled reps and a consistent touch point.','Stop 1–2 reps before form breaks down.','Do not chase extra depth by losing shoulder position.'],avoid:'Turning volume sets into grinders or bouncing.',rom:'Controlled full range; no forced stretch.'},
 'Smith-machine bench press':{type:'press',setup:'Set bench so the bar touches lower-to-mid chest. Align the Smith bar path with a comfortable wrist/elbow position; set safeties just below your normal bottom position.',steps:'Unhook with wrists stacked. Lower under control to a comfortable chest touch, then press smoothly along the fixed track.',cues:['Keep shoulder blades stable against the bench.','Keep elbows slightly tucked rather than flared.','Use safeties and test the rack/unrack path before loading.'],avoid:'Setting the bench too far forward/back, bouncing, or using a forced painful bottom position.',rom:'Use a deep, comfortable touch while shoulders stay stable.'},
 'Chest-supported row':{type:'row',setup:'Adjust chest pad so you can reach forward without shoulders being forced painfully forward. Feet braced; neutral wrist.',steps:'Reach with shoulder blades, then drive elbows back. Pause briefly with shoulder blades moving naturally; lower slowly to a controlled stretch.',cues:['Keep chest on pad; avoid shrugging toward ears.','Lead with elbows, not wrists.','Let shoulder blades protract at the bottom without rounding your low back.'],avoid:'Jerking torso off pad or shortening every rep.',rom:'Allow a controlled reach at the bottom and a strong squeeze without cranking elbows far behind torso.'},
 'Chest-supported machine row':{type:'row',setup:'Use the upright chest-supported row machine shown in the reference photo. Sit facing the machine with sternum against the vertical chest pad, feet planted on the footrests and hands on the low handles. Adjust the seat so you can reach without losing chest-pad contact.',steps:'Begin with arms reaching forward and shoulder blades allowed to protract. Pull both handles toward your lower-to-mid ribs by driving elbows back, keeping your chest against the pad. Pause briefly, then let the arms reach forward slowly for a controlled stretch.',cues:['Keep your chest against the vertical pad throughout.','Sit facing the weight-stack/tower; do not face away from the machine.','Lead with elbows and keep wrists neutral.','Allow shoulder blades to move naturally at the stretched start.'],avoid:'Lifting your chest off the pad, rocking your torso, shrugging, or forcing elbows far behind your body.',rom:'Reach forward until the upper back/lats stretch while chest contact remains; finish when elbows reach the torso.'},
 'Incline dumbbell press':{type:'press',setup:'Set bench around 15–30° to bias upper chest without excessive shoulder stress. Feet planted; dumbbells start over upper chest.',steps:'Lower dumbbells slightly outside upper chest with forearms near vertical. Press up and slightly inward without clanking weights.',cues:['Keep shoulder blades stable and ribs controlled.','Use a comfortable deep stretch; stop before front-shoulder discomfort.','Keep wrists stacked over elbows.'],avoid:'Very steep bench angle, bouncing from bottom, or forcing dumbbells together.',rom:'Deepest pain-free position with upper arm controlled; do not chase extreme stretch.'},
 'Cable lateral raise':{type:'raise',attachment:'Single D-handle on the lowest pulley setting; use one handle per arm and train one side at a time.',setup:'Set pulley low. Stand side-on, hold the D-handle with a soft elbow bend; use the free hand for support if helpful.',steps:'Raise arm out and slightly forward in the scapular plane to around shoulder height. Lower slowly until the delt is lengthened without resting the stack.',cues:['Lead with elbow; keep wrist neutral.','Keep torso quiet and shoulder away from ear.','Use a load that allows smooth control.'],avoid:'Swinging, shrugging hard, or turning it into a trap-dominant movement.',rom:'Use the largest comfortable arc without pinching.'},
 'EZ-bar preacher curl':{type:'curl',setup:'Set the preacher bench so the pad supports the backs of your upper arms up toward the armpits. Take the angled EZ-bar grips at a comfortable shoulder-width position; wrists stay aligned with the forearms.',steps:'Begin near full elbow extension without snapping into lockout. Curl the EZ bar toward your shoulders while keeping upper arms planted on the pad. Squeeze briefly, then lower for 2–3 seconds through the same arc.',cues:['Keep both upper arms in contact with the pad.','Use the EZ bar angled grips; let wrists sit naturally.','Do not lift elbows or roll shoulders forward to finish.','Control the stretched bottom; do not bounce.'],avoid:'Using momentum, lifting the elbows off the pad, overextending the elbows, or dropping the eccentric.',rom:'Lower to a deep, comfortable elbow extension while keeping tension and avoiding a hard lockout.'},
 'Incline DB curl (hammer up, supinated down)':{type:'curl',setup:'Set an incline bench around 45–60°. Sit back with head and upper back supported, feet planted, and one dumbbell in each hand. Start with palms facing each other in a neutral hammer grip.',steps:'Keep upper arms hanging slightly behind your torso and elbows quiet. Curl upward with palms facing each other. At the top, rotate both forearms into a palms-up supinated position; lower slowly with palms up. At the bottom, rotate back to neutral before the next rep.',cues:['Hammer/neutral grip on the way up.','Rotate to palms-up only at the top, then use a supinated eccentric.','Keep elbows mostly fixed and shoulders relaxed.','Use lighter loads than a standard incline curl; the rotation should be smooth.'],avoid:'Swinging, letting elbows drift forward, rotating under load abruptly, or losing control at the stretched bottom.',rom:'Use a controlled full elbow range; stop short of any uncomfortable biceps tendon or shoulder stretch.'},
 'Pull-up / assisted pull-up':{type:'pull',setup:"Use a pronated (overhand), closed grip with hands just outside shoulder width—about 1.1–1.3× shoulder width, not an extreme wide grip. Wrap thumbs around the bar. Start in a controlled full hang with elbows straight and shoulders naturally elevated; ribs stacked and legs quiet.",steps:"From the hang, allow the shoulder blades to upwardly rotate. Initiate the pull by drawing them down as elbows bend. Drive elbows down and slightly toward your sides; keep the bar path close. Rise until the chin clearly passes the bar without craning the neck. Lower smoothly until elbows are straight and you regain the controlled hang.",cues:["Hands just outside shoulder width; wrists straight and grip symmetrical.","Think elbows down toward your front pockets, not flared straight sideways.","Keep ribs down, glutes lightly engaged and legs still; a slight hollow-body position is fine.","Let scapulae move naturally: upward rotation at the bottom, then downward rotation/depression as you pull.","Use identical mechanics on a regular bar, assisted machine, bodyweight or weighted pull-up; assistance only changes resistance."],avoid:"Very wide grip, behind-neck pulling, kipping, kicking, shrugging throughout the rep, craning the chin, or cutting off the controlled bottom position.",rom:"Start from a comfortable full hang with straight elbows and controlled shoulders; finish with chin clearly above the bar. Do not force a painful passive hang or exaggerated chest-to-bar finish."},
 'Seated cable row':{type:'row',attachment:'Close-grip neutral V-handle (two-hand parallel grip). A medium neutral MAG-style handle is also suitable; avoid an excessively wide bar for this row.',setup:'Sit tall with knees softly bent, feet braced and neutral spine. Start with arms extended and shoulders allowed to reach.',steps:'Pull handle toward lower ribs/upper abdomen, elbows travel back. Pause, then reach forward slowly without collapsing lumbar posture.',cues:['Move shoulder blades naturally.','Keep torso mostly still; no rocking for momentum.','Keep wrists straight.'],avoid:'Excessive backward lean or rounding lower back to gain reach.',rom:'Reach forward from shoulders while spine stays neutral.'},
 'Machine shoulder press':{type:'press',setup:"Use the selectorized overhead press machine. Adjust the seat so handles begin around shoulder level or slightly below, with forearms close to vertical and wrists stacked over elbows. Keep back and head supported, feet planted, and use a comfortable neutral or pronated grip according to the machine.",steps:"Press upward along the machine’s natural arc until arms are nearly straight without aggressively shrugging or losing back support. Lower under control until handles return to the deepest comfortable start position while shoulders remain supported and pain-free.",cues:["Seat height sets the bottom position: handles around shoulder level, not down at the upper chest.","Keep forearms aligned under the handles and wrists neutral.","Keep ribs stacked and back against the pad; do not arch to finish.","Allow natural scapular upward rotation as arms rise; do not forcibly pin shoulder blades down."],avoid:"Starting too deep, letting wrists fold back, flaring ribs, lifting off the pad, or forcing a fixed range that pinches the shoulder.",rom:"Lower to around shoulder height or the deepest comfortable position the machine allows; press to near-full elbow extension without forcing a hard lockout."},
 'Reverse pec deck':{type:'fly',setup:'Face the pad; adjust seat so handles are around shoulder height. Keep chest supported and elbows softly bent.',steps:'Sweep arms out/back in a wide arc. Pause briefly, then return slowly until rear delts are stretched without shoulder rolling forward excessively.',cues:['Think upper arms moving, not hands yanking.','Keep neck relaxed.','Use light enough load to avoid momentum.'],avoid:'Shrugging, swinging, or forcing hands far behind torso.',rom:'Controlled reach forward and open to a comfortable rear-delt contraction.'},
 'Rope triceps pushdown':{type:'triceps',attachment:'Rope attachment on the high pulley. Separate the rope ends slightly at lockout; a short straight bar is a reasonable alternative if the rope is unavailable.',setup:'Set cable high with rope. Stand tall, elbows near sides, wrists neutral.',steps:'Extend elbows until arms are straight without snapping lockout; separate rope ends slightly. Return slowly while upper arms stay mostly still.',cues:['Keep shoulders relaxed.','Move at the elbow; avoid leaning bodyweight onto rope.','Control the return.'],avoid:'Elbows drifting forward/back on every rep or torso swinging.',rom:'Bend elbows enough to feel triceps lengthen without shoulder discomfort.'},
 'Countermovement jump':{type:'jump',setup:'Stand balanced, feet around hip-to-shoulder width. Use an arm swing if it is part of your standard test.',steps:'Dip quickly to a comfortable countermovement, reverse direction explosively, jump tall, then land quietly with knees tracking over toes.',cues:['Max intent; stop sets when jump height or landing quality drops.','Land softly and regain balance.','Rest enough between reps for near-max output.'],avoid:'Chasing fatigue, stiff noisy landings, or knees collapsing inward.',rom:'Use a natural dip depth that lets you reverse explosively.'},
 'Approach jump':{type:'jump',setup:'Use a repeatable 2–3 step approach and take-off pattern. Clear the landing area.',steps:'Build controlled speed, plant decisively, swing arms, drive upward, then land balanced with hips/knees flexing.',cues:['Practice the same approach each rep.','Prioritize maximal jump quality, not conditioning.','Full recovery between efforts.'],avoid:'Slipping, uncontrolled take-off, or repeated jumps when fatigued.',rom:'Use your natural plant and dip; no forced positions.'},
 'Box jump':{type:'jump',setup:'Choose a stable, non-slip box height you can clear easily without an exaggerated knee tuck. Stand about one foot-length from the box, feet hip-width, and make sure the landing surface and space behind you are clear.',steps:'Load hips and arms with a small countermovement, then jump vertically and slightly forward onto the box. Land with both feet fully on the box, knees tracking over toes and hips flexed to absorb impact. Stand tall to finish, then step down one foot at a time; do not jump down.',cues:['Every rep is a crisp, maximal-intent jump—not a conditioning set.','Use the same take-off stance and landing standard each rep.','Choose a height that allows a quiet, balanced landing without pulling knees dramatically toward the chest.','Rest 90–150 seconds between sets; stop if jump quality or landing control drops.'],avoid:'Chasing box height by tucking knees, landing on the toes/edge, collapsing knees inward, or rebounding straight into the next rep.',rom:'Land fully on the box with hips and knees flexed; step down under control. Box height is a skill target, not a direct measurement of vertical jump height.'},
 'Pogo jumps':{type:'jump',setup:'Stand tall with feet under hips, knees soft, trunk braced.',steps:'Bounce from ankles with short ground contacts. Keep amplitude modest and rhythm springy.',cues:['Think stiff-but-not-locked ankles.','Keep contacts quiet and quick.','Stop if Achilles, shin or foot pain appears.'],avoid:'Deep squatting each rep or letting knees cave in.',rom:'Small elastic ankle motion; this is not a maximal-height jump.'},
 'Smith-machine squat':{type:'squat',setup:'Set bar across upper traps (not neck), feet positioned to allow a comfortable squat on the fixed track. Set safeties and test unloaded.',steps:'Brace, sit down between hips while knees track over toes. Descend as far as you can maintain foot pressure and neutral trunk, then drive up.',cues:['Keep whole foot planted: heel, big toe, little toe.','Knees track in line with toes.','Brace before each rep; avoid relaxing at the bottom.'],avoid:'Heels lifting, knees collapsing, bouncing, or forcing depth that causes pelvic/lumbar loss of control.',rom:'Use the deepest stable, pain-free depth your mobility permits.'},
 'Dumbbell Romanian deadlift':{type:'hinge',setup:'Hold dumbbells close to thighs, feet hip-width, knees softly bent. Brace trunk and set shoulders.',steps:'Push hips back while DBs slide close down legs. Stop when hamstrings are strongly tensioned and spine remains neutral; drive hips forward to stand.',cues:['Hinge at hips; knees bend only slightly.','Keep weights close to legs.','Finish tall without leaning back.'],avoid:'Squatting the movement, rounding lower back, or chasing floor depth.',rom:'End range is set by hamstring tension and neutral spine—not how low DBs reach.'},
 'Bulgarian split squat':{type:'squat',setup:'Set rear foot on a stable bench/step; front foot far enough forward to keep heel planted. Use support lightly for balance if needed.',steps:'Lower under control, letting front knee travel naturally over toes while hips descend. Drive through whole front foot to rise.',cues:['Keep pelvis square and torso position consistent.','Use a stance that feels stable.','Start bodyweight until balance and depth are reliable.'],avoid:'Narrow tightrope stance, pushing off rear leg, or letting front heel lift.',rom:'Use a deep comfortable range while front foot remains planted.'},
 'Standing calf raise':{type:'calf',setup:'Set shoulders under pads, balls of feet on platform, heels free. Use safety handles and stable foot placement.',steps:'Lower heels under control into a comfortable stretch, pause briefly, then rise onto toes and squeeze without bouncing.',cues:['Use full controlled ankle range.','Keep knees softly straight (not hyperlocked).','Pause in stretched and shortened positions.'],avoid:'Bouncing, partial fast reps, or rolling ankles outward.',rom:'Deep stretch only while ankle/Achilles remain comfortable.'},
 'Hanging knee raise':{type:'abs',setup:'Hang from secure bar with shoulders active; begin with knees slightly bent. Use a captain-chair machine if grip limits core work.',steps:'Curl pelvis upward and bring knees toward torso; lower slowly until hips return without swinging.',cues:['Think curl pelvis, not simply lift thighs.','Exhale as you curl up.','Control swing between reps.'],avoid:'Kipping, swinging legs, or arching lower back to create momentum.',rom:'Use the largest range you can control without swinging.'},
 'Kneeling cable crunch':{type:'abs',attachment:'Rope attachment on the high pulley. Hold the rope ends beside your temples; do not pull it down with your arms.',setup:'Kneel facing high cable with rope by temples. Keep hips stacked over knees and hold rope lightly.',steps:'Flex spine by bringing ribcage toward pelvis; hips remain mostly fixed. Return slowly until abs lengthen.',cues:['Think sternum toward pelvis.','Do not turn it into a hip hinge.','Exhale during the crunch.'],avoid:'Pulling with arms or sitting hips back to move the stack.',rom:'Use controlled spinal flexion; no yanking into end range.'},
 'Lat pulldown':{type:'pull',attachment:'Use the long lat-pulldown bar with a medium pronated (overhand) grip, about shoulder-width to 1.3× shoulder-width. Start with the straight section rather than an extreme-wide grip; use angled ends only if they feel better on your wrists. A neutral-grip attachment is a sound alternative if it gives you a more comfortable shoulder path.',setup:'Secure thighs under pads, sit tall and lean back only slightly. Brace your torso and begin with arms long overhead.',steps:'Allow the shoulder blades to rotate upward as you reach. Pull the elbows down toward your sides and bring the bar to the upper chest without turning the movement into a row. Return overhead slowly.',cues:['Think elbows down, hands as hooks.','Keep the torso angle nearly fixed; no rocking to move the load.','Use a controlled overhead stretch and full elbow extension.','Choose a grip that lets shoulders move comfortably; extreme width is unnecessary.'],avoid:'Pulling behind the neck, leaning far back, using momentum, or cutting off the overhead stretch.',rom:'Reach overhead as far as comfortable without painful pinching, then pull to upper chest with elbows down.'},
 'Pec deck fly':{type:'fly',setup:'Use the pec-deck machine with two hand-grip handles (not the version with forearm/elbow pads). Adjust the seat so your hands, elbows and shoulders sit roughly on the same horizontal plane when gripping the handles. Sit with your back against the backrest, feet planted, chest comfortably lifted, and elbows softly bent.',steps:'Start with the handles opened until you feel a clear but comfortable stretch across the chest. Sweep both handles forward in a wide arc, as if hugging a large tree, keeping the elbow bend nearly fixed. Bring the handles close together in front of mid-chest, pause and squeeze, then return slowly under control.',cues:['Grip the handles; your forearms do not rest on foam pads.','Keep a small, consistent bend in both elbows rather than turning the fly into a press.','Keep your back on the pad and shoulders relaxed; let the shoulder blades move naturally.','Set the machine start limiter so the handles do not pull your upper arms excessively behind your torso.','Use a light enough load to control the full arc without momentum.'],avoid:'Using a pad-supported pec-deck technique, straightening and rebending the elbows, shrugging, bouncing, or forcing an excessive shoulder stretch.',rom:'Open until you feel a strong chest stretch while the front of the shoulders remains comfortable; do not force the handles farther back.'},
 'Overhead cable triceps extension':{type:'triceps',attachment:'Default: rope on the high pulley, held with both hands. A pair of independent D-handles is an equally valid alternative if that lets your elbows and wrists find a more natural path; no attachment is inherently more hypertrophic.',setup:'Face away from the high pulley, step forward into a staggered stance and bring the rope behind your head. Keep ribs stacked, glutes lightly braced and upper arms elevated beside your head.',steps:'Bend your elbows so the rope travels behind your head, allowing a deep but comfortable triceps stretch. Extend your elbows to bring the hands forward/up without turning it into a shoulder press; return slowly.',cues:['Keep upper arms mostly fixed and elbows pointing generally forward.','Let the rope ends separate naturally as you extend; do not force them apart.','Use a load that preserves the overhead position and controlled stretch.','Keep lower back from arching to finish reps.'],avoid:'Flaring elbows excessively, shortening the stretched position, arching the back, or moving the shoulders to finish the rep.',rom:'Use the deepest comfortable elbow bend with stable shoulders, then extend to near-straight elbows.'},
 'Dumbbell shrugs':{type:'shrug',setup:'Stand tall with DBs at sides, arms long, neck neutral.',steps:'Elevate shoulders mostly straight upward, pause briefly, then lower slowly to a comfortable stretch.',cues:['Think shoulders toward ears, not rolling circles.','Keep head neutral.','Use straps if grip fails before traps.'],avoid:'Rolling shoulders, jerking, or neck jutting forward.',rom:'Full controlled elevation and depression.'},
 'Hammer curls':{type:'curl',setup:'Sit upright on a flat bench with back tall, feet planted and one dumbbell in each hand. Let both arms hang beside your thighs with palms facing inward.',steps:'Curl both dumbbells simultaneously, keeping palms facing each other and upper arms close to your sides. Squeeze without bringing elbows forward, then lower both weights together under control to near-full elbow extension.',cues:['Both arms move at the same time; do not alternate or cross-body curl.','Keep wrists straight and thumbs pointing upward.','Keep shoulders down and torso still.','Use a load that lets both sides move evenly without swinging.'],avoid:'Rocking backward, shrugging, rotating palms upward, or letting elbows drift forward.',rom:'Lower until elbows are comfortably near straight, then curl through the full controlled range.'},
 'Cable crunch (optional)':{type:'abs',setup:'Same kneeling setup as cable crunch; choose a load you can control.',steps:'Curl ribcage toward pelvis, pause, and return slowly.',cues:['Keep hips mostly fixed.','Exhale through the crunch.','Progress reps/load gradually.'],avoid:'Pulling with arms or using momentum.',rom:'Controlled spinal flexion without pain.'},
 'Farmer carry':{type:'carry',setup:'Pick up two challenging but manageable DBs with a hip hinge. Stand tall with ribs stacked and shoulders level.',steps:'Walk with short controlled steps, quiet feet and steady breathing. Set weights down with a hinge; do not drop.',cues:['Grip hard but do not shrug excessively.','Keep trunk upright and avoid leaning side-to-side.','Stop before posture or grip collapses.'],avoid:'Overloading until gait changes, leaning, or holding breath for the entire carry.',rom:'Walk a measured distance/time with consistent posture.'}
};
var demoVideos={
 'Bench press':'barbell-bench-press',
 'Bench press (volume)':'barbell-bench-press',
 'Smith-machine bench press':null,
 'Chest-supported row':'cable-straight-back-seated-row-v-grip',
 'Chest-supported machine row':null,
 'Incline dumbbell press':'dumbbell-incline-bench-press',
 'Cable lateral raise':'cable-lateral-raise',
 'EZ-bar preacher curl':null,
 'Incline DB curl (hammer up, supinated down)':'dumbbell-incline-hammer-curl',
 'Pull-up / assisted pull-up':'pull-up',
 'Seated cable row':'cable-straight-back-seated-row-v-grip',
 'Machine shoulder press':null,
 'Reverse pec deck':'lever-seated-reverse-fly',
 'Rope triceps pushdown':'cable-pushdown-rope-attachment',
 'Smith-machine squat':null,
 'Standing calf raise':'lever-standing-calf-raise',
 'Hanging knee raise':'hanging-leg-hip-raise',
 'Kneeling cable crunch':'cable-kneeling-crunch',
 'Lat pulldown':'cable-pulldown',
 'Pec deck fly':'lever-pec-deck-fly',
 'Overhead cable triceps extension':'cable-rope-high-pulley-overhead-triceps-extension',
 'Dumbbell shrugs':'dumbbell-shrug',
 'Hammer curls':null,
 'Farmer carry':'dumbbell-farmers-walk',
 'Cable crunch (optional)':'cable-kneeling-crunch',
 'Box jump':'box-jump'
};
var localDemoFiles={'barbell-bench-press':'demo-4.mp4','cable-lateral-raise':'demo-19.mp4','cable-pushdown-rope-attachment':'demo-23.mp4','cable-rope-high-pulley-overhead-triceps-extension':'demo-24.mp4','dumbbell-incline-bench-press':'demo-42.mp4','dumbbell-shrug':'demo-51.mp4','lever-pec-deck-fly':'demo-70.mp4','lever-standing-calf-raise':'demo-74.mp4','cable-pulldown':'demo-16.mp4','cable-straight-back-seated-row-v-grip':'demo-28.mp4'};
var demoLabels={
 'Smith-machine bench press':'Barbell bench demonstration · Smith-machine setup differs',
 'Chest-supported row':'Seated cable row demonstration · chest-supported machine setup differs',
 'Machine shoulder press':'Selectorized shoulder-press machine demonstration · match your machine seat and handle path',
 'Smith-machine squat':'Smith-machine squat demonstration · set safeties and foot position for your machine',
 'Chest-supported machine row':'Vertical row machine demonstration · adjust seat and chest pad to match your machine',
 'Incline DB curl (hammer up, supinated down)':'Two-part demonstration: neutral-grip incline curl on the way up, then supinated incline curl on the way down'
};
var youtubeDemos={
 'Countermovement jump':{id:'85FvMEHl3Vo',title:'Countermovement / vertical jump · Catalyst Athletics'},
 'Approach jump':{id:'A5LAxy-fD0I',title:'Volleyball approach jump · Drees Performance Training'},
 'Pogo jumps':{id:'j0nl5dWuqN4',title:'Pogo jumps · Runna'},
 'Smith-machine squat':{id:'3PpzYOubZ5A',title:'Smith-machine squat · Gerardi Performance Training'},
 'Dumbbell Romanian deadlift':{id:'QFbZevA7dps',title:'Dumbbell Romanian deadlift · NASM'},
 'Bulgarian split squat':{id:'hiLF_pF3EJM',title:'Bulgarian split squat · ATHLEAN-X'},
 'Pec deck fly':{id:'3jYo5cMU3d4',title:'Handle-style pec deck fly · setup and form'},
 'Machine shoulder press':{id:'Gkk-6q7Rq-s',title:'Selectorized machine shoulder press · DeltaBolic'},
 'Chest-supported machine row':{id:'kBiaTHyKH0Y',title:'Chest-supported machine row · quick technique demo'},
 'Cable lateral raise':{id:'3jwrf7UYpYY',title:'Single-arm low-cable lateral raise · Red Dot Fitness'},
 'EZ-bar preacher curl':{id:'Zbs3ko8ycyg',title:'EZ-bar preacher curl · PureGym demonstration'},
 'Box jump':{id:'HCIq4Yc4PXs',title:'Box jump · Barbell Logic quick technique guide'},
 'Farmer carry':{id:'nqGfgIVteoM',title:'Dumbbell farmer carry · setup and walking demonstration',start:70,end:120}
};
function demoVideo(name){
 if(name==='Incline DB curl (hammer up, supinated down)')return '<div class="exercise-demo"><div class="demo-heading">Two grip positions · combine these phases</div><div class="demo-video-grid"><div><video controls autoplay muted loop playsinline webkit-playsinline preload="auto" poster="https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-incline-hammer-curl.jpg"><source src="https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-incline-hammer-curl.mp4" type="video/mp4"></video><p class="small">Concentric · hammer grip up</p></div><div><video controls autoplay muted loop playsinline webkit-playsinline preload="auto" poster="https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/dumbbell-incline-curl.jpg"><source src="/Fitness-/exercise-demos/demo-43.mp4" type="video/mp4"><source src="https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/dumbbell-incline-curl.mp4" type="video/mp4"></video><p class="small">Eccentric · palms-up lower</p></div></div><p class="small">These are separate reference clips for the two halves of your hybrid rep; follow the written grip-change instructions.</p></div>';
 if(name==='Smith-machine bench press')return '<div class="exercise-demo"><div class="demo-heading">Smith-machine bench press · setup and form clip</div><div class="demo-video-frame"><iframe src="https://player.vimeo.com/video/1009461137" title="Smith-machine bench press · 30-second form guide" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div><p class="small">Short visual reference for bench placement, bar path and controlled reps. Set the Smith safeties just below your normal bottom position.</p></div>';
 if(name==='Cable lateral raise')return '<div class="exercise-demo"><div class="demo-heading">3D movement guide · single-arm low-cable lateral raise</div><svg viewBox="0 0 220 132" role="img" aria-label="Animated single-arm low cable lateral raise" style="width:100%;max-width:360px;height:auto"><path d="M12 112 H208" stroke="#46564b" stroke-width="2"/><rect x="13" y="69" width="15" height="42" rx="3" fill="#526356"/><circle cx="29" cy="91" r="5" fill="#c6f36b"/><path d="M29 91 L90 103" stroke="#c6f36b" stroke-width="2" stroke-dasharray="4 3"/><circle cx="111" cy="19" r="9" fill="#dce9dc"/><path d="M111 29 L111 76 L94 108 M111 47 L91 61" stroke="#dce9dc" stroke-width="6" stroke-linecap="round" fill="none"/><g class="lateral-arm"><path d="M111 47 L151 74 L177 91" stroke="#c6f36b" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="177" cy="91" r="4" fill="#c6f36b"/><path d="M177 91 L29 91" stroke="#c6f36b" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/></g><text x="8" y="126" fill="#9fb09f" font-size="9">LOW PULLEY · ONE ARM AT A TIME</text><style>@keyframes lateralSweep{0%,100%{transform:rotate(38deg)}50%{transform:rotate(-48deg)}}.lateral-arm{transform-box:view-box;transform-origin:111px 47px;animation:lateralSweep 2.8s ease-in-out infinite}</style></svg><p class="small">Animated movement cue. Keep the working arm slightly forward of the torso.</p></div>';
 if(name==='Chest-supported machine row')return '<div class="exercise-demo"><div class="demo-heading">3D machine reference · vertical chest-supported row</div><img src="https://firebasestorage.googleapis.com/v0/b/personalfinanceai-cursor.appspot.com/o/trainai%2Fcreator-media%2F2026-10-07%2Ftrainai-machine-chest-supported-row-3721a550a0e64bf2.png?alt=media&token=d86c5202-8c4f-4920-b56e-4235d7001734" alt="Vertical chest-supported row machine reference" loading="lazy" style="width:100%;max-width:340px;height:auto;border-radius:12px"><p class="small">Chest remains against the upright pad; pull the handles toward your ribs.</p></div>';
 if(name==='EZ-bar preacher curl')return '<div class="exercise-demo"><div class="demo-heading">3D exercise reference · EZ-bar preacher curl</div><img src="https://d3d2ynhodh9o1z.cloudfront.net/exercises/preacher-curl.gif" alt="Looping preacher curl demonstration" loading="lazy" style="width:100%;max-width:340px;height:auto;border-radius:12px"><p class="small">Keep upper arms supported on the preacher pad and control the full eccentric.</p></div>';
 var yt=youtubeDemos[name],slug=demoVideos[name];
 var parts=[];
 if(name==='Hammer curls')parts.push('<div class="exercise-demo"><div class="demo-heading">Seated double-arm hammer curl · original Instagram Reel</div><div class="demo-video-frame"><iframe src="https://www.instagram.com/reel/DBbcURhOOGS/embed/" title="Seated double-arm hammer curl demonstration" loading="lazy" allowtransparency="true" allowfullscreen></iframe></div><p class="small"><a href="https://www.instagram.com/reel/DBbcURhOOGS/?xtok=MWt2c3Q5MnNoZmVhaA==" target="_blank" rel="noopener">Open the original Reel on Instagram</a></p></div>');
 if(yt){
  var clip=yt.start!=null?'?start='+yt.start+'&end='+yt.end:'';
  parts.push('<div class="exercise-demo"><div class="demo-heading">Filmed demonstration · '+esc(yt.title)+'</div><div class="demo-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+yt.id+clip+'" title="'+esc(yt.title)+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="small">Filmed exercise-specific reference. Use the written setup and technique cues below.</p></div>');
 }
 if(slug){
  var localFile=localDemoFiles[slug];
  var url=localFile?'/Fitness-/exercise-demos/'+localFile:'https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/male/'+slug+'.mp4';
  var localNote=slug==='cable-pulldown'?'Wide-grip cable pulldown 3D variation; match your programmed grip and machine setup.':slug==='cable-straight-back-seated-row-v-grip'?'Seated V-grip cable row 3D demonstration; match the cable station and neutral-grip handle.':(demoLabels[name]||'Looping 3D movement demonstration with highlighted working muscles. Follow the written setup and technique cues below.');
  parts.push('<div class="exercise-demo"><div class="demo-heading">3D exercise demonstration</div><video controls autoplay muted loop playsinline webkit-playsinline preload="metadata" '+(localFile?'':' poster="https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/male/'+slug+'.jpg"')+'><source src="'+url+'" type="video/mp4">Your browser does not support video.</video><p class="small">'+esc(localNote)+'</p></div>');
 }
 return parts.length?parts.join(''):'';
}
function renderFormGuide(name){
 var g=formGuides[name];if(!g)return '';
 var graphic='';

 return '<details class="form-guide" open><summary>Visual form guide · demonstration, setup & execution</summary><div class="form-layout">'+demoVideo(name)+''+(graphic?'<div class="form-graphic">'+graphic+'</div>':'')+'<div><b>1 · Setup</b><p>'+esc(g.setup)+'</p>'+(g.attachment?'<b>Recommended attachment</b><p>'+esc(g.attachment)+'</p>':'')+'<b>2 · Rep execution</b><p>'+esc(g.steps)+'</p><b>3 · Key checkpoints</b><ul>'+g.cues.map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul><b>Range of motion / stretch</b><p>'+esc(g.rom)+'</p><b>Common mistakes</b><p>'+esc(g.avoid)+'</p><p class="small">Technique guide, not individualized medical advice. Machine geometry and limb proportions vary. Stop for sharp pain, numbness or instability; ask a qualified coach to check unfamiliar/heavy lifts.</p></div></div></details>';
}

var specific={
 'Bench press':['Empty bar × 8–10','~50% work weight × 4–5; optional ~70% × 2 only if the jump to working weight feels too large'],
 'Bench press (volume)':['Empty bar × 8–10','~50% work weight × 4–5; no third set unless the jump to working weight feels unusually large'],
 'Smith-machine bench press':['Light Smith bar × 8–10','~50% work load × 4–5; optional ~70% × 2 only if the jump feels too large'],
 'Farmer carry':['One short, easy practice carry'],
 'Chest-supported row':['Very light × 8–10','~50% working load × 4–5'],
 'Chest-supported machine row':['Very light × 8–10','~50% working load × 4–5'],
 'Incline DB curl (hammer up, supinated down)':['Very light DBs × 8–10','~50% working load × 4–5'],
 'Incline dumbbell press':['Light DBs × 8–10','~50% working load × 4–5'],
 'Cable lateral raise':['One light feeler set × 10–12 each side'],
 'EZ-bar preacher curl':['Light × 8–10','~50% working load × 4–5'],
 'Pull-up / assisted pull-up':['Scapular pulls × 5; easy assisted reps × 3–5'],
 'Seated cable row':['One light feeler set × 8–10','~50% working load × 4–5 if needed'],
 'Machine shoulder press':['Light × 8–10','~50% working load × 4–5'],
 'Reverse pec deck':['One light feeler set × 8–10; skip if already warm'],
 'Rope triceps pushdown':['One light feeler set × 8–10'],
 'Smith-machine squat':['Empty/light bar × 8–10','~50% working load × 4–5; optional ~70% × 2 only if the jump feels too large'],
 'Dumbbell Romanian deadlift':['Light DBs × 8','~50% working load × 4–5'],
 'Bulgarian split squat':['Bodyweight × 5 each leg'],
 'Standing calf raise':['One light feeler set × 8–10'],
 'Hanging knee raise':['Easy knee raises × 5 if needed'],
 'Kneeling cable crunch':['One light feeler set × 8–10'],
 'Lat pulldown':['One light feeler set × 8–10','~50% working load × 4–5 if needed'],
 'Pec deck fly':['One light feeler set × 8–10'],
 'Overhead cable triceps extension':['One light feeler set × 8–10'],
 'Dumbbell shrugs':['One light feeler set × 8–10'],
 'Hammer curls':['One light feeler set × 8–10'],
 'Box jump':['2–3 low, submaximal practice jumps; then 2 working sets with full recovery'],
 'Cable crunch (optional)':['One light feeler set × 8–10']
};
state.warmChecks=state.warmChecks||{};state.recovery=state.recovery||[];state.nutrition=state.nutrition||[];state.activities=state.activities||[];state.waist=state.waist||[];
function checked(k){return state.warmChecks[k]?'checked':''}
function sameExerciseLog(log,name){return log.name===name||(name==='Chest-supported machine row'&&log.name==='Chest-supported row')}
function enhanceWorkout(){
 var key=today()+day, html='<div class="card warm-card"><h3>Day-specific warm-up</h3><ul class="warm-bullets">';
 (warm[day]||[]).forEach(function(x,i){var k=key+'-g'+i;html+='<li><label class="warmcheck"><input type="checkbox" data-warmkey="'+k+'" '+checked(k)+'> '+esc(x)+'</label></li>'});
 html+='</ul></div>'; if(day==='L') html+='<div class="card jump-note"><h3>Jump progression & measurement</h3><p class="small">Countermovement jumps are your repeatable vertical-jump performance marker. Box jumps are programmed as a low-volume power drill with a measurable box-height target. Start with a box you can clear while landing in a modest quarter-squat—not by pulling your knees to your chest. Once all 6 reps are crisp and quiet for two lower sessions in a row, raise the box by the smallest available increment (ideally 2–4 in). If you need a deeper tuck, land noisily, or lose balance, lower it again. Log box height in inches in the Height field; step down, never jump down. Box height is not the same as vertical-jump height, so keep recording your best countermovement jump separately in Progress.</p></div>'; $('exercises').insertAdjacentHTML('afterbegin',html);
 document.querySelectorAll('[data-warmkey]').forEach(function(el){el.onchange=function(){state.warmChecks[el.dataset.warmkey]=el.checked;save()}});
 document.querySelectorAll('#exercises .exercise').forEach(function(card,i){
  var title=card.querySelector('b');if(!title)return;var name=title.textContent,items=specific[name]||['One easy feeler set × 8–10; a second easy ramp-up set only if the working-load jump is substantial'];
  var block='<div class="exercise-warmups"><b>Warm-up sets · not logged</b><ul>'+items.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  card.insertAdjacentHTML('beforeend',block+renderFormGuide(name));
 });
 document.querySelectorAll('[data-warmkey]').forEach(function(el){el.onchange=function(){state.warmChecks[el.dataset.warmkey]=el.checked;save()}});
 document.querySelectorAll('#exercises .setrow').forEach(function(el){el.style.display='none'});
 document.querySelectorAll('#exercises .log').forEach(function(el){el.style.display='none'});
 document.querySelectorAll('#exercises .exercise').forEach(function(card,i){
  var name=card.querySelector('b').textContent,ex=days[day].items[i],n=ex[1],last=state.logs.filter(function(l){return sameExerciseLog(l,name)}).slice(-1)[0];
  var isBox=name==='Box jump',isCarry=name==='Farmer carry',isPogo=name==='Pogo jumps';
  var rows='<div class="worksets"><b>Working sets · logged individually</b>';
  for(var s=1;s<=n;s++){
   var prev=state.logs.filter(function(l){return sameExerciseLog(l,name)}).slice(-n)[s-1];
   if(isBox) rows+='<div class="setrow-v2"><span>Set '+s+'</span><label>Box height (in)<input type="number" step=".5" data-v2height="'+s+'" placeholder="'+(prev&&prev.boxHeightIn!=null?esc(prev.boxHeightIn):'e.g. 20')+'"></label><label>Reps<input type="number" min="1" data-v2reps="'+s+'" placeholder="Reps"></label><label>Landing quality (0–10)<input type="number" min="0" max="10" data-v2quality="'+s+'" placeholder="10"></label><button class="v2save" data-v2set="'+s+'">Save set</button></div>';
   else if(isCarry) rows+='<div class="setrow-v2"><span>Set '+s+'</span><label>Load / hand ('+esc(ex[4])+')<input type="number" min="0" step=".5" data-v2load="'+s+'" placeholder="'+(prev?esc(prev.load):'Load')+'"></label><label>Time (sec)<input type="number" min="1" step="1" data-v2time="'+s+'" placeholder="Seconds"></label><label>Distance (m)<input type="number" min="0" step=".5" data-v2distance="'+s+'" placeholder="Optional"></label><button class="v2save" data-v2set="'+s+'">Save set</button></div>';
   else if(isPogo) rows+='<div class="setrow-v2"><span>Set '+s+'</span><label>Contacts<input type="number" min="1" step="1" data-v2reps="'+s+'" placeholder="Contacts"></label><label>Quality (0–10)<input type="number" min="0" max="10" data-v2quality="'+s+'" placeholder="10"></label><button class="v2save" data-v2set="'+s+'">Save set</button></div>';
   else rows+='<div class="setrow-v2"><span>Set '+s+'</span><label>Load<input type="number" step=".5" data-v2load="'+s+'" placeholder="'+(prev?esc(prev.load):'Load')+'"></label><label>Reps<input type="number" min="1" data-v2reps="'+s+'" placeholder="Reps"></label><label>RIR<input type="number" min="0" max="10" data-v2rir="'+s+'" placeholder="RIR"></label><button class="v2save" data-v2set="'+s+'">Save set</button></div>';
  }
  rows+='</div>';card.insertAdjacentHTML('beforeend',rows);
  card.querySelectorAll('.v2save').forEach(function(btn){btn.onclick=function(){
   var setNo=+btn.dataset.v2set,loadEl=card.querySelector('[data-v2load="'+setNo+'"]'),repsEl=card.querySelector('[data-v2reps="'+setNo+'"]'),rirEl=card.querySelector('[data-v2rir="'+setNo+'"]'),heightEl=card.querySelector('[data-v2height="'+setNo+'"]'),timeEl=card.querySelector('[data-v2time="'+setNo+'"]'),distanceEl=card.querySelector('[data-v2distance="'+setNo+'"]'),qualityEl=card.querySelector('[data-v2quality="'+setNo+'"]');
   var load=loadEl?loadEl.value:'',reps=repsEl?+repsEl.value:0,rir=rirEl?rirEl.value:'',height=heightEl?heightEl.value:'',time=timeEl?timeEl.value:'',distance=distanceEl?distanceEl.value:'',quality=qualityEl?qualityEl.value:'';
   if(isBox&&(height===''||!reps||quality===''||+quality<0||+quality>10)){alert('Enter box height, reps and landing quality (0–10).');return}
   if(isCarry&&(load===''||time===''||+time<=0)){alert('Enter load per hand and carry time. Distance is optional.');return}
   if(isPogo&&(!reps||quality===''||+quality<0||+quality>10)){alert('Enter ground contacts and quality (0–10).');return}
   if(!isBox&&!isCarry&&!isPogo&&(load===''||!reps||rir===''||+rir<0||+rir>10)){alert('Enter load, reps and RIR (0–10).');return}
   var old=state.logs.findIndex(function(l){return l.date===today()&&l.day===day&&sameExerciseLog(l,name)&&l.set===setNo&&!l.warmup});
   var item={date:today(),day:day,name:name,set:setNo,load:isBox||isPogo?null:(load===''?null:+load),reps:isCarry?null:reps,rir:rir===''?null:+rir,unit:ex[4],warmup:false,updatedAt:new Date().toISOString()};
   if(isBox){item.metricType='box_height';item.boxHeightIn=+height;item.quality=+quality;item.heightUnit='in';}
   if(isCarry){item.metricType='carry';item.timeSec=+time;item.distanceM=distance===''?null:+distance;item.loadPerHand=+load;}
   if(isPogo){item.metricType='contacts';item.contacts=reps;item.quality=+quality;}
   if(old>=0)state.logs[old]=item;else state.logs.push(item);save();btn.textContent='Saved';drawProgress();updateVolume();
  }});
  var rest=(name.indexOf('jump')>=0||name.indexOf('Jump')>=0)?120:((name.indexOf('press')>=0||name.indexOf('squat')>=0||name.indexOf('row')>=0||name.indexOf('Pull')>=0)?150:75);
  card.insertAdjacentHTML('beforeend','<button class="rest-v2" data-rest="'+rest+'">Start '+rest+'s rest timer</button>');
 });
 document.querySelectorAll('.rest-v2').forEach(function(b){b.onclick=function(){startRest(+b.dataset.rest)}});
}

/* Single-exercise workout flow. Coaching content and exercise markup remain in the DOM unchanged. */
var pagerDay=null,pagerIndex=0;
function mountExercisePager(){
 var host=$('exercises');if(!host)return;
 var cards=Array.prototype.slice.call(host.querySelectorAll(':scope > .exercise'));
 if(!cards.length)return;
 if(pagerDay!==day){pagerDay=day;pagerIndex=0}
 pagerIndex=Math.max(0,Math.min(pagerIndex,cards.length-1));
 host.style.display='block';
 var old=$('exercisePager');if(old)old.remove();
 var nav=document.createElement('div');nav.id='exercisePager';nav.className='exercise-pager';
 nav.innerHTML='<div class="pager-top"><span class="pager-kicker">YOUR SESSION</span><span class="pager-count" id="pagerCount"></span></div><div class="pager-track"><span id="pagerFill"></span></div><div class="pager-controls"><button type="button" id="pagerPrev" aria-label="Previous exercise">← Previous</button><span class="pager-swipe-hint">Swipe to move between exercises</span><button type="button" id="pagerNext">Next exercise →</button></div>';
 var first=cards[0];host.insertBefore(nav,first);
 function syncSlideMedia(activeCard){
  cards.forEach(function(card){
   card.querySelectorAll('.exercise-demo video').forEach(function(video){
    if(card!==activeCard){video.pause();return}
    video.muted=true;video.playsInline=true;
    if(video.readyState===0)video.load();
    var play=function(){
     if(card.hidden)return;
     var result=video.play();
     if(result&&typeof result.catch==='function')result.catch(function(){});
    };
    if(video.readyState>=2)play();
    else video.addEventListener('canplay',play,{once:true});
   });
  });
 }
 function show(index){
  pagerIndex=Math.max(0,Math.min(index,cards.length-1));
  cards.forEach(function(card,i){card.hidden=i!==pagerIndex;card.setAttribute('aria-hidden',i===pagerIndex?'false':'true')});
  $('pagerCount').textContent=(pagerIndex+1)+' / '+cards.length+' · '+cards[pagerIndex].querySelector('.row b').textContent;
  $('pagerFill').style.width=((pagerIndex+1)/cards.length*100)+'%';
  $('pagerPrev').disabled=pagerIndex===0;
  $('pagerNext').disabled=pagerIndex===cards.length-1;
  $('pagerNext').textContent=pagerIndex===cards.length-1?'Session end':'Next exercise →';
  syncSlideMedia(cards[pagerIndex]);
 }
 $('pagerPrev').onclick=function(){show(pagerIndex-1)};
 $('pagerNext').onclick=function(){show(pagerIndex+1)};
 cards.forEach(function(card){
  var startX=0,startY=0;
  card.addEventListener('touchstart',function(e){if(!e.touches||!e.touches[0])return;startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
  card.addEventListener('touchend',function(e){
   if(!e.changedTouches||!e.changedTouches[0])return;
   var target=e.target;if(target&&target.closest('input,button,select,textarea,video,summary,a'))return;
   var dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
   if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.25)show(pagerIndex+(dx<0?1:-1));
  },{passive:true});
 });
 show(pagerIndex);
}

/* Historical training analytics built from existing working-set and check-in records. */
var selectedTrendExercise=null;
function addAnalyticsPanel(){
 var progress=$('progressList');if(!progress||$('trainingAnalytics'))return;
 var panel=document.createElement('div');panel.id='trainingAnalytics';panel.className='card training-analytics';
 panel.innerHTML='<div class="analytics-heading"><div><h2>Training analytics</h2><p class="small">Historical trends from your existing logged working sets. Nothing new to enter.</p></div></div><label>Exercise trend<select id="trendExercise"></select></label><div id="exerciseTrend"></div><div class="analytics-divider"></div><h3>Eight-week training volume</h3><p class="small">Logged working sets per week. Warm-ups are excluded.</p><div id="weeklySetTrend"></div>';
 progress.insertAdjacentElement('afterend',panel);
 $('trendExercise').onchange=function(){selectedTrendExercise=$('trendExercise').value;drawExerciseTrend()};
}
function exerciseNamesForAnalytics(){
 var names=Object.values(days).reduce(function(all,d){d.items.forEach(function(x){if(all.indexOf(x[0])<0)all.push(x[0])});return all},[]);
 state.logs.forEach(function(x){if(x.name&&names.indexOf(x.name)<0)names.push(x.name)});
 return names;
}
function trendMetric(log){
 var unit=log.unit||'lb',load=Number(log.load)||0,reps=Number(log.reps)||0;
 if(unit==='lb')return {value:reps>0&&reps<=12?load*(1+reps/30):load,label:'Estimated 1RM (lb)',detail:load+' lb × '+reps};
 if(unit==='in')return {value:load,label:'Box height (in)',detail:load+' in · '+reps+' reps'};
 if(unit==='reps')return {value:reps,label:'Reps per set',detail:reps+' reps'};
 if(unit==='seconds')return {value:reps,label:'Duration (sec)',detail:reps+' sec'};
 return {value:load||reps,label:'Recorded value',detail:load+' '+unit+' × '+reps};
}
function drawExerciseTrend(){
 var box=$('exerciseTrend'),select=$('trendExercise');if(!box||!select)return;
 var name=select.value||selectedTrendExercise;
 var logs=state.logs.filter(function(x){return !x.warmup&&sameExerciseLog(x,name)&&x.date});
 var sessions={};
 logs.forEach(function(log){
  var key=log.date+'|'+(log.day||''),metric=trendMetric(log);
  if(!sessions[key]||metric.value>sessions[key].value)sessions[key]={date:log.date,day:log.day||'',value:metric.value,label:metric.label,detail:metric.detail};
 });
 var points=Object.keys(sessions).map(function(k){return sessions[k]}).sort(function(a,b){return a.date.localeCompare(b.date)}).slice(-16);
 if(!points.length){box.innerHTML='<p class="analytics-empty">No working-set history for this exercise yet. Your future logs will appear here automatically.</p>';return}
 var values=points.map(function(p){return p.value}),min=Math.min.apply(null,values),max=Math.max.apply(null,values);
 if(max===min){min=Math.max(0,min-1);max=max+1}
 var coords=points.map(function(p,i){return {x:points.length===1?160:32+i*256/(points.length-1),y:126-(p.value-min)/(max-min)*88}});
 var path=coords.map(function(p,i){return (i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
 var dots=coords.map(function(p,i){return '<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="4" class="trend-dot"><title>'+esc(points[i].date+' · '+points[i].detail+' · '+points[i].value.toFixed(1)+' '+points[i].label)+'</title></circle>'}).join('');
 var first=points[0].date.slice(5),last=points[points.length-1].date.slice(5),latest=points[points.length-1];
 var best=points.reduce(function(a,b){return b.value>a.value?b:a},points[0]);
 var rows=points.slice().reverse().slice(0,8).map(function(p){return '<div class="trend-row"><span>'+esc(p.date)+'</span><span>'+esc(p.detail)+'</span><b>'+p.value.toFixed(1)+'</b></div>'}).join('');
 box.innerHTML='<div class="trend-summary"><div><span class="small">Latest session</span><b>'+latest.value.toFixed(1)+' <small>'+esc(latest.label)+'</small></b></div><div><span class="small">Best logged</span><b>'+best.value.toFixed(1)+' <small>'+esc(best.label)+'</small></b></div></div><div class="trend-chart"><svg viewBox="0 0 320 160" role="img" aria-label="'+esc(name)+' historical performance trend"><line x1="28" y1="126" x2="292" y2="126" class="trend-axis"/><line x1="28" y1="82" x2="292" y2="82" class="trend-grid"/><line x1="28" y1="38" x2="292" y2="38" class="trend-grid"/><path d="'+path+'" class="trend-line"/>'+dots+'<text x="28" y="148" class="trend-date">'+esc(first)+'</text><text x="292" y="148" text-anchor="end" class="trend-date">'+esc(last)+'</text></svg></div><p class="small">'+points.length+' logged session'+(points.length===1?'':'s')+' shown · '+esc(latest.label)+'. Estimated 1RM is a trend estimate, not a tested max.</p><div class="trend-history">'+rows+'</div>';
}
function isoDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function drawWeeklySetTrend(){
 var box=$('weeklySetTrend');if(!box)return;
 var monday=new Date();monday.setHours(12,0,0,0);monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
 var weeks=[];
 for(var i=7;i>=0;i--){var start=new Date(monday);start.setDate(start.getDate()-i*7);var end=new Date(start);end.setDate(end.getDate()+6);var a=isoDate(start),z=isoDate(end);var count=state.logs.filter(function(x){return !x.warmup&&x.date>=a&&x.date<=z}).length;weeks.push({start:a,count:count})}
 var max=1;weeks.forEach(function(w){if(w.count>max)max=w.count});
 box.innerHTML='<div class="weekly-bars">'+weeks.map(function(w){return '<div class="weekly-bar-col"><b>'+w.count+'</b><div class="weekly-bar-track"><span style="height:'+Math.max(3,w.count/max*100)+'%"></span></div><small>'+w.start.slice(5)+'</small></div>'}).join('')+'</div><div class="weekly-total">'+weeks[weeks.length-1].count+' working sets logged this week · '+weeks.reduce(function(a,w){return a+w.count},0)+' across 8 weeks</div>';
}
function drawAnalytics(){
 var select=$('trendExercise');if(!select)return;
 var names=exerciseNamesForAnalytics(),previous=selectedTrendExercise||select.value;
 select.innerHTML=names.map(function(n){return '<option value="'+esc(n)+'">'+esc(n)+'</option>'}).join('');
 if(names.indexOf(previous)>=0)select.value=previous;else{selectedTrendExercise=names[0]||null;if(names.length)select.value=names[0]}
 selectedTrendExercise=select.value;
 drawExerciseTrend();drawWeeklySetTrend();
}
window.addEventListener('traininghq:local-save',function(){drawAnalytics()});


/* Historical body-composition, recovery, nutrition and activity views. Uses existing arrays only. */
function addWellnessPanels(){
 var measureCard=$('measures')&&$('measures').closest('.card');
 if(measureCard&&!$('measurementAnalytics'))measureCard.insertAdjacentHTML('afterend','<div id="measurementAnalytics" class="card wellness-card"><h3>Measurement trends</h3><label>Metric<select id="measurementMetric"><option value="weight">Bodyweight (lb)</option><option value="waist">Waist (in)</option><option value="jump">Vertical jump (in)</option><option value="sleep">Sleep (hours)</option></select></label><div id="measurementTrend"></div></div>');
 var recoveryCard=$('recoveryHistory')&&$('recoveryHistory').closest('.card');
 if(recoveryCard&&!$('recoveryAnalytics'))recoveryCard.insertAdjacentHTML('afterend','<div id="recoveryAnalytics" class="card wellness-card"><h3>Recovery trends</h3><label>Metric<select id="recoveryMetric"><option value="sleep">Sleep (hours)</option><option value="energy">Energy (1–5)</option><option value="sore">Soreness (1–5)</option><option value="motivation">Motivation (1–5)</option></select></label><div id="recoveryTrend"></div></div>');
 var nutritionCard=$('mealHistory')&&$('mealHistory').closest('.card');
 if(nutritionCard&&!$('nutritionAnalytics'))nutritionCard.insertAdjacentHTML('afterend','<div id="nutritionAnalytics" class="card wellness-card"><h3>Nutrition history</h3><p class="small">Daily totals from meals you have logged. Days without entries are not treated as zero-intake days.</p><div id="nutritionTrend"></div></div>');
 var activityCard=$('activityHistory')&&$('activityHistory').closest('.card');
 if(activityCard&&!$('activityAnalytics'))activityCard.insertAdjacentHTML('afterend','<div id="activityAnalytics" class="card wellness-card"><h3>Weekly activity minutes</h3><p class="small">Logged activity duration only; no calories or distance are inferred.</p><div id="activityTrend"></div></div>');
 if($('measurementMetric'))$('measurementMetric').onchange=drawMeasurementTrend;
 if($('recoveryMetric'))$('recoveryMetric').onchange=drawRecoveryTrend;
}
function renderWellnessLine(box,points,unit){
 if(!box)return;
 if(!points.length){box.innerHTML='<p class="wellness-empty">Not enough logged history yet. New check-ins will appear here automatically.</p>';return}
 var values=points.map(function(p){return p.value}),min=Math.min.apply(null,values),max=Math.max.apply(null,values);
 if(max===min){min=min-1;max=max+1}
 var coords=points.map(function(p,i){return {x:points.length===1?160:30+i*260/(points.length-1),y:122-(p.value-min)/(max-min)*86}});
 var path=coords.map(function(p,i){return (i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
 var dots=coords.map(function(p,i){return '<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="4" class="wellness-dot"><title>'+esc(p.date+' · '+p.value+' '+unit)+'</title></circle>'}).join('');
 var rows=points.slice().reverse().slice(0,8).map(function(p){return '<div class="wellness-row"><span>'+esc(p.date)+'</span><b>'+p.value.toFixed(1)+' '+esc(unit)+'</b></div>'}).join('');
 box.innerHTML='<div class="wellness-chart"><svg viewBox="0 0 320 150" role="img" aria-label="Historical '+esc(unit)+' trend"><line x1="28" y1="122" x2="292" y2="122" class="wellness-axis"/><line x1="28" y1="79" x2="292" y2="79" class="wellness-grid"/><line x1="28" y1="36" x2="292" y2="36" class="wellness-grid"/><path d="'+path+'" class="wellness-line"/>'+dots+'<text x="28" y="143" class="wellness-date">'+esc(points[0].date.slice(5))+'</text><text x="292" y="143" text-anchor="end" class="wellness-date">'+esc(points[points.length-1].date.slice(5))+'</text></svg></div><div class="wellness-history">'+rows+'</div>';
}
function drawMeasurementTrend(){
 var select=$('measurementMetric'),box=$('measurementTrend');if(!select||!box)return;
 var metric=select.value,meta={weight:['weight','lb'],waist:['waist','in'],jump:['jump','in'],sleep:['sleep','h']}[metric];
 var points=state.measures.map(function(m){return {date:m.date,value:parseFloat(m[meta[0]])}}).filter(function(p){return p.date&&Number.isFinite(p.value)}).sort(function(a,b){return a.date.localeCompare(b.date)}).slice(-16);
 renderWellnessLine(box,points,meta[1]);
}
function drawRecoveryTrend(){
 var select=$('recoveryMetric'),box=$('recoveryTrend');if(!select||!box)return;
 var metric=select.value,unit=metric==='sleep'?'h':'/5';
 var points=state.recovery.map(function(m){return {date:m.date,value:parseFloat(m[metric])}}).filter(function(p){return p.date&&Number.isFinite(p.value)}).sort(function(a,b){return a.date.localeCompare(b.date)}).slice(-16);
 renderWellnessLine(box,points,unit);
}
function drawNutritionTrend(){
 var box=$('nutritionTrend');if(!box)return;
 var byDate={};state.nutrition.forEach(function(m){if(!m.date)return;if(!byDate[m.date])byDate[m.date]={cal:0,pro:0,meals:0};byDate[m.date].cal+=Number(m.cal)||0;byDate[m.date].pro+=Number(m.pro)||0;byDate[m.date].meals++});
 var dates=Object.keys(byDate).sort().slice(-14);
 if(!dates.length){box.innerHTML='<p class="wellness-empty">Your logged meal history will appear here once you have entries from more than today.</p>';return}
 var calTarget=Number(state.settings.calorieTarget)||2300,proTarget=Number(state.settings.proteinTarget)||130;
 var rows=dates.slice().reverse().map(function(date){var d=byDate[date],calPct=Math.min(100,d.cal/calTarget*100),proPct=Math.min(100,d.pro/proTarget*100);return '<div class="nutrition-day"><div class="nutrition-day-head"><b>'+esc(date)+'</b><span>'+d.meals+' meal'+(d.meals===1?'':'s')+'</span></div><div class="nutrition-meter"><span>Calories</span><div><i style="width:'+calPct.toFixed(1)+'%"></i></div><b>'+Math.round(d.cal)+' / '+calTarget+'</b></div><div class="nutrition-meter protein"><span>Protein</span><div><i style="width:'+proPct.toFixed(1)+'%"></i></div><b>'+Math.round(d.pro)+' / '+proTarget+'g</b></div></div>'}).join('');
 var totals=dates.reduce(function(a,date){a.cal+=byDate[date].cal;a.pro+=byDate[date].pro;return a},{cal:0,pro:0});
 box.innerHTML='<div class="nutrition-averages"><div><span class="small">Average calories</span><b>'+Math.round(totals.cal/dates.length)+'</b></div><div><span class="small">Average protein</span><b>'+Math.round(totals.pro/dates.length)+'g</b></div><div><span class="small">Tracked days</span><b>'+dates.length+'</b></div></div><div class="nutrition-days">'+rows+'</div>';
}
function isoWellnessDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function drawActivityTrend(){
 var box=$('activityTrend');if(!box)return;
 var monday=new Date();monday.setHours(12,0,0,0);monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
 var weeks=[];for(var i=7;i>=0;i--){var start=new Date(monday);start.setDate(start.getDate()-i*7);var end=new Date(start);end.setDate(end.getDate()+6);var a=isoWellnessDate(start),z=isoWellnessDate(end),minutes=state.activities.filter(function(x){return x.date>=a&&x.date<=z}).reduce(function(n,x){return n+(Number(x.minutes)||0)},0);weeks.push({date:a,minutes:minutes})}
 var max=1;weeks.forEach(function(w){if(w.minutes>max)max=w.minutes});
 box.innerHTML='<div class="weekly-bars">'+weeks.map(function(w){return '<div class="weekly-bar-col"><b>'+w.minutes+'</b><div class="weekly-bar-track"><span style="height:'+Math.max(3,w.minutes/max*100)+'%"></span></div><small>'+w.date.slice(5)+'</small></div>'}).join('')+'</div><p class="small">'+weeks[weeks.length-1].minutes+' minutes logged this week · '+weeks.reduce(function(a,w){return a+w.minutes},0)+' across 8 weeks</p>';
}
function drawWellnessAnalytics(){drawMeasurementTrend();drawRecoveryTrend();drawNutritionTrend();drawActivityTrend()}


/* Rules-based weekly coaching review. Suggestions are advisory; the program is never auto-edited. */
function addCoachTab(){
 if($('coach'))return;
 var nav=document.querySelector('nav'),main=document.querySelector('main');
 var button=document.createElement('button');button.className='tab';button.dataset.view='coach';button.textContent='Coach';nav.appendChild(button);
 var section=document.createElement('section');section.id='coach';section.className='view';section.innerHTML='<div id="coachContent"></div>';main.appendChild(section);
 button.onclick=function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('active',x===button)});document.querySelectorAll('.view').forEach(function(x){x.classList.toggle('active',x.id==='coach')})};
}
function coachWeekSummary(){
 var start=week(),endDate=new Date(start+'T12:00:00');endDate.setDate(endDate.getDate()+6);var end=isoWellnessDate(endDate),codes=['A','B','L','C'],completed=[];
 Object.keys(state.done||{}).forEach(function(k){var code=k.slice(-1),date=k.slice(0,10);if(codes.indexOf(code)>=0&&date>=start&&date<=end&&state.done[k]&&completed.indexOf(code)<0)completed.push(code)});
 return {start:start,end:end,completed:completed.length,total:4};
}
function coachLatestExerciseSession(name){
 var logs=state.logs.filter(function(x){return !x.warmup&&sameExerciseLog(x,name)&&x.date&&x.day}).sort(function(a,b){return a.date.localeCompare(b.date)||(String(a.day).localeCompare(String(b.day)))||(Number(a.set)||0)-(Number(b.set)||0)});
 if(!logs.length)return [];
 var last=logs[logs.length-1],key=last.date+'|'+last.day;
 return logs.filter(function(x){return x.date+'|'+x.day===key}).sort(function(a,b){return (Number(a.set)||0)-(Number(b.set)||0)});
}
function coachExerciseAdvice(ex){
 var name=ex[0],required=ex[1],top=ex[3],unit=ex[4],sets=coachLatestExerciseSession(name);
 if(!sets.length)return null;
 var latest=sets[sets.length-1],daysAgo=(Date.now()-new Date(latest.date+'T12:00:00').getTime())/86400000;
 if(daysAgo>21)return null;
 if(/jump|pogo/i.test(name))return {name:name,status:'Power quality',text:'Keep every rep crisp and explosive with full recovery. Do not chase fatigue or add load based on this review.'};
 if(sets.length<required)return {name:name,status:'Incomplete log',text:sets.length+' of '+required+' prescribed sets logged on '+latest.date+'. Log the full session before making a progression decision.'};
 var complete=sets.slice(0,required),allTop=complete.every(function(x){return Number(x.reps)>=top}),rirReady=complete.every(function(x){return Number(x.rir)>=1&&Number(x.rir)<=2});
 if(allTop&&rirReady){
  if(unit==='reps'&&/pull-up/i.test(name))return {name:name,status:'Progression candidate',text:'All logged sets reached '+top+' reps at 1–2 RIR. If reps were strict, consider slightly reducing assistance next time.'};
  if(unit==='seconds')return {name:name,status:'Progression candidate',text:'All logged carries reached '+top+' seconds at 1–2 RIR. If posture and grip stayed solid, consider a small load increase.'};
  if(unit==='reps')return {name:name,status:'Progression candidate',text:'All logged sets reached '+top+' reps at 1–2 RIR. Consider a slightly harder variation or small added load only if technique remains clean.'};
  return {name:name,status:'Progression candidate',text:'All '+required+' sets reached the top of the range at 1–2 RIR. Consider the smallest practical load increase next time, provided technique stays consistent.'};
 }
 if(allTop&&!rirReady)return {name:name,status:'Hold load',text:'You reached the top of the rep range, but at least one set was outside the 1–2 RIR target. Repeat the load until reps are controlled at target effort.'};
 return {name:name,status:'Build reps',text:'Keep the current load and build toward '+top+' reps across all prescribed sets before increasing resistance.'};
}
function drawCoach(){
 var box=$('coachContent');if(!box)return;
 var summary=coachWeekSummary(),totalSets=state.logs.filter(function(x){return !x.warmup}).length,totalSessions=Object.keys(state.done||{}).filter(function(k){return state.done[k]}).length;
 var nextMilestone=(Math.floor(totalSets/100)+1)*100,previousMilestone=Math.floor(totalSets/100)*100,progress=totalSets-previousMilestone,percent=progress/100*100;
 var recentRecovery=(state.recovery||[]).slice(-7),avg=function(k){var vals=recentRecovery.map(function(x){return Number(x[k])}).filter(Number.isFinite);return vals.length?vals.reduce(function(a,b){return a+b},0)/vals.length:null};
 var sleep=avg('sleep'),energy=avg('energy'),sore=avg('sore'),caution=(sleep!==null&&sleep<6.5)||(energy!==null&&energy<=2.5)||(sore!==null&&sore>=4);
 var unique={},advice=[];
 Object.keys(days).forEach(function(code){days[code].items.forEach(function(ex){if(!unique[ex[0]]){unique[ex[0]]=true;var item=coachExerciseAdvice(ex);if(item)advice.push(item)}})});
 var candidates=advice.filter(function(x){return x.status==='Progression candidate'}),hold=advice.filter(function(x){return x.status!=='Progression candidate'});
 var recent=advice.slice(0,10);
 var readiness='<div class="coach-readiness '+(caution?'coach-caution':'')+'"><b>'+(caution?'Recovery check: take the conservative option':'Recovery check: no obvious red flag in recent check-ins')+'</b><p class="small">'+(sleep===null?'No recent sleep average.':'Average sleep '+sleep.toFixed(1)+' h')+' · '+(energy===null?'No energy average.':'Energy '+energy.toFixed(1)+'/5')+' · '+(sore===null?'No soreness average.':'Soreness '+sore.toFixed(1)+'/5')+'</p><p class="small">'+(caution?'Consider skipping the optional tune-up and avoid forcing load increases while recovery is down.':'Keep monitoring sleep, energy and soreness alongside performance.')+'</p></div>';
 var adviceHtml=recent.length?recent.map(function(x){return '<div class="coach-item"><div class="coach-item-head"><b>'+esc(x.name)+'</b><span class="coach-status">'+esc(x.status)+'</span></div><p class="small">'+esc(x.text)+'</p></div>'}).join(''):'<p class="coach-empty">Log a few working sessions and your progression checks will appear here. Older history remains in Progress.</p>';
 box.innerHTML='<div class="card coach-hero"><span class="coach-eyebrow">TRAINING HQ · COACH</span><h2>Your weekly review</h2><p class="small">'+esc(summary.start)+' to '+esc(summary.end)+'</p><div class="coach-stats"><div><b>'+summary.completed+'/4</b><span>Core sessions</span></div><div><b>'+totalSets+'</b><span>Working sets logged</span></div><div><b>'+totalSessions+'</b><span>Sessions completed</span></div></div><div class="coach-progress"><div><span>Next set milestone</span><b>'+totalSets+' / '+nextMilestone+'</b></div><div class="coach-progress-track"><i style="width:'+percent+'%"></i></div><p class="small">'+(nextMilestone-totalSets)+' working sets to '+nextMilestone+'.</p></div></div><div class="card"><h3>Recovery context</h3>'+readiness+'</div><div class="card"><div class="coach-section-head"><div><h3>Progression checks</h3><p class="small">Based on the latest complete exercise session in your logs.</p></div><span class="coach-count">'+candidates.length+' candidates</span></div>'+adviceHtml+'</div><div class="card coach-footnote"><p class="small">These are rules-based prompts, not automatic program changes or medical advice. Your exercise selection, prescribed sets, rep ranges and progression rules remain under your control. Confirm technique and how the set actually felt before changing load.</p></div>';
}
window.addEventListener('traininghq:local-save',function(){drawCoach()});

draw=function(){originalDraw();enhanceWorkout();mountExercisePager();drawAnalytics();drawWellnessAnalytics();drawCoach()};

/* Deadline-based rest timer: elapsed time is derived from Date.now(), not interval ticks. */
var REST_TIMER_KEY='trainingHQRestTimer_v1',restTimer=null,restTimerInterval=null,restTimerAlerted=false;
try{restTimer=JSON.parse(localStorage.getItem(REST_TIMER_KEY)||'null')}catch(e){restTimer=null}
function persistRestTimer(){try{localStorage.setItem(REST_TIMER_KEY,JSON.stringify(restTimer))}catch(e){}}
function remainingRestMs(){
 if(!restTimer)return 0;
 return restTimer.running?Math.max(0,(restTimer.deadline||0)-Date.now()):Math.max(0,restTimer.remainingMs||0);
}
function formatRest(ms){var sec=Math.ceil(ms/1000);return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
function ensureRestTimer(){
 var out=$('restClock');if(out)return out;
 out=document.createElement('aside');out.id='restClock';out.className='rest-clock';out.setAttribute('aria-label','Rest timer');
 out.innerHTML='<div class="rest-ring-wrap"><svg class="rest-ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="rest-ring-track" cx="50" cy="50" r="42"></circle><circle class="rest-ring-progress" id="restRingProgress" cx="50" cy="50" r="42"></circle></svg><div class="rest-ring-center"><span class="rest-label">REST</span><strong id="restTime">00:00</strong><span class="rest-state" id="restState">READY</span></div></div><div class="rest-controls"><button type="button" id="restMinus" aria-label="Subtract 15 seconds">−15s</button><button type="button" id="restPause">Pause</button><button type="button" id="restPlus" aria-label="Add 15 seconds">+15s</button></div><button type="button" id="restReset" class="rest-reset">Reset timer</button>';
 document.body.appendChild(out);
 $('restMinus').onclick=function(){adjustRest(-15000)};
 $('restPlus').onclick=function(){adjustRest(15000)};
 $('restPause').onclick=function(){if(!restTimer)return;if(restTimer.running){restTimer.remainingMs=remainingRestMs();restTimer.running=false;restTimer.deadline=null}else if(restTimer.remainingMs>0){restTimer.running=true;restTimer.deadline=Date.now()+restTimer.remainingMs}persistRestTimer();renderRestTimer()};
 $('restReset').onclick=function(){restTimer=null;restTimerAlerted=false;persistRestTimer();if(restTimerInterval){clearInterval(restTimerInterval);restTimerInterval=null}out.remove()};
 return out;
}
function adjustRest(delta){
 if(!restTimer)return;
 var next=Math.max(0,remainingRestMs()+delta);
 restTimer.remainingMs=next;
 if(restTimer.running)restTimer.deadline=Date.now()+next;
 if(next===0){restTimer.running=false;restTimer.deadline=null}
 persistRestTimer();renderRestTimer();
}
function renderRestTimer(){
 if(!restTimer)return;
 var out=ensureRestTimer(),remaining=remainingRestMs();
 if(restTimer.running&&remaining<=0){
  restTimer.running=false;restTimer.deadline=null;restTimer.remainingMs=0;persistRestTimer();
  if(!restTimerAlerted){restTimerAlerted=true;if(navigator.vibrate)navigator.vibrate([150,80,150])}
 }
 var total=Math.max(1000,restTimer.durationMs||remaining||1000),ratio=Math.max(0,Math.min(1,remaining/total)),circ=2*Math.PI*42;
 $('restTime').textContent=formatRest(remaining);
 $('restRingProgress').style.strokeDasharray=String(circ);
 $('restRingProgress').style.strokeDashoffset=String(circ*(1-ratio));
 $('restState').textContent=remaining<=0?'COMPLETE':restTimer.running?'COUNTING DOWN':'PAUSED';
 $('restPause').textContent=restTimer.running?'Pause':'Resume';
 out.classList.toggle('rest-complete',remaining<=0);
 if(remaining<=0&&restTimerInterval){clearInterval(restTimerInterval);restTimerInterval=null}
}
function startRest(seconds){
 var ms=Math.max(1,Number(seconds)||60)*1000;
 restTimer={durationMs:ms,remainingMs:ms,deadline:Date.now()+ms,running:true,startedAt:Date.now()};
 restTimerAlerted=false;persistRestTimer();ensureRestTimer();renderRestTimer();
 if(restTimerInterval)clearInterval(restTimerInterval);
 restTimerInterval=setInterval(renderRestTimer,250);
}
if(restTimer){
 if(restTimer.running&&remainingRestMs()<=0){restTimer.running=false;restTimer.deadline=null;restTimer.remainingMs=0;persistRestTimer()}
 ensureRestTimer();renderRestTimer();restTimerInterval=setInterval(renderRestTimer,250);
}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&restTimer)renderRestTimer()});
window.addEventListener('pageshow',function(){if(restTimer)renderRestTimer()});


function addTabs(){
 var nav=document.querySelector('nav'),main=document.querySelector('main');
 var tabs=[['recovery','Recovery'],['nutrition','Nutrition'],['activity','Hybrid activity']];
 tabs.forEach(function(t){var b=document.createElement('button');b.className='tab';b.dataset.view=t[0];b.textContent=t[1];nav.appendChild(b);b.onclick=function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('active',x===b)});document.querySelectorAll('.view').forEach(function(x){x.classList.toggle('active',x.id===t[0])})}});
 var recovery=document.createElement('section');recovery.id='recovery';recovery.className='view';recovery.innerHTML='<div class="card"><h2>Recovery check-in</h2><div class="fields"><label>Sleep (hours)<input id="rSleep" type="number" step=".25"></label><label>Energy (1–5)<input id="rEnergy" type="number" min="1" max="5"></label><label>Soreness (1–5)<input id="rSore" type="number" min="1" max="5"></label><label>Motivation (1–5)<input id="rMotivation" type="number" min="1" max="5"></label></div><label>Notes<input id="rNotes"></label><button id="saveRecovery" class="primary">Save recovery</button><div id="recoveryHistory"></div></div><div class="card"><h3>Deload guidance</h3><p class="small">If performance declines across sessions alongside poor sleep, low energy or persistent soreness, reduce working sets by roughly half for a week and keep 3–4 RIR. Skip Saturday tune-ups when recovery is poor.</p></div>';
 var nutrition=document.createElement('section');nutrition.id='nutrition';nutrition.className='view';nutrition.innerHTML='<div class="card"><h2>Nutrition & cut</h2><p class="small">Track daily calories and protein against editable targets. Use weekly average bodyweight and waist trend—not single weigh-ins—to judge the cut.</p><div class="fields"><label>Calorie target<input id="calTarget" type="number" value="2300"></label><label>Protein target (g)<input id="proTarget" type="number" value="130"></label></div><label>Meal<input id="mealName" placeholder="Meal"></label><div class="fields"><label>Calories<input id="mealCal" type="number"></label><label>Protein (g)<input id="mealPro" type="number"></label></div><button id="addMeal" class="primary">Add meal</button><p id="nutritionSummary" class="small"></p><div id="mealHistory"></div></div>';
 var activity=document.createElement('section');activity.id='activity';activity.className='view';activity.innerHTML='<div class="card"><h2>Hybrid activity log</h2><p class="small">Log actual duration for gym walks, volleyball, basketball and zone 2. Your walk to the gym counts as useful low-intensity activity; no distance or calorie burn is assumed.</p><label>Activity<select id="activityType"><option>Walk to/from gym</option><option>Volleyball</option><option>Basketball</option><option>Zone 2 cardio</option><option>Other</option></select></label><div class="fields"><label>Minutes<input id="activityMinutes" type="number" min="1"></label><label>Intensity<select id="activityIntensity"><option>Easy</option><option>Moderate</option><option>Hard</option></select></label></div><label>Notes<input id="activityNotes"></label><button id="addActivity" class="primary">Log activity</button><div id="activityHistory"></div><p class="small">Keep most added cardio conversational. Volleyball and basketball already contribute substantial intermittent running and jumping. Add conditioning gradually so it does not compromise jump quality or lower-body recovery.</p></div>';
 main.appendChild(recovery);main.appendChild(nutrition);main.appendChild(activity);
 document.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('active',x===b)});document.querySelectorAll('.view').forEach(function(x){x.classList.toggle('active',x.id===b.dataset.view)})}});
}
function drawExtra(){
 $('recoveryHistory').innerHTML=state.recovery.slice(-7).reverse().map(function(x){return '<p class="small">'+esc(x.date)+' · sleep '+esc(x.sleep)+'h · energy '+esc(x.energy)+'/5 · soreness '+esc(x.sore)+'/5 · motivation '+esc(x.motivation)+'/5</p>'}).join('');
 var meals=state.nutrition.filter(function(x){return x.date===today()}),cal=meals.reduce(function(a,x){return a+x.cal},0),pro=meals.reduce(function(a,x){return a+x.pro},0);
 $('nutritionSummary').textContent='Today: '+cal+' / '+$('calTarget').value+' kcal · '+pro+' / '+$('proTarget').value+' g protein';
 $('mealHistory').innerHTML=meals.map(function(x){return '<p class="small">'+esc(x.name)+' · '+x.cal+' kcal · '+x.pro+'g protein</p>'}).join('');
 $('activityHistory').innerHTML=state.activities.slice(-12).reverse().map(function(x){return '<p class="small">'+esc(x.date)+' · '+esc(x.type)+' · '+esc(x.minutes)+' min · '+esc(x.intensity)+'</p>'}).join('');
 drawWellnessAnalytics();
}
function addBodyCompAndPRs(){
 var fields=document.querySelector('#progress .fields');
 if(fields&&!$('waist')){
  var lab=document.createElement('label');lab.textContent='Waist (in)';var inp=document.createElement('input');inp.id='waist';inp.type='number';inp.step='.1';lab.appendChild(inp);fields.appendChild(lab);
 }
 var guide=document.querySelector('#guide .card');
 if($('saveMeasure'))$('saveMeasure').onclick=function(){state.measures.push({date:$('md').value||today(),weight:$('weight').value,waist:$('waist')?$('waist').value:'',jump:$('jump').value,sleep:$('sleep').value,notes:$('notes').value});save();drawMeasures()};
 if(guide&&!$('hybridNotes')){var note=document.createElement('div');note.id='hybridNotes';note.innerHTML='<h3>Hybrid physique notes</h3><p class="small">The hypertrophy chest day uses the Smith machine for stable, controlled volume. Farmer carries are included in the optional tune-up alongside shrugs and hammer curls. Walking to the gym is useful low-intensity activity; log the actual duration under Hybrid activity.</p><p class="small">Forearm vascularity is influenced heavily by genetics and overall leanness. Farmer carries, hammer curls and occasional wrist flexion/extension can develop forearm musculature, but cannot guarantee visible veins. Avoid dehydration or extreme dieting. Neck work is optional and should be very light, controlled and pain-free; skip it if unsure.</p><p class="small">For visible abs, keep direct core work consistent and track waist/bodyweight trends. Two focused sessions per week is a reasonable starting point; daily ab training is not required.</p>';guide.appendChild(note)}
}
function drawPersonalRecords(){
 var box=$('progressList');if(!box)return;
 var prior=$('personalRecords');if(prior)prior.remove();
 var grouped={};state.logs.filter(function(x){return !x.warmup&&x.unit==='lb'&&x.reps>0&&x.reps<=12}).forEach(function(x){var est=x.load*(1+x.reps/30);if(!grouped[x.name]||est>grouped[x.name].est)grouped[x.name]={est:est,entry:x}});
 var names=Object.keys(grouped);if(!names.length)return;
 var html='<div id="personalRecords" class="card"><h3>Best logged strength estimates</h3><p class="small">Estimated from logged working sets (Epley formula); use as trend markers, not tested maxes.</p>';
 names.forEach(function(n){var x=grouped[n];html+='<p class="small">'+esc(n)+': <b>'+x.est.toFixed(1)+' lb estimated 1RM</b> · '+x.entry.load+' × '+x.entry.reps+'</p>'});
 html+='</div>';box.appendChild(document.createRange().createContextualFragment(html));
}
function updateVolume(){
 var box=$('progressList');if(!box)return;var previous=$('weeklyVolume');if(previous)previous.remove();var groups={Chest:['bench','incline','pec deck'],Back:['row','pull','pulldown'],Shoulders:['lateral','shoulder','reverse'],Arms:['curl','triceps','hammer'],Legs:['squat','deadlift','split','calf'],Abs:['raise','crunch'],Traps:['shrug'],Forearms:['farmer carry','hammer curl']},html='<div id="weeklyVolume" class="card"><h3>Weekly working-set volume (logged only)</h3>';
 Object.keys(groups).forEach(function(g){var n=state.logs.filter(function(x){return !x.warmup&&x.date>=week()&&groups[g].some(function(t){return x.name.toLowerCase().indexOf(t)>=0})}).length;html+='<p class="small">'+g+': <b>'+n+' logged sets</b></p>'});html+='</div>';box.insertAdjacentHTML('beforeend',html);
}
function bindExtra(){
 $('saveRecovery').onclick=function(){state.recovery.push({date:today(),sleep:+$('rSleep').value,energy:+$('rEnergy').value,sore:+$('rSore').value,motivation:+$('rMotivation').value,notes:$('rNotes').value});save();drawExtra()};
 $('addMeal').onclick=function(){if(!$('mealName').value||$('mealCal').value===''||$('mealPro').value===''){alert('Enter meal, calories and protein.');return}state.nutrition.push({date:today(),name:$('mealName').value,cal:+$('mealCal').value,pro:+$('mealPro').value});save();$('mealName').value='';$('mealCal').value='';$('mealPro').value='';drawExtra()};
 $('addActivity').onclick=function(){if(+$('activityMinutes').value<=0){alert('Enter activity duration in minutes.');return}state.activities.push({date:today(),type:$('activityType').value,minutes:+$('activityMinutes').value,intensity:$('activityIntensity').value,notes:$('activityNotes').value});save();$('activityMinutes').value='';$('activityNotes').value='';drawExtra()};
  $('calTarget').onchange=function(){state.settings.calorieTarget=+$('calTarget').value;save();drawExtra()}; $('proTarget').onchange=function(){state.settings.proteinTarget=+$('proTarget').value;save();drawExtra()};
}
addTabs();addBodyCompAndPRs();addAnalyticsPanel();drawAnalytics();addWellnessPanels();drawWellnessAnalytics();addCoachTab();drawCoach();$('calTarget').value=state.settings.calorieTarget;$('proTarget').value=state.settings.proteinTarget;bindExtra();drawExtra();updateVolume();
var oldDrawProgress=drawProgress;drawProgress=function(){oldDrawProgress();updateVolume();drawPersonalRecords()};drawPersonalRecords();
draw();
})();