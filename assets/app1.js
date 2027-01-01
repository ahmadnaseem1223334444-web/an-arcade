
"use strict";
/* Crash guard: older browsers lack Canvas roundRect (used by 2 games) */
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect){
  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r,w/2,h/2);
    this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);
    this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();return this};
}
var GAMES=[
{id:"neon-snake",name:"Neon Snake",cat:"Arcade",sym:"🐍",grad:"linear-gradient(135deg,#065f46,#22d3ee)",tag:"hot",diff:"Easy",time:"2–5 min",desc:"Guide the glowing snake, eat the orbs and grow longer without crashing into yourself.",long:"The timeless snake, rebuilt in neon. Every orb makes you longer and a little faster, so a calm start turns into a real test of nerve. How long can you survive before the board runs out of room?",controls:["Arrow keys or <span class='kbd'>W</span><span class='kbd'>A</span><span class='kbd'>S</span><span class='kbd'>D</span> to steer","Swipe on the board, or use the on-screen pad on mobile","<span class='kbd'>Space</span> to pause"],tips:["Plan two turns ahead once you get long","Hug the walls early to keep the centre open","Never chase an orb into a corner you cannot exit"]},
{id:"brick-breaker",name:"Brick Breaker",cat:"Action",sym:"🧱",grad:"linear-gradient(135deg,#7c2d12,#f59e0b)",tag:"hot",diff:"Medium",time:"3–6 min",desc:"Bounce the ball off your paddle and smash every brick before your lives run out.",long:"A fast, satisfying brick-smashing classic. Angle your shots off the edges of the paddle to reach stubborn corners, clear the wall level by level, and protect your four lives.",controls:["Move mouse or finger to slide the paddle","<span class='kbd'>←</span> <span class='kbd'>→</span> arrow keys also work","Tap / click to launch the ball"],tips:["Hit the ball with the paddle edge for sharp angles","Aim for one column to break through to the top","Stay centred — small moves beat big lunges"]},
{id:"sky-hop",name:"Sky Hop",cat:"Action",sym:"🐦",grad:"linear-gradient(135deg,#1d4ed8,#38bdf8)",tag:"",diff:"Hard",time:"1–3 min",desc:"Tap to flap through the neon gates. One touch ends the flight — beat your best run.",long:"One-button flying at its purest. Every gate you clear adds a point and the pressure builds. Short runs, instant restarts, and that one-more-try feeling.",controls:["Tap, click, or press <span class='kbd'>Space</span> to flap","Release to glide down through the gap"],tips:["Small, steady taps beat big flaps","Look at the next gate, not the bird","Stay near the middle of each gap"]},
{id:"memory-match",name:"Memory Match",cat:"Brain",sym:"🃏",grad:"linear-gradient(135deg,#6d28d9,#ec4899)",tag:"",diff:"Easy",time:"2–4 min",desc:"Flip the cards and find all eight pairs in as few moves as you can.",long:"A calm brain trainer for all ages. Cards shuffle every game, so no two boards are alike. Finish in fewer moves to earn a better score.",controls:["Tap or click any card to flip it","Match two identical symbols to keep the pair"],tips:["Reveal corners first to build a mental map","Say positions out loud — it really helps","Fewer moves means a higher score"]},
{id:"aim-rush",name:"Aim Rush",cat:"Skill",sym:"🎯",grad:"linear-gradient(135deg,#991b1b,#fb7185)",tag:"hot",diff:"Medium",time:"30 sec",desc:"Targets pop up for a split second. Hit as many as you can in 30 seconds.",long:"Pure reflex training. Targets shrink as your streak grows, so speed and precision both matter. Misses cost you points — stay sharp.",controls:["Click or tap each target the moment it appears","Smaller targets are worth more points"],tips:["Keep your eyes on the centre of the arena","Relax your hand — tension slows you down","Accuracy first, speed follows"]},
{id:"merge-2048",name:"Merge 2048",cat:"Puzzle",sym:"🔢",grad:"linear-gradient(135deg,#92400e,#fbbf24)",tag:"",diff:"Medium",time:"5–10 min",desc:"Slide and merge matching tiles. Combine your way up to the legendary 2048 tile.",long:"The addictive number-merging puzzle. Every slide spawns a new tile, so each move is a small gamble. Build your biggest tile in one corner and protect it.",controls:["Arrow keys or <span class='kbd'>W</span><span class='kbd'>A</span><span class='kbd'>S</span><span class='kbd'>D</span> to slide","Swipe, or use the on-screen pad on mobile"],tips:["Keep your biggest tile in one corner","Build a descending chain next to it","Avoid sliding up if your corner is at the bottom"]},
{id:"star-catch",name:"Star Catch",cat:"Arcade",sym:"⭐",grad:"linear-gradient(135deg,#312e81,#818cf8)",tag:"",diff:"Easy",time:"1–2 min",desc:"Catch falling stars in your basket — but dodge the bombs or lose a life.",long:"A cheerful reflex game for everyone. Stars fall faster every few seconds and bombs hide among them. Four lives, one basket, endless sparkle.",controls:["Move mouse or finger to slide the basket","<span class='kbd'>←</span> <span class='kbd'>→</span> arrow keys also work"],tips:["Golden stars are worth triple points","Let a star drop rather than catch a bomb","Watch the top of the screen for early warnings"]},
{id:"math-rush",name:"Math Rush",cat:"Brain",sym:"➗",grad:"linear-gradient(135deg,#0f766e,#2dd4bf)",tag:"",diff:"Medium",time:"60 sec",desc:"Sixty seconds, rapid-fire maths. How many can you solve before time runs out?",long:"Addition, subtraction and multiplication at speed. Questions get harder as your streak grows, and every correct answer adds bonus time pressure to beat.",controls:["Tap the correct answer as fast as you can","Keyboard <span class='kbd'>1</span>–<span class='kbd'>4</span> also selects an answer"],tips:["Estimate first, then confirm","Multiplication tables are your best friend","A wrong tap costs only 1 second — stay calm"]},
{id:"reaction-tap",name:"Reaction Tap",cat:"Skill",sym:"⚡",grad:"linear-gradient(135deg,#065f46,#84cc16)",tag:"hot",diff:"Easy",time:"1 min",kw:"reaction time test reflex speed click test",desc:"Wait for green… then TAP! Five rounds to prove your reflexes in milliseconds.",long:"The classic reaction-time test, AN style. The pad turns red — wait. The moment it flashes green, tap as fast as humanly possible. Under 250ms is sharp; under 200ms is elite. Five rounds, every millisecond counts.",controls:["Tap the pad to start, wait for green, tap instantly","Early taps restart the round — be patient!"],tips:["Keep your finger hovering just above the pad","Watch the pad, not your hand","Relax — tense muscles react slower"]},
{id:"color-match",name:"Color Match",cat:"Brain",sym:"🎨",grad:"linear-gradient(135deg,#991b1b,#7c3aed)",tag:"",diff:"Medium",time:"45 sec",kw:"stroop color brain test",desc:"The word says RED but the ink is blue. Tap the ink color — not the word!",long:"A Stroop brain-twister that fights your own reading habit. The word and its color never match, and your brain wants to read instead of see. Forty-five seconds of beautiful confusion — how many can you get right?",controls:["Tap the button matching the ink color of the big word","Ignore what the word says"],tips:["Say the ink color out loud","Do not read the word at all","Streaks earn bonus points"]},
{id:"whack-mole",name:"Whack-a-Mole",cat:"Arcade",sym:"🔨",grad:"linear-gradient(135deg,#14532d,#65a30d)",tag:"new",diff:"Easy",time:"30 sec",kw:"mole hammer hit arcade kids",desc:"Moles pop up everywhere! Whack as many as you can in 30 seconds.",long:"The fairground classic, faster than ever. Moles pop out of nine holes and vanish in a blink. Golden moles are worth triple — but they are rare and quick. Thirty seconds, one mallet, zero mercy.",controls:["Tap or click a mole the moment it pops up","Golden moles = 30 points, normal moles = 10"],tips:["Keep your eyes on the centre hole","Hover, do not rest your hand","Golden moles appear near the edges"]},
{id:"neon-sequence",name:"Neon Sequence",cat:"Brain",sym:"🧠",grad:"linear-gradient(135deg,#1e3a8a,#db2777)",tag:"",diff:"Medium",time:"2–4 min",kw:"simon memory sequence pattern",desc:"Watch the neon pads light up, then repeat the sequence. It grows every round.",long:"A memory duel with the machine. Four neon pads flash a pattern; repeat it exactly and the pattern grows by one. One wrong pad ends the run. How long a sequence can your brain hold?",controls:["Watch the full sequence first","Tap the pads in the same order"],tips:["Chunk the pattern into groups of three","Hum a rhythm for each pad","Use colors and positions together"]},
{id:"tic-tac-toe",name:"Tic Tac Toe",cat:"Puzzle",sym:"❌",grad:"linear-gradient(135deg,#0c4a6e,#db2777)",tag:"",diff:"Easy",time:"1–3 min",kw:"xo noughts crosses strategy",desc:"You are X. Outsmart the AN computer across endless rounds — wins earn big points.",long:"The timeless X and O battle against a computer that blocks your wins and takes its own chances. Win a round for 100 points, draw for 30. Rounds keep coming — build the biggest score you can.",controls:["Tap any empty square to place your X","Get three in a row before the computer"],tips:["Take the centre first when you can","Corners are stronger than edges","Create two threats at once — a fork"]},
{id:"rock-paper-scissors",name:"Rock Paper Scissors",cat:"Arcade",sym:"✊",grad:"linear-gradient(135deg,#7c2d12,#a855f7)",tag:"",diff:"Easy",time:"1–2 min",kw:"rps luck hand game",desc:"Rock, paper, scissors! Beat the computer and build a winning streak.",long:"Everyone knows the rules — rock crushes scissors, scissors cut paper, paper covers rock. Win streaks earn bonus points, so ride your luck and read the computer. First to blink loses.",controls:["Tap Rock, Paper or Scissors each round","Win streaks add bonus points"],tips:["After a loss, players often switch — so does the computer","Streaks are where the big points hide","Trust your first instinct"]},
{id:"word-scramble",name:"Word Scramble",cat:"Puzzle",sym:"🔤",grad:"linear-gradient(135deg,#4c1d95,#ec4899)",tag:"",diff:"Medium",time:"60 sec",kw:"word game spelling english vocabulary",desc:"Unscramble the letters and type the hidden word before the clock runs out.",long:"Letters in chaos, one hidden word. Use the hint, unscramble fast, and type your answer. Longer words earn more points, and every correct word brings a fresh scramble. Sixty seconds on the clock.",controls:["Type the unscrambled word and press Enter or Check","Skip costs nothing but time"],tips:["Look for common endings like -ING and -ER","Say the letters out loud","Use the hint category first"]},
{id:"neon-dodge",name:"Neon Dodge",cat:"Action",sym:"🚀",grad:"linear-gradient(135deg,#111827,#dc2626)",tag:"new",diff:"Hard",time:"1–3 min",kw:"spaceship dodge asteroids survival rocket",desc:"Pilot your ship through a storm of falling blocks. Survive as long as you can!",long:"Pure survival flying. Blocks rain faster and thicker the longer you live, and one hit ends the flight. Thread the gaps, hug the edges, and chase a survival score worth bragging about.",controls:["Move mouse or finger to pilot the ship","<span class='kbd'>←</span> <span class='kbd'>→</span> <span class='kbd'>↑</span> <span class='kbd'>↓</span> arrow keys also work"],tips:["Small moves beat big swerves","Watch the top for early warnings","The edges are calmer than the centre"]},
{id:"tower-stack",name:"Tower Stack",cat:"Skill",sym:"🗼",grad:"linear-gradient(135deg,#164e63,#a3e635)",tag:"new",diff:"Easy",time:"1–3 min",kw:"tower stack stacking blocks timing balance build sky",desc:"Tap to drop each sliding block perfectly on the tower. Miss the edge and your tower shrinks!",long:"One tap, endless tension. A neon block slides back and forth above your tower — drop it dead-centre for a PERFECT bonus and your block grows wider, but land off-centre and the overhang breaks away, leaving you a narrower tower to build on. Every floor slides faster and glows a new color. How high can you stack before one bad drop ends it all?",controls:["Tap the board, click, or press <span class='kbd'>Space</span> to drop the block","Line the sliding block up with the one below before you tap","Drop it dead-centre for a PERFECT bonus — your block grows wider"],tips:["Watch the dashed guide lines — they show the perfect landing zone","A perfect streak grows your block back, so chase perfects when narrow","The block speeds up every floor — tap a split second early"]},
{id:"bubble-pop",name:"Bubble Pop",cat:"Arcade",sym:"🫧",grad:"linear-gradient(135deg,#7c2d5e,#00b7ff)",tag:"new",diff:"Easy",time:"1–2 min",kw:"bubble pop bubbles popping tap reflex golden bomb",desc:"Pop the rising neon bubbles before they escape! Grab golden bubbles, dodge the spiky bombs, beat the clock.",long:"Pure one-tap joy. Neon bubbles float up from the arena floor — pop as many as you can in 45 seconds. Golden bubbles are worth 50 points, clock bubbles add precious seconds, and a fast popping streak builds a combo bonus. But watch out: spiky bomb bubbles cost you 30 points and break your streak. The bubbles rise faster every level, so how many can you pop before time runs out?",controls:["Tap or click a bubble to pop it — that is all!","Pop <b>golden bubbles</b> for 50 points and <b>clock bubbles</b> for +3 seconds","Never tap a <span class='kbd'>spiky bomb</span> bubble — it costs 30 points"],tips:["Pop bubbles low on the screen first — they are about to escape","Fast pops in a row build your streak bonus, so keep tapping","Let bomb bubbles float away — ignoring them costs nothing"]},{id:"neon-lane-dash",name:"Neon Lane Dash",cat:"Action",sym:"🏎️",grad:"linear-gradient(135deg,#0b2a6b,#00b7ff)",tag:"new",diff:"Easy",time:"1–3 min",kw:"lane runner endless runner dodge barriers coins stars shield racing dash",desc:"Dash down three neon lanes! Dodge barriers, grab coins and stars, and chase a huge combo.",long:"A fast, friendly endless runner built for one more try. Your neon hover-car races down a three-lane arena road — switch lanes to dodge glowing barriers, line up coins for a combo multiplier, grab stars for bonus points and catch a shield to survive a crash. You start with 3 hearts, the speed and level rise gently, and every run is a fresh chance to beat your best score.",controls:["Tap the <b>left or right side</b> of the road, swipe, or use the big <span class='kbd'>◀ Left</span> <span class='kbd'>Right ▶</span> buttons to switch lanes","Keyboard: <span class='kbd'>←</span> <span class='kbd'>→</span> or <span class='kbd'>A</span> / <span class='kbd'>D</span> to switch lanes","<span class='kbd'>Space</span> or <span class='kbd'>P</span> pauses — <span class='kbd'>R</span> restarts instantly"],tips:["Coins in a row grow your combo multiplier — plan your lane early","A shield saves you from one crash, so grab it whenever it appears","You have 3 hearts: one mistake is never the end, stay calm and keep dashing"]},{id:"fruit-slice-frenzy",name:"Fruit Slice Frenzy",cat:"Action",sym:"🍉",grad:"linear-gradient(135deg,#14532d,#f43f5e)",tag:"new",diff:"Easy",time:"1 min",kw:"fruit slice cutting watermelon swipe blade combo golden fruit bomb",desc:"Swipe to slice flying fruit! Chain combos, grab the golden fruit, and never slice a bomb.",long:"Fruit flies, your finger is the blade. Swipe through apples, oranges, melons and more as they arc across the arena — slice several in one fast swipe to build a combo bonus. A rare golden fruit is worth 50 points, but a sliced bomb costs 30 points and breaks your combo. Sixty seconds, faster waves every level, and that irresistible one-more-swipe feeling.",controls:["<b>Swipe</b> with finger or mouse through the flying fruit to slice it","Slice fruit in quick succession to build a <b>combo bonus</b>","Never slice a <span class='kbd'>💣 bomb</span> — it costs 30 points","Keyboard: <span class='kbd'>Space</span> slices the highest fruit"],tips:["Slice fruit at the top of its arc — it hangs there longest","One long swipe can catch three fruit for a big combo","Let bombs fall — ignoring them costs nothing"]}
];

var GAME_KW={"neon-snake":"snake classic","brick-breaker":"breakout bricks paddle ball","sky-hop":"flappy bird flying","memory-match":"cards pairs matching","aim-rush":"target shooting fps","merge-2048":"2048 numbers merge tiles","star-catch":"stars basket catch","math-rush":"maths addition multiplication"};
GAMES.forEach(function(g){g.kw=(g.kw||"")+" "+(GAME_KW[g.id]||"")});
var coverSeq=0;
function coverArt(g,label,cls){
  var cols=(g.grad.match(/#[0-9a-fA-F]{6}/g)||["#2f7bff","#00e5ff"]);
  var gid="cg"+(++coverSeq),idx=Math.max(0,GAMES.indexOf(g)),pat=idx%6,shapes="";
  if(g.id==="neon-lane-dash"){
    shapes='<polygon points="150,288 226,86 286,86 362,288" fill="rgba(2,8,30,.72)"/>'
      +'<polygon points="150,288 226,86 234,86 168,288" fill="#00e5ff" opacity=".85"/>'
      +'<polygon points="362,288 286,86 278,86 344,288" fill="#c6f135" opacity=".85"/>'
      +'<g fill="#ffffff" opacity=".9"><rect x="211" y="104" width="6" height="26"/><rect x="207" y="150" width="7" height="36"/><rect x="202" y="208" width="8" height="48"/><rect x="296" y="104" width="6" height="26"/><rect x="299" y="150" width="7" height="36"/><rect x="303" y="208" width="8" height="48"/></g>'
      +'<g fill="#fbbf24" stroke="#fff3c4" stroke-width="3"><circle cx="256" cy="118" r="13"/><circle cx="256" cy="160" r="15"/></g>'
      +'<rect x="166" y="196" width="58" height="26" rx="5" fill="#fb7185"/><rect x="166" y="206" width="58" height="6" fill="#ffffff" opacity=".85"/>'
      +'<g><rect x="226" y="228" width="60" height="40" rx="14" fill="#00b7ff"/><rect x="240" y="216" width="32" height="24" rx="10" fill="#dff8ff"/><circle cx="238" cy="270" r="7" fill="#07102e"/><circle cx="274" cy="270" r="7" fill="#07102e"/></g>';
  }else if(pat===0){
    shapes='<g fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="10"><circle cx="420" cy="52" r="34"/><circle cx="420" cy="52" r="66"/><circle cx="420" cy="52" r="98"/></g><circle cx="82" cy="226" r="46" fill="#ffffff" opacity=".14"/>';
  }else if(pat===1){
    shapes='<g stroke="#ffffff" stroke-opacity=".28" stroke-width="14"><path d="M-40 300 L240 -30"/><path d="M60 310 L340 -20"/><path d="M170 320 L450 -10"/><path d="M300 320 L560 20"/></g>';
  }else if(pat===2){
    var dots="";for(var r=0;r<4;r++)for(var c=0;c<8;c++)dots+='<circle cx="'+(44+c*62)+'" cy="'+(42+r*66)+'" r="7" fill="#ffffff" opacity="'+(0.14+((r+c)%3)*0.1)+'"/>';
    shapes=dots;
  }else if(pat===3){
    shapes='<g fill="none" stroke="#ffffff" stroke-opacity=".4" stroke-width="13" stroke-linejoin="round"><polyline points="30,240 130,160 230,240"/><polyline points="150,258 250,178 350,258"/><polyline points="280,240 380,160 480,240"/></g>';
  }else if(pat===4){
    shapes='<g fill="#ffffff"><circle cx="92" cy="70" r="34" opacity=".2"/><circle cx="430" cy="214" r="52" opacity=".16"/><circle cx="392" cy="64" r="20" opacity=".3"/><circle cx="120" cy="224" r="18" opacity=".3"/></g><g fill="none" stroke="#ffffff" stroke-opacity=".45" stroke-width="4"><circle cx="92" cy="70" r="34"/><circle cx="430" cy="214" r="52"/></g>';
  }else{
    shapes='<g fill="#ffffff" opacity=".85"><path d="M70 46l7 18 19 2-14 13 4 19-16-10-16 10 4-19-14-13 19-2z"/><path d="M438 190l6 15 16 2-12 11 3 16-13-8-13 8 3-16-12-11 16-2z"/><path d="M452 52l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z"/></g>';
  }
  var aria=label?' role="img" aria-label="'+esc(label)+'"':' aria-hidden="true" focusable="false"';
  return '<svg class="cover-art'+(cls?" "+cls:"")+'" viewBox="0 0 512 288" preserveAspectRatio="xMidYMid slice"'+aria+'>'
    +'<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+cols[0]+'"/><stop offset="1" stop-color="'+(cols[1]||cols[0])+'"/></linearGradient></defs>'
    +'<rect width="512" height="288" fill="url(#'+gid+')"/>'+shapes
    +'<rect y="218" width="512" height="70" fill="rgba(2,6,20,.34)"/>'
    +'<text x="256" y="'+(g.id==="neon-lane-dash"?78:172)+'" font-size="'+(g.id==="neon-lane-dash"?54:104)+'" text-anchor="middle" dominant-baseline="middle">'+g.sym+'</text></svg>';
}
/* Details for every game: the goal, how points are earned, and an easy start.
   Text only — it adds no extra load to the page. */
var DETAIL={
"neon-snake":{goal:"Eat the glowing orbs, grow your snake longer, and avoid the walls and your own body.",points:"Every orb = 10 points. The longer your snake, the bigger your score.",easy:"It starts slow — learn at your own pace as the speed rises gently. Swipe, or use the pad below."},
"brick-breaker":{goal:"Bounce the ball off your paddle and smash every brick.",points:"Every brick = 10 points. Clear the wall to unlock the next round.",easy:"The paddle is wide and you get 4 lives. Line up your paddle before launching the ball."},
"sky-hop":{goal:"Fly the bird through the neon gates without crashing.",points:"Every gate cleared = 1 point. Beat your best record.",easy:"The gap is wide and the bird flies gently — use small taps, not long presses."},
"memory-match":{goal:"Find all 8 matching pairs among the 16 cards.",points:"Every pair = 100 points, minus 2 points for each extra move.",easy:"Wrong cards stay open for a while so you can remember their positions. Start from the corners."},
"aim-rush":{goal:"Hit as many targets as you can in 30 seconds.",points:"Smaller target = more points. A miss costs only 2 points.",easy:"Targets start big and shrink slowly. Accuracy first, then speed."},
"merge-2048":{goal:"Merge matching numbers together to build the 2048 tile.",points:"Every merge earns points equal to the new tile.",easy:"Keep your biggest tile in one corner. Swipe or use the pad — both work."},
"star-catch":{goal:"Catch the falling stars in your basket and dodge the bombs.",points:"Star = 10, golden star = 30 points. You get 4 lives.",easy:"The basket is wide and the stars fall slowly. Let bombs drop — never catch them."},
"math-rush":{goal:"Answer as many questions correctly as you can in 60 seconds.",points:"Every correct answer = 10+ points, with a bonus for streaks.",easy:"A wrong answer costs only 1 second. Easy questions first, harder ones later."},
"reaction-tap":{goal:"Tap the instant the pad turns green — 5 rounds.",points:"The faster the tap, the more points. Under 250ms = elite!",easy:"No rushing — wait patiently for green, with your finger hovering over the pad."},
"color-match":{goal:"Do not read the word — spot the ink color and tap that button.",points:"Every correct color = 10+ points, with a bonus for streaks.",easy:"A mistake costs only 1 second. Say the color out loud as you tap — it gets easier."},
"whack-mole":{goal:"Whack the moles as they pop up, for 30 seconds.",points:"Mole = 10, golden mole = 30 points.",easy:"Moles stay up for a while and the golden mole appears often. Keep your eyes on the centre hole."},
"neon-sequence":{goal:"Watch the neon pad pattern, then repeat it exactly.",points:"Every completed pattern = 20 points, and the pattern grows by one step each time.",easy:"The pattern flashes slowly and clearly. Remember the colors in groups."},
"tic-tac-toe":{goal:"You are X — get three X in a line before the computer does.",points:"Win = 100, draw = 30 points. The rounds keep coming.",easy:"The computer plays gently — winning is easy. Take the centre first."},
"rock-paper-scissors":{goal:"Choose rock, paper or scissors and beat the computer.",points:"Win = 50+ points, and the bonus grows with every win in a streak.",easy:"Just one tap — no timer, so take your time and choose."},
"word-scramble":{goal:"Turn the jumbled letters into the correct English word.",points:"Longer word = more points (15 points per letter).",easy:"The hint gives you the category and the first letter. Stuck? Skip — there is no penalty."},
"neon-dodge":{goal:"Steer your ship clear of the falling blocks and survive as long as you can.",points:"Points come from survival time — last longer for a bigger score.",easy:"Blocks fall slowly and your ship has a small hitbox — even a close shave keeps you alive."},
"tower-stack":{goal:"Stack the sliding blocks into the tallest neon tower you can — one tap per floor.",points:"Every floor = 10 points. A PERFECT centre drop = 10 + a growing streak bonus, and your block gets wider.",easy:"The first blocks slide slowly and start wide. The dashed guide lines show exactly where to drop."},
"neon-lane-dash":{goal:"Race down 3 neon lanes, dodge the barriers and collect coins and stars for as long as you can.",points:"Coin = 10 points times your combo multiplier, star = 25 points, plus survival points as you dash. Consecutive coins grow the multiplier.",easy:"Tap left or right to switch lanes — that is all. You get 3 hearts and shield pickups, so one crash never ends the run."},
"fruit-slice-frenzy":{goal:"Swipe through the flying fruit to slice as much as you can in 60 seconds — and never slice a bomb.",points:"Fruit = 10 points, golden fruit = 50. Quick slices in a row add a combo bonus; a bomb costs 30.",easy:"Just swipe! Fruit starts slow and big, and letting a bomb fall costs you nothing."},
"bubble-pop":{goal:"Pop as many rising bubbles as you can in 45 seconds — golden bubbles and clock bubbles are the prizes.",points:"Normal bubble = 10 points, golden = 50, clock = +3 seconds. Fast streaks add bonus points; a bomb costs 30.",easy:"Just tap the bubbles! They start slow and big, and ignoring a bomb bubble costs you nothing."}
};

function byId(id){return GAMES.filter(function(x){return x.id===id})[0]}

/* Top 3 gaming interface styles — best of each, fused into the original AN Arena style.
   #1 Esports / AAA launcher (world's No.1 gaming style) leads the look. */
var FEATURES=[
{ico:"👑",site:"World #1 · Esports / AAA Launcher Style",title:"Bold Arena Look",desc:"A dark arena background, angular HUD panels, neon-blue energy and big bold headings — the signature of the world's top gaming launchers. The main AN Arena look is inspired by this number-one style, with a live ticker, leaderboard and daily challenge."},
{ico:"🎮",site:"Style #2 · Console Dashboard",title:"Immersive Lobby",desc:"A big featured-game spotlight, player lobby, session stats and a Continue Playing shelf — like switching on a console, your game is right there. Coming back is always one tap away."},
{ico:"🕹️",site:"Style #3 · Casual Arcade Portal",title:"Instant-Play Tiles",desc:"Colorful game tiles, category tabs, smart search and one-tap play — the easiest, fastest style of browser games. No downloads, no sign-ups."}
];
var SPOT_IDS=["fruit-slice-frenzy","neon-lane-dash","bubble-pop","tower-stack","neon-snake","whack-mole","neon-dodge","reaction-tap","brick-breaker"],spotIdx=0,spotTimer=null;
function renderFeatures(){
  $("best5Grid").innerHTML=FEATURES.map(function(f){return '<article class="feat"><span class="ico" aria-hidden="true">'+f.ico+'</span><small>'+f.site+'</small><h3>'+f.title+'</h3><p>'+f.desc+'</p></article>'}).join("");
}
function renderSpotlight(){
  var g=GAMES.filter(function(x){return x.id===SPOT_IDS[spotIdx]})[0];if(!g)return;
  $("spotlight").innerHTML='<span class="thumb" style="background:'+g.grad+'">'+coverArt(g,g.name+" game artwork")+'</span>'
    +'<span style="flex:1;min-width:180px"><small>★ Featured Spotlight</small><b>'+esc(g.name)+'</b><p>'+esc(g.desc)+'</p></span>'
    +'<span class="spot-dots">'+SPOT_IDS.map(function(id,i){return '<button class="'+(i===spotIdx?"on":"")+'" aria-label="Featured '+(i+1)+'" onclick="setSpot('+i+')"></button>'}).join("")+'</span>'
    +'<button class="btn" onclick="openGame(\''+g.id+'\')">▶ Play Now</button>';
}
function setSpot(i){spotIdx=i;renderSpotlight();restartSpotTimer()}
function restartSpotTimer(){if(spotTimer)clearInterval(spotTimer);
  spotTimer=setInterval(function(){if(!$("view-home").classList.contains("hidden")&&!document.hidden&&window.scrollY<1100){spotIdx=(spotIdx+1)%SPOT_IDS.length;renderSpotlight()}},6000)}
function dailyGame(){var now=new Date(),start=new Date(now.getFullYear(),0,0);var day=Math.floor((now-start)/86400000);return GAMES[day%GAMES.length]}
function renderDaily(){var g=dailyGame();
  $("dailyBox").innerHTML=coverArt(g,g.name+" daily challenge artwork","daily-cover")+'<small>🏆 Daily Challenge</small><b>'+g.sym+' '+esc(g.name)+'</b><p>Today\'s challenge: play this game and beat your best score!</p><button class="btn" style="padding:10px 16px" onclick="openGame(\''+g.id+'\')">▶ Play the Challenge</button>';
}
function fmtDate(ts){if(!ts)return "";if(ts<1000000000000)ts=ts*1000;var d=new Date(ts);if(d.getFullYear()<2020)return "";
  return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}
function renderAchievements(){
  var distinct=Object.keys(state.gamePlays).length;
  var totalBest=Object.keys(state.best).reduce(function(a,id){return a+state.best[id]},0);
  var topBest=Object.keys(state.best).reduce(function(a,id){return Math.max(a,state.best[id])},0);
  var list=[["🎮 First Steps",state.plays>=1],["🧭 Explorer · 5 games",distinct>=5],
    ["🚀 Arcade Pro · 10 games",distinct>=10],["🔥 High Scorer · 500+",topBest>=500],
    ["♥ Collector · 3 favorites",Object.keys(state.favs).length>=3],
    ["👑 Legend · 2000 total",totalBest>=2000]];
  $("achRow").innerHTML=list.map(function(a){
    return '<span class="ach'+(a[1]?" on":"")+'">'+(a[1]?"✓ ":"🔒 ")+a[0]+'</span>'}).join("");
}
function renderScoreboard(){
  var rows=Object.keys(state.best).map(function(id){var g=byId(id);
    return g?{g:g,pts:state.best[id]}:null}).filter(Boolean)
    .sort(function(a,b){return b.pts-a.pts});
  var medals=["🥇","🥈","🥉"];
  $("scoreboard").innerHTML=rows.length?rows.map(function(r,i){
    var meta=esc(state.player||"Player 1")
      +(state.bestAt[r.g.id]?" · "+fmtDate(state.bestAt[r.g.id]):"")
      +" · "+(state.gamePlays[r.g.id]||0)+" plays";
    return '<div class="score-row"><span class="rank">'+(medals[i]||(i+1))+'</span>'
      +'<span class="score-thumb">'+coverArt(r.g)+'</span>'
      +'<b>'+esc(r.g.name)+'<span class="who">'+meta+'</span></b>'
      +'<span class="pts">'+r.pts+' pts</span>'
      +'<button class="icon-btn" onclick="openGame(\''+r.g.id+'\')">Play ›</button></div>'}).join("")
    :'<p style="color:var(--muted);margin:4px 0;line-height:1.65">No scores yet. Play any game — your real best score will appear here on the leaderboard, with your name and the date. 🥇</p>';
  $("sessPlays").textContent=state.plays;
  $("sessFavs").textContent=Object.keys(state.favs).length;
  $("sessBest").textContent=rows.length?rows[0].pts:0;
  renderAchievements();
}
function setPlayer(v){state.player=(v||"").trim()||"Player 1";renderScoreboard();schedulePersist()}
function saveScores(){
  var data={app:"AN Arcade",version:1,savedAt:new Date().toISOString(),
    player:state.player,best:state.best,bestAt:state.bestAt,
    gamePlays:state.gamePlays,ratings:state.ratings,favs:state.favs,
    recent:state.recent,plays:state.plays,
    loop:{coins:LOOP.coins,xp:LOOP.xp,level:LOOP.level,questsDone:LOOP.questsDone}};
  var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="an-arcade-scores.json";document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400);
  $("saveMsg").textContent="✅ Scores saved — your file has downloaded!";
}
function loadScores(input){
  var f=input.files&&input.files[0];if(!f)return;
  var reader=new FileReader();
  reader.onload=function(){try{
      var d=JSON.parse(reader.result);
      if(!d||d.app!=="AN Arcade"||typeof d.best!=="object")throw new Error("bad file");
      Object.keys(d.best).forEach(function(id){if(byId(id)&&typeof d.best[id]==="number"
        &&d.best[id]>(state.best[id]||0)){state.best[id]=d.best[id];
        if(d.bestAt&&d.bestAt[id])state.bestAt[id]=d.bestAt[id]}});
      if(d.gamePlays)Object.keys(d.gamePlays).forEach(function(id){
        if(byId(id))state.gamePlays[id]=Math.max(state.gamePlays[id]||0,d.gamePlays[id]||0)});
      if(d.ratings)Object.keys(d.ratings).forEach(function(id){
        if(byId(id))state.ratings[id]=d.ratings[id]});
      if(d.favs)Object.keys(d.favs).forEach(function(id){
        if(byId(id)&&d.favs[id])state.favs[id]=true});
      if(Array.isArray(d.recent))state.recent=d.recent.filter(function(id){return byId(id)}).slice(0,4);
      if(typeof d.plays==="number")state.plays=Math.max(state.plays,d.plays);
      if(d.player){state.player=String(d.player).slice(0,24);$("playerName").value=state.player}
      if(d.loop){LOOP.coins=Math.max(LOOP.coins,d.loop.coins||0);LOOP.xp=Math.max(LOOP.xp,d.loop.xp||0);
        LOOP.level=Math.max(LOOP.level,d.loop.level||1);
        if(d.loop.questsDone)Object.keys(d.loop.questsDone).forEach(function(k){LOOP.questsDone[k]=true})}
      renderHome();persistState();
      $("saveMsg").textContent="✅ Scores loaded — welcome back, "+state.player+"!";
    }catch(e){$("saveMsg").textContent="⚠️ This does not look like an AN Arcade save file."}
    input.value=""};
  reader.readAsText(f);
}
function goFavorites(){goHome(Object.keys(state.favs).length?'favorites':'all');
  if(!Object.keys(state.favs).length)setTimeout(function(){$("allSub").textContent="Tap ♥ on any card — your favorite games will show up here"},80)}
function randomGame(){var g=GAMES[Math.floor(Math.random()*GAMES.length)];openGame(g.id)}
function toggleFav(id,ev){if(ev){ev.stopPropagation();ev.preventDefault()}
  if(state.favs[id])delete state.favs[id];else state.favs[id]=true;
  var on=!!state.favs[id],g=byId(id);
  document.querySelectorAll('[data-fav="'+id+'"]').forEach(function(b){
    b.classList.toggle("on",on);b.textContent=on?"♥":"♡";
    b.setAttribute("aria-pressed",on);
    b.setAttribute("aria-label",(on?"Remove from":"Add to")+" favorites: "+(g?g.name:id))});
  var favGames=GAMES.filter(function(x){return state.favs[x.id]});
  $("favorites").classList.toggle("hidden",!favGames.length);
  $("favGrid").innerHTML=favGames.map(cardHTML).join("");
  $("sessFavs").textContent=Object.keys(state.favs).length;
  updateFavBtn();persistState()}
function toggleFavCurrent(){if(state.current)toggleFav(state.current.id)}
function updateFavBtn(){var b=$("favBtn");if(b&&state.current)b.textContent=state.favs[state.current.id]?"♥ Favorited":"♡ Favorite"}
function setSort(v){state.sort=v;renderHome()}
function toggleFullscreen(){var el=$("stage");try{
  if(document.fullscreenElement)document.exitFullscreen();
  else if(el.requestFullscreen)el.requestFullscreen();
}catch(e){setMsg("Fullscreen is not available in this browser — play right here!")}}
function showSuggest(v){var box=$("suggest");v=(v||"").trim().toLowerCase();
  var list=GAMES.filter(function(g){return !v||(g.name+" "+g.cat+" "+(g.kw||"")).toLowerCase().indexOf(v)>-1}).slice(0,6);
  if(!list.length){box.style.display="none";return}
  box.innerHTML=list.map(function(g){return '<button onclick="hideSuggest();openGame(\''+g.id+'\')"><span class="score-thumb" style="width:46px;height:32px">'+coverArt(g)+'</span><span>'+esc(g.name)+' <small>· '+g.cat+' · '+g.diff+'</small></span></button>'}).join("");
  box.style.display="block"}
function hideSuggest(){$("suggest").style.display="none"}
document.addEventListener("click",function(e){if(!(e.target.closest&&e.target.closest(".search")))hideSuggest()});

var CATS=["All","Action","Arcade","Puzzle","Skill","Brain"];
var state={cat:"All",query:"",current:null,paused:false,cleanups:[],best:{},bestAt:{},gamePlays:{},ratings:{},favs:{},recent:[],plays:0,sort:"featured",player:"Player 1"};
/* Safe on-device persistence: best scores, favorites, ratings and progress
   survive a reload. Wrapped in try/catch so private mode / blocked storage
   simply falls back to in-memory play. Save/Load Scores file still works. */
var STORE_KEY="an-arcade-save-v1",persistTimer=null;
function persistState(){try{
  var data={app:"AN Arcade",version:2,savedAt:new Date().toISOString(),
    player:state.player,best:state.best,bestAt:state.bestAt,
    gamePlays:state.gamePlays,ratings:state.ratings,favs:state.favs,
    recent:state.recent,plays:state.plays,
    loop:(typeof LOOP!=="undefined")?{coins:LOOP.coins,xp:LOOP.xp,level:LOOP.level,
      questsDone:LOOP.questsDone,sound:LOOP.sound}:null};
  localStorage.setItem(STORE_KEY,JSON.stringify(data));
}catch(e){}}
function schedulePersist(){if(persistTimer)return;
  persistTimer=setTimeout(function(){persistTimer=null;persistState()},300)}
function loadPersisted(){try{
  var raw=localStorage.getItem(STORE_KEY);if(!raw)return;
  var d=JSON.parse(raw);if(!d||typeof d!=="object")return;
  function numMap(src,dest){if(!src||typeof src!=="object")return;
    Object.keys(src).forEach(function(id){var v=src[id];
      if(byId(id)&&typeof v==="number"&&isFinite(v)&&v>=0)dest[id]=Math.min(v,99999999)})}
  numMap(d.best,state.best);numMap(d.bestAt,state.bestAt);
  numMap(d.gamePlays,state.gamePlays);
  if(d.ratings&&typeof d.ratings==="object")Object.keys(d.ratings).forEach(function(id){
    var v=d.ratings[id];if(byId(id)&&typeof v==="number"&&v>=1&&v<=5)state.ratings[id]=Math.round(v)});
  if(d.favs&&typeof d.favs==="object")Object.keys(d.favs).forEach(function(id){
    if(byId(id)&&d.favs[id])state.favs[id]=true});
  if(Array.isArray(d.recent))state.recent=d.recent.filter(function(id){return byId(id)}).slice(0,4);
  if(typeof d.plays==="number"&&isFinite(d.plays)&&d.plays>=0)state.plays=Math.floor(d.plays);
  if(d.player){state.player=String(d.player).slice(0,24);
    var pn=$("playerName");if(pn)pn.value=state.player}
  if(d.loop&&typeof LOOP!=="undefined"){
    if(typeof d.loop.coins==="number")LOOP.coins=Math.max(0,Math.floor(d.loop.coins));
    if(typeof d.loop.xp==="number")LOOP.xp=Math.max(0,Math.floor(d.loop.xp));
    if(typeof d.loop.level==="number")LOOP.level=Math.max(1,Math.floor(d.loop.level));
    if(d.loop.questsDone&&typeof d.loop.questsDone==="object")
      Object.keys(d.loop.questsDone).forEach(function(k){if(d.loop.questsDone[k])LOOP.questsDone[k]=true});
    if(d.loop.sound===false){LOOP.sound=false;
      var sb=$("soundBtn");if(sb)sb.textContent="🔇 Muted"}}
}catch(e){}}
/* Share the site, the open game, or your score. Web Share API first,
   copy-link fallback to the canonical site address. */
function shareArcade(mode){
  var url="https://an-arcade.pages.dev/";
  var title="AN Arcade — 20 Free Browser Mini Games";
  var text="Play 20 free mini games on AN Arcade — no download, no sign-up. One tap and you are in!";
  if(state.current){
    url+="#/game/"+state.current.id;
    title=state.current.name+" — Play Free Online | AN Arcade";
    var score=Math.max((typeof LOOP!=="undefined"?LOOP.score:0)||0,state.best[state.current.id]||0);
    text=(mode==="score"&&score>0)
      ?"I scored "+score+" pts in "+state.current.name+" on AN Arcade! Can you beat me? Play free, no download:"
      :"Play "+state.current.name+" free on AN Arcade — no download, no sign-up:";
  }
  function done(){if(typeof loopToast==="function")loopToast("🔗 Link copied — share it with a friend!");
    var sm=$("saveMsg");if(sm&&!state.current)sm.textContent="✅ Link copied — share it anywhere!"}
  function fallback(){
    var full=text+" "+url;
    function manual(){try{var ta=document.createElement("textarea");ta.value=full;
      ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
      ta.select();document.execCommand("copy");ta.remove();done();
    }catch(e){if(typeof loopToast==="function")loopToast(url)}}
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(full).then(done,manual);
    else manual();
  }
  if(navigator.share){
    navigator.share({title:title,text:text,url:url}).catch(function(e){
      if(!e||e.name!=="AbortError")fallback()});
  }else fallback();
}

function $(id){return document.getElementById(id)}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function badge(g){return g.tag==="hot"?'<span class="badge hot">🔥 Hot Pick</span>':g.tag==="new"?'<span class="badge new">✨ New</span>':'<span class="badge">'+g.cat+'</span>'}
function cardHTML(g){var b=state.best[g.id],fav=!!state.favs[g.id];
  return '<article class="card" tabindex="0" role="button" aria-label="Play '+esc(g.name)+'" onclick="openGame(\''+g.id+'\')" onkeydown="if(event.target===event.currentTarget&&(event.key===\'Enter\'||event.key===\' \')){event.preventDefault();openGame(\''+g.id+'\')}">'
  +'<button class="fav-btn'+(fav?" on":"")+'" data-fav="'+g.id+'" aria-pressed="'+fav+'" aria-label="'+(fav?"Remove from":"Add to")+' favorites: '+esc(g.name)+'" onclick="toggleFav(\''+g.id+'\',event)">'+(fav?"♥":"♡")+'</button>'
  +'<span class="art" style="background:'+g.grad+'">'+coverArt(g,g.name+" — free "+g.cat.toLowerCase()+" game artwork")+badge(g)+'</span>'
  +'<span class="body"><h3>'+esc(g.name)+'</h3><p class="desc">'+esc(g.desc)+'</p><span class="meta"><span>'+g.cat+'</span><span>'+g.diff+'</span><span>⏱ '+g.time+'</span></span>'
  +'<span class="hook-tag">🔥 '+esc(HOOKS[g.id]||"One try, and you will not want to stop!")+'</span><span class="goal-tag">'+(b?'🎯 Beat your best: leave '+b+' pts behind':'🎯 Set your first record — then beat it!')+'</span><span class="easy-tag">🌱 Easy to start — one tap and you are in</span><span class="play-row"><span class="play-btn">▶ Play Now</span>'+(b?'<span class="best">Best: '+b+'</span>':'')+'</span></span></article>'}
function durSecs(g){var n=parseInt(g.time,10)||0;return /sec/.test(g.time)?n:n*60}
function renderHome(){renderFeatures();renderSpotlight();renderDaily();renderScoreboard();renderLoopLobby();
  $("popularList").innerHTML=["neon-snake","reaction-tap","brick-breaker","whack-mole","merge-2048"].map(byId).map(function(g,i){return '<button class="pick" onclick="openGame(\''+g.id+'\')"><span class="rank">'+(i+1)+'</span><span class="thumb" style="background:'+g.grad+'">'+coverArt(g)+'</span><span><b>'+esc(g.name)+'</b><small>'+g.cat+' · '+g.diff+(state.best[g.id]?' · Best '+state.best[g.id]:'')+'</small></span><span class="go">Play ›</span></button>'}).join("");
  $("chips").innerHTML=CATS.map(function(c){return '<button class="chip'+(state.cat===c?" on":"")+'" role="tab" aria-selected="'+(state.cat===c)+'" onclick="setCat(\''+c+'\')">'+(c==="All"?"🎮 All Games":c)+'</button>'}).join("");
  $("trendingGrid").innerHTML=GAMES.filter(function(g){return g.tag==="hot"}).concat([byId("fruit-slice-frenzy"),byId("neon-lane-dash"),byId("bubble-pop"),byId("tower-stack"),byId("neon-dodge")]).map(cardHTML).join("");
  $("popularGrid").innerHTML=["neon-snake","brick-breaker","aim-rush","merge-2048","sky-hop","whack-mole","memory-match","tic-tac-toe"].map(byId).map(cardHTML).join("");
  $("newGrid").innerHTML=GAMES.filter(function(g){return g.tag==="new"}).map(cardHTML).join("");
  var recentGames=state.recent.map(function(id){return GAMES.filter(function(x){return x.id===id})[0]}).filter(Boolean);
  $("recentSec").classList.toggle("hidden",!recentGames.length);
  $("recentGrid").innerHTML=recentGames.map(cardHTML).join("");
  var favGames=GAMES.filter(function(g){return state.favs[g.id]});
  $("favorites").classList.toggle("hidden",!favGames.length);
  $("favGrid").innerHTML=favGames.map(cardHTML).join("");
  var list=GAMES.filter(function(g){return (state.cat==="All"||g.cat===state.cat)&&(g.name+" "+g.cat+" "+g.desc+" "+(g.kw||"")).toLowerCase().indexOf(state.query)>-1});
  if(state.sort==="az")list=list.slice().sort(function(a,b){return a.name.localeCompare(b.name)});
  else if(state.sort==="easy"){var rank={Easy:0,Medium:1,Hard:2};list=list.slice().sort(function(a,b){return rank[a.diff]-rank[b.diff]})}
  else if(state.sort==="quick")list=list.slice().sort(function(a,b){return durSecs(a)-durSecs(b)});
  $("allTitle").textContent=state.query?('Results for "'+state.query+'"'):(state.cat==="All"?"🎮 All Games":state.cat+" Games");
  $("allSub").textContent=list.length+" game"+(list.length===1?"":"s")+" ready to play";
  $("allGrid").innerHTML=list.length?list.map(cardHTML).join(""):'<div class="empty"><b style="color:#fff;font-size:17px">No games found</b><p>Try another search, or browse a category above.</p></div>';
  $("footCats").innerHTML=CATS.slice(1).map(function(c){return '<button onclick="setCat(\''+c+'\');goHome(\'all\')">'+c+' Games</button>'}).join("");
  $("whyGrid").innerHTML=[["⚡","Instant Play","Every game starts in one tap — no installs, no waiting, no sign-up."],["📱","Mobile Perfect","Built touch-first, so games feel great on any phone or tablet."],["🆓","Free Forever","All games are free. Light ad spaces keep the arcade running."],["🛡️","Safe & Family Friendly","Clean, original games suitable for players of all ages."]].map(function(w){return '<div class="card" style="cursor:default"><span class="body" style="padding:20px"><span style="font-size:30px">'+w[0]+'</span><h3>'+w[1]+'</h3><p class="desc">'+w[2]+'</p></span></div>'}).join("");
  $("statGames").textContent=GAMES.length;
}
function setCat(c){state.cat=c;renderHome()}
var searchTimer=null,searchScrolled=false;
function onSearch(v){state.query=v.trim().toLowerCase();showSuggest(v);
  if(!state.query)searchScrolled=false;
  clearTimeout(searchTimer);searchTimer=setTimeout(function(){renderHome();
    if(state.query&&$("view-home").classList.contains("hidden"))goHome("all");
    else if(state.query&&!searchScrolled){searchScrolled=true;
      $("all").scrollIntoView({behavior:"smooth"})}},130)}

var HOME_TITLE="AN Arcade — 20 Free Online Mini Games, No Download | AN Productions";
var HOME_DESC="AN Arcade by AN Productions — 20 free online mini games to play instantly in your browser. No download, no sign-up, mobile and desktop friendly.";
function setMeta(title,desc){document.title=title;
  var m=$("metaDesc");if(m)m.setAttribute("content",desc)}
function setHash(h){if(location.hash!==h){try{history.pushState(null,"",h)}catch(e){location.hash=h}}}
function show(view){["home","game","info"].forEach(function(v){$("view-"+v).classList.toggle("hidden",v!==view)});
  try{window.scrollTo({top:0,behavior:"instant"})}catch(e){window.scrollTo(0,0)}}
function cleanup(){state.cleanups.forEach(function(f){try{f()}catch(e){}});state.cleanups=[];state.paused=false;$("pauseBtn").textContent="⏸ Pause"}
function goHome(anchor){cleanup();state.current=null;setMeta(HOME_TITLE,HOME_DESC);setHash("#/");renderHome();show("home");if(anchor)setTimeout(function(){var el=$(anchor);if(el)el.scrollIntoView({behavior:"smooth"})},60)}
function setScore(n,extra,label){$("hudScore").textContent=n;if(extra!==undefined)$("hudExtra").textContent=extra;if(label)$("hudExtraLabel").textContent=label;loopOnScore(n);
  if(state.current&&typeof n==="number"&&n>(state.best[state.current.id]||0)){state.best[state.current.id]=n;state.bestAt[state.current.id]=Date.now();persistState();var db=$("detailBest");if(db)db.textContent="🏆 Your best: "+n+" pts · "+(state.gamePlays[state.current.id]||0)+((state.gamePlays[state.current.id]||0)===1?" play":" plays");if(!$("view-home").classList.contains("hidden"))renderScoreboard()}}
function setMsg(t){$("gameMsg").textContent=t||"";loopOnMsg(t||"")}
function togglePause(){if(typeof LOOP!=="undefined"&&LOOP.over){state.paused=false;$("pauseBtn").textContent="⏸ Pause";setMsg("Game over — tap Play Again or Restart to play again.");return}
  state.paused=!state.paused;$("pauseBtn").textContent=state.paused?"▶ Resume":"⏸ Pause";setMsg(state.paused?"Paused — tap Resume to continue.":"")}
function restartGame(){if(state.current){LOOP.retries++;LOOP.totalRetries++;checkQuests();startGame(state.current);
  if(LOOP.retries>=2)setTimeout(function(){if(state.current)setMsg("🔥 Try #"+(LOOP.retries+1)+" — this time the record is yours! Keep that combo fast.")},60)}}
function openGame(id){var g=GAMES.filter(function(x){return x.id===id})[0];if(!g)return;state.current=g;hideSuggest();
  state.query="";searchScrolled=false;var sbx=$("searchBox");if(sbx)sbx.value="";
  state.plays++;state.gamePlays[id]=(state.gamePlays[id]||0)+1;LOOP.retries=0;checkQuests();state.recent=[id].concat(state.recent.filter(function(x){return x!==id})).slice(0,4);updateFavBtn();schedulePersist();
  setHash("#/game/"+id);setMeta(g.name+" — Play Free Online | AN Arcade",g.desc+" Play "+g.name+" free in your browser on AN Arcade by AN Productions. No download needed.");
  $("crumbCat").textContent=g.cat+" Games";$("crumbName").textContent=g.name;
  var dt=DETAIL[g.id]||{};
  $("gameHelp").innerHTML="<b>🎯 Goal:</b> "+esc(dt.goal||g.desc)+" <b>🏆 Points:</b> "+esc(dt.points||"Play and build your score!")+" <b>🌱 Easy Start:</b> "+esc(dt.easy||"Tap to get started!");
  var r=state.ratings[g.id]||0;
  $("detailCard").innerHTML=coverArt(g,g.name+" game artwork","detail-cover")+'<div class="meta" style="margin-bottom:10px"><span>'+g.cat+'</span><span>'+g.diff+'</span><span>⏱ '+g.time+'</span>'+(g.tag?'<span>'+(g.tag==="hot"?"🔥 Hot Pick":"✨ New")+'</span>':'')+'</div>'
    +'<h2>'+g.sym+' '+esc(g.name)+'</h2><p>'+esc(g.long)+'</p><p id="detailBest" style="color:var(--gold);font-weight:700">🏆 Your best: '+(state.best[g.id]||0)+' pts · '+(state.gamePlays[g.id]||0)+((state.gamePlays[g.id]||0)===1?' play':' plays')+'</p>'
    +'<h3>🎮 How to Play</h3><ul>'+g.controls.map(function(c){return "<li>"+c+"</li>"}).join("")+'</ul>'
    +'<h3>🎯 The Goal</h3><p>'+esc(dt.goal||g.desc)+'</p>'
    +'<h3>🏆 How Points Work</h3><p>'+esc(dt.points||"Play and build your score!")+'</p>'
    +'<h3>🌱 Easy Start</h3><p>'+esc(dt.easy||"Tap to get started — learning is easy.")+'</p>'
    +'<h3>💡 Pro Tips</h3><ul>'+g.tips.map(function(c){return "<li>"+esc(c)+"</li>"}).join("")+'</ul>'
    +'<h3>⭐ Rate This Game</h3><div class="stars" id="stars">'+[1,2,3,4,5].map(function(n){return '<button class="'+(n<=r?"on":"")+'" aria-label="Rate '+n+' stars" onclick="rateGame('+n+')">★</button>'}).join("")+'</div><p id="rateMsg" style="font-size:13px;color:var(--muted)">'+(r?"You rated it "+r+" / 5. Thanks!":"Tap a star to rate.")+'</p>';
  var rel=GAMES.filter(function(x){return x.id!==g.id}).sort(function(a,b){return (b.cat===g.cat)-(a.cat===g.cat)}).slice(0,4);
  $("relatedGrid").innerHTML=rel.map(cardHTML).join("");
  show("game");startGame(g);
}
function rateGame(n){state.ratings[state.current.id]=n;openGameKeep(n);persistState()}
function openGameKeep(n){var s=$("stars");if(s)[].forEach.call(s.children,function(b,i){b.classList.toggle("on",i<n)});$("rateMsg").textContent="You rated it "+n+" / 5. Thanks for playing!"}
function startGame(g){cleanup();$("stage").innerHTML="";hideReplay();loopStart(g);setScore(0,state.best[g.id]||0,"Best");setMsg("");
  $("dpad").style.display=(g.id==="neon-snake"||g.id==="merge-2048")?"":"none";
  ENGINES[g.id]();}
function onKey(fn){document.addEventListener("keydown",fn);state.cleanups.push(function(){document.removeEventListener("keydown",fn)})}
function every(ms,fn){var t=setInterval(function(){if(!state.paused)fn()},ms);state.cleanups.push(function(){clearInterval(t)});return t}
function rafLoop(fn){var id,alive=true;function step(ts){if(!alive)return;if(!state.paused)fn(ts);id=requestAnimationFrame(step)}id=requestAnimationFrame(step);state.cleanups.push(function(){alive=false;cancelAnimationFrame(id)})}
function makeCanvas(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;c.setAttribute("role","img");c.setAttribute("aria-label",(state.current?state.current.name+" game board":"Game board"));c.getContext("2d",{alpha:false,desynchronized:true});$("stage").appendChild(c);return c}
function swipe(el,fn){var x0,y0;el.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  el.addEventListener("touchmove",function(e){e.preventDefault()},{passive:false});
  el.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)<18&&Math.abs(dy)<18)return;fn(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up"))})}
function dpad(fn){[].forEach.call($("dpad").querySelectorAll("button"),function(b){b.onclick=function(){fn(b.dataset.dir)}})}
var DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
var KEYDIR={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",W:"up",S:"down",A:"left",D:"right"};

var ENGINES={
"neon-snake":function(){
  var c=makeCanvas(400,400),x=c.getContext("2d"),N=20,S=20;
  var snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}],dir="right",next="right",food=place(),score=0,over=false,started=false,speed=190,timer=null,eaten=0,gold=false;
  function place(){var p;do{p={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)}}while(snake.some(function(s){return s.x===p.x&&s.y===p.y}));return p}
  function start(){if(started||over)return;started=true;setMsg("Go! Eat the glowing orbs — every 5th orb is GOLDEN for 50 points!");timer=setInterval(tick,speed);draw()}
  function turn(d){if(!d)return;start();var o={up:"down",down:"up",left:"right",right:"left"};if(o[d]!==dir)next=d}
  onKey(function(e){if(KEYDIR[e.key]){e.preventDefault();turn(KEYDIR[e.key])}if(e.key===" "){e.preventDefault();if(!started)start();else if(!over)togglePause()}});
  c.addEventListener("pointerdown",function(){if(over)restartGame();else start()});
  swipe(c,turn);dpad(turn);setMsg("Ready? Tap the board, swipe, or press an arrow key to start — then eat the glowing orbs!");
  function draw(){x.fillStyle="#07102e";x.fillRect(0,0,400,400);
    x.strokeStyle="rgba(110,168,255,.08)";for(var i=0;i<=N;i++){x.beginPath();x.moveTo(i*S,0);x.lineTo(i*S,400);x.stroke();x.beginPath();x.moveTo(0,i*S);x.lineTo(400,i*S);x.stroke()}
    x.fillStyle=gold?"rgba(244,114,182,.5)":"rgba(251,191,36,.35)";x.beginPath();x.arc(food.x*S+10,food.y*S+10,gold?17:14,0,7);x.fill();x.fillStyle=gold?"#f472b6":"#fbbf24";x.beginPath();x.arc(food.x*S+10,food.y*S+10,8,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(food.x*S+7,food.y*S+7,3,0,7);x.fill();
    x.strokeStyle="rgba(251,191,36,.55)";x.lineWidth=2;x.beginPath();x.arc(food.x*S+10,food.y*S+10,12+Math.sin(Date.now()/220)*3,0,7);x.stroke();
    snake.forEach(function(s,i){x.fillStyle=i===0?"#22d3ee":"hsl("+(160+i*3)+",85%,"+(58-i*.7)+"%)";var r=i===0?7:6;x.beginPath();x.roundRect(s.x*S+1.5,s.y*S+1.5,S-3,S-3,r);x.fill()});
    var hd=snake[0],dv=DIRS[dir];x.fillStyle="#04263b";
    [[-dv[1]*4+dv[0]*3,-dv[0]*4+dv[1]*3],[dv[1]*4+dv[0]*3,dv[0]*4+dv[1]*3]].forEach(function(o){x.beginPath();x.arc(hd.x*S+10+o[0],hd.y*S+10+o[1],2.6,0,7);x.fill()});
    if(!started&&!over){x.fillStyle="rgba(3,7,24,.66)";x.fillRect(0,0,400,400);x.fillStyle="#c6f135";x.font="900 38px system-ui";x.textAlign="center";x.fillText("▶ Ready?",200,178);x.font="700 18px system-ui";x.fillStyle="#fff";x.fillText("Tap, swipe, or press an arrow",200,214);x.font="600 15px system-ui";x.fillStyle="#c7d5f7";x.fillText("to start — eat the glowing orbs!",200,240)}
    if(over){x.fillStyle="rgba(3,7,24,.72)";x.fillRect(0,0,400,400);x.fillStyle="#fff";x.font="900 34px system-ui";x.textAlign="center";x.fillText("Game Over",200,185);x.font="600 17px system-ui";x.fillStyle="#c7d5f7";x.fillText("Score: "+score+"  ·  Tap Restart",200,220)}}
  function step(){if(over)return;dir=next;var h={x:snake[0].x+DIRS[dir][0],y:snake[0].y+DIRS[dir][1]};
    if(h.x<0||h.y<0||h.x>=N||h.y>=N||snake.some(function(s){return s.x===h.x&&s.y===h.y})){over=true;draw();setMsg("Game over! Final score "+score+". Tap Restart to play again.");return}
    snake.unshift(h);
    if(h.x===food.x&&h.y===food.y){eaten++;var pts=gold?50:10;score+=pts;setScore(score,Math.max(score,state.best["neon-snake"]||0));
      if(gold)setMsg("🌟 GOLDEN ORB! +50 — the next golden orb comes in 5 orbs!");
      gold=(eaten%5===4);if(gold)setMsg("✨ The next orb is GOLDEN — 50 points! Grab it fast!");
      food=place();if(speed>100){speed-=3;clearInterval(timer);timer=setInterval(tick,speed)}}else snake.pop();
    draw()}
  function tick(){if(!state.paused)step()}
  draw();state.cleanups.push(function(){if(timer)clearInterval(timer)});
},
"brick-breaker":function(){
  var c=makeCanvas(480,380),x=c.getContext("2d");
  var pad={x:181,w:118},ball,launched=false,lives=4,score=0,level=1,bricks=[],over=false,keys={},brickCombo=0;
  function build(){bricks=[];var cols=8,rows=4+Math.min(level,3),colors=["#fb7185","#f59e0b","#34d399","#22d3ee","#8b5cf6","#f472b6","#fbbf24"];
    for(var r=0;r<rows;r++)for(var col=0;col<cols;col++)bricks.push({x:14+col*57,y:44+r*26,w:50,h:19,on:true,c:colors[r%colors.length]})}
  function resetBall(){ball={x:240,y:330,vx:0,vy:0,r:8};launched=false}
  build();resetBall();setScore(0,lives,"Lives");setMsg("Move to aim, then tap / click / Space to launch!");
  function moveTo(clientX){var r=c.getBoundingClientRect();pad.x=Math.max(0,Math.min(480-pad.w,(clientX-r.left)/r.width*480-pad.w/2));if(!launched)ball.x=pad.x+pad.w/2}
  c.addEventListener("mousemove",function(e){moveTo(e.clientX)});
  c.addEventListener("touchmove",function(e){e.preventDefault();moveTo(e.touches[0].clientX)},{passive:false});
  function launch(){if(over){restartGame();return}if(!launched){launched=true;var a=(-Math.PI/2)+(Math.random()*.7-.35),sp=3.1+level*.3;ball.vx=Math.cos(a)*sp;ball.vy=Math.sin(a)*sp;setMsg("")}}
  c.addEventListener("click",launch);
  onKey(function(e){keys[e.key]=true;if(e.key===" "){e.preventDefault();launch()}if(e.key.indexOf("Arrow")===0)e.preventDefault()});
  var up=function(e){keys[e.key]=false};document.addEventListener("keyup",up);state.cleanups.push(function(){document.removeEventListener("keyup",up)});
  rafLoop(function(){
    if(keys.ArrowLeft)pad.x=Math.max(0,pad.x-6);if(keys.ArrowRight)pad.x=Math.min(480-pad.w,pad.x+6);
    if(!launched&&!over)ball.x=pad.x+pad.w/2;
    if(launched&&!over){ball.x+=ball.vx;ball.y+=ball.vy;
      if(ball.x<ball.r||ball.x>480-ball.r)ball.vx*=-1;if(ball.y<ball.r)ball.vy=Math.abs(ball.vy);
      if(ball.y+ball.r>=352&&ball.y<366&&ball.x>pad.x-4&&ball.x<pad.x+pad.w+4&&ball.vy>0){brickCombo=0;var rel=(ball.x-(pad.x+pad.w/2))/(pad.w/2),sp=Math.hypot(ball.vx,ball.vy)*1.01,a=-Math.PI/2+rel*1.05;ball.vx=Math.cos(a)*sp;ball.vy=Math.sin(a)*sp}
      bricks.forEach(function(b){if(b.on&&ball.x>b.x-ball.r&&ball.x<b.x+b.w+ball.r&&ball.y>b.y-ball.r&&ball.y<b.y+b.h+ball.r){b.on=false;ball.vy*=-1;brickCombo++;var bpts=10*Math.min(brickCombo,5);score+=bpts;setScore(score,lives,"Lives");if(brickCombo>=3)setMsg("🔥 Brick combo x"+Math.min(brickCombo,5)+"! +"+bpts+" — smash more before the ball touches your paddle!")}});
      if(bricks.every(function(b){return !b.on})){level++;build();resetBall();setMsg("Level "+level+"! Tap to launch — faster now!")}
      if(ball.y>392){lives--;setScore(score,lives,"Lives");if(lives<=0){over=true;setMsg("Game over! Score "+score+". Tap the board or Restart to play again.")}else{resetBall();setMsg(lives+" "+(lives===1?"life":"lives")+" left — tap to launch!")}}}
    x.fillStyle="#07102e";x.fillRect(0,0,480,380);
    x.fillStyle="rgba(0,229,255,.13)";for(var gx=24;gx<480;gx+=36)for(var gy=24;gy<380;gy+=36)x.fillRect(gx,gy,2,2);
    bricks.forEach(function(b){if(!b.on)return;x.fillStyle=b.c;x.beginPath();x.roundRect(b.x,b.y,b.w,b.h,5);x.fill();x.fillStyle="rgba(255,255,255,.25)";x.fillRect(b.x+3,b.y+3,b.w-6,4)});
    x.fillStyle="#2f7bff";x.beginPath();x.roundRect(pad.x,352,pad.w,14,7);x.fill();
    x.fillStyle="rgba(34,211,238,.35)";x.beginPath();x.arc(ball.x,ball.y,ball.r+6,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(ball.x,ball.y,ball.r,0,7);x.fill();
    x.fillStyle="#9db1dd";x.font="700 14px system-ui";x.textAlign="left";x.fillText("LEVEL "+level,14,26);x.textAlign="right";x.fillText("♥".repeat(Math.max(lives,0)),466,26);
    if(over){x.fillStyle="rgba(3,7,24,.72)";x.fillRect(0,0,480,380);x.fillStyle="#fff";x.font="900 34px system-ui";x.textAlign="center";x.fillText("Game Over",240,180);x.font="600 17px system-ui";x.fillStyle="#c7d5f7";x.fillText("Score: "+score+"  ·  Tap to play again",240,214)}
  });
},
"sky-hop":function(){
  var c=makeCanvas(420,420),x=c.getContext("2d");
  var bird={y:200,v:0},pipes=[],frame=0,score=0,started=false,over=false;
  setMsg("Tap, click, or press Space to start flapping!");
  function flap(){if(over){restartGame();return}started=true;bird.v=-6.9;setMsg("")}
  c.addEventListener("pointerdown",function(e){e.preventDefault();flap()});
  onKey(function(e){if(e.key===" "||e.key==="ArrowUp"){e.preventDefault();flap()}});
  rafLoop(function(){
    x.fillStyle="#0a1a4a";x.fillRect(0,0,420,420);
    x.fillStyle="rgba(255,255,255,.75)";for(var i=0;i<36;i++){var sx=(i*97-frame*.3)%420;if(sx<0)sx+=420;x.fillRect(sx,(i*53)%300,2,2)}
    x.fillStyle="#fef9c3";x.beginPath();x.arc(368,58,24,0,7);x.fill();x.fillStyle="#0a1a4a";x.beginPath();x.arc(358,50,20,0,7);x.fill();
    x.fillStyle="rgba(52,211,153,.16)";for(var h2=0;h2<4;h2++){var hx=((h2*150-frame*.5)%560+560)%560-70;x.beginPath();x.arc(hx,404,86,Math.PI,0);x.fill()}
    x.fillStyle="#0d2a1a";x.fillRect(0,392,420,28);x.fillStyle="#34d399";x.fillRect(0,392,420,4);
    if(started&&!over){frame++;bird.v+=.36;bird.y+=bird.v;
      if(frame%118===0)pipes.push({x:440,gap:110+Math.random()*200,passed:false});
      pipes.forEach(function(p){p.x-=2.2;
        if(!p.passed&&p.x+58<92){p.passed=true;var perfect=Math.abs(bird.y-p.gap)<20;score+=perfect?3:1;
          setScore(score,Math.max(score,state.best["sky-hop"]||0));
          if(perfect)setMsg("🎯 PERFECT gate! +3 — right through the middle!")}
        if(92+15>p.x&&92-15<p.x+58&&(bird.y-14<p.gap-68||bird.y+14>p.gap+68))over=true});
      pipes=pipes.filter(function(p){return p.x>-70});
      if(bird.y>380||bird.y<12)over=true;
      if(over)setMsg("Crash! You cleared "+score+" gate"+(score===1?"":"s")+". Tap to fly again.")}
    pipes.forEach(function(p){x.fillStyle="#10b981";
      x.fillRect(p.x,0,58,p.gap-68);x.fillRect(p.x,p.gap+68,58,392-(p.gap+68));
      x.fillStyle="#10b981";x.fillRect(p.x-3,p.gap-86,64,18);x.fillRect(p.x-3,p.gap+68,64,18)});
    x.save();x.translate(92,bird.y);x.rotate(Math.max(-.45,Math.min(.8,bird.v*.06)));
    x.font="34px system-ui";x.textAlign="center";x.textBaseline="middle";x.fillText("🐦",0,2);x.restore();
    x.fillStyle="#fff";x.font="900 40px system-ui";x.textAlign="center";x.fillText(score,210,52);
    if(!started){x.font="700 17px system-ui";x.fillStyle="#c7d5f7";x.fillText("Tap to flap!",210,320)}
    if(over){x.fillStyle="rgba(3,7,24,.66)";x.fillRect(0,0,420,420);x.fillStyle="#fff";x.font="900 34px system-ui";x.fillText("Game Over",210,190);x.font="600 17px system-ui";x.fillStyle="#c7d5f7";x.fillText("Score: "+score+"  ·  Tap to retry",210,224)}
  });
},
"memory-match":function(){
  var syms=["★","♥","◆","●","▲","✿","☾","⚡"],deck=syms.concat(syms).sort(function(){return Math.random()-.5});
  var grid=document.createElement("div");grid.className="mem-grid";$("stage").appendChild(grid);
  var open=[],matched=0,moves=0,lock=false,secs=0;
  setScore(0,"0 moves","Moves");setMsg("Find all 8 pairs in as few moves as you can!");
  every(1000,function(){secs++});
  deck.forEach(function(s,i){var b=document.createElement("button");b.className="mem-card";b.textContent="?";b.setAttribute("aria-label","Hidden card "+(i+1));
    b.onclick=function(){if(lock||b.classList.contains("open")||b.classList.contains("done")||state.paused)return;
      b.classList.add("open");b.textContent=s;open.push({b:b,s:s});
      if(open.length===2){moves++;setScore(Math.max(0,matched*100-moves*2),moves+" moves","Moves");lock=true;
        var a=open[0],d=open[1];open=[];
        setTimeout(function(){if(a.s===d.s){a.b.classList.add("done");d.b.classList.add("done");matched++;
            var sc=Math.max(0,matched*100-moves*2);setScore(sc,moves+" moves","Moves");
            if(matched===8)setMsg("🎉 You win! "+moves+" moves in "+secs+" seconds. Score "+sc+". Tap Restart for a new shuffle.");
            else setMsg(matched+" of 8 pairs found. Keep going!");
          }else{a.b.classList.remove("open");d.b.classList.remove("open");a.b.textContent="?";d.b.textContent="?"}
          lock=false},980)}};
    grid.appendChild(b)});
},
"aim-rush":function(){
  var area=document.createElement("div");area.className="aim-area";$("stage").appendChild(area);
  var score=0,hits=0,left=30,playing=false,target=null;
  var startBtn=document.createElement("button");startBtn.className="btn";startBtn.textContent="▶ Start — 30 Seconds";
  startBtn.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)";area.appendChild(startBtn);
  setScore(0,"30s","Time Left");setMsg("Hit targets fast. Smaller targets = more points. Misses cost only 2!");
  function spawn(){if(target)target.remove();if(!playing)return;
    var size=Math.max(46,86-hits*1.4),t=document.createElement("button");t.className="aim-target";t.setAttribute("aria-label","Target");
    t.style.width=t.style.height=size+"px";
    t.style.left=Math.random()*(area.clientWidth-size-8)+4+"px";t.style.top=Math.random()*(area.clientHeight-size-8)+4+"px";
    t.onpointerdown=function(e){e.stopPropagation();if(state.paused)return;hits++;var pts=Math.round(120-size);score+=pts;setScore(score,left+"s","Time Left");setMsg("Hit! +"+pts+"  ·  "+hits+" targets down");spawn()};
    area.appendChild(t);target=t}
  area.addEventListener("pointerdown",function(){if(playing&&!state.paused){score=Math.max(0,score-2);setScore(score,left+"s","Time Left");setMsg("Miss! −2 points")}});
  startBtn.onclick=function(){startBtn.remove();playing=true;spawn();
    every(1000,function(){left--;setScore(score,Math.max(left,0)+"s","Time Left");
      if(left<=0){playing=false;if(target)target.remove();setMsg("⏰ Time up! "+hits+" hits, final score "+score+". Tap Restart to go again.")}})};
},
"merge-2048":function(){
  var gridEl=document.createElement("div");gridEl.className="merge-grid";$("stage").appendChild(gridEl);
  var cells=[];for(var i=0;i<16;i++){var d=document.createElement("div");d.className="merge-cell";gridEl.appendChild(d);cells.push(d)}
  var board=new Array(16).fill(0),score=0,over=false;
  var COLORS={2:"#334155",4:"#1d4ed8",8:"#0ea5e9",16:"#10b981",32:"#84cc16",64:"#eab308",128:"#f59e0b",256:"#f97316",512:"#ef4444",1024:"#ec4899",2048:"#8b5cf6"};
  function add(){var empty=[];board.forEach(function(v,i){if(!v)empty.push(i)});if(!empty.length)return;board[empty[Math.floor(Math.random()*empty.length)]]=Math.random()<.95?2:4}
  function draw(){cells.forEach(function(c,i){var v=board[i];c.textContent=v||"";c.style.background=v?(COLORS[v]||"#6d28d9"):"rgba(255,255,255,.07)";c.style.fontSize=v>=1000?"19px":"25px"})}
  function slide(line){var a=line.filter(function(v){return v}),out=[];for(var i=0;i<a.length;i++){if(a[i]===a[i+1]){out.push(a[i]*2);score+=a[i]*2;i++}else out.push(a[i])}while(out.length<4)out.push(0);return out}
  function move(dir){if(over||state.paused)return;var before=board.join(",");
    for(var i=0;i<4;i++){var idx=[];
      for(var j=0;j<4;j++){var r,c2;
        if(dir==="left"){r=i;c2=j}else if(dir==="right"){r=i;c2=3-j}else if(dir==="up"){r=j;c2=i}else{r=3-j;c2=i}
        idx.push(r*4+c2)}
      var merged=slide(idx.map(function(k){return board[k]}));
      idx.forEach(function(k,n){board[k]=merged[n]})}
    if(board.join(",")!==before){add();setScore(score,Math.max(score,state.best["merge-2048"]||0));
      if(board.indexOf(2048)>-1)setMsg("🏆 You made 2048! Keep merging for an even bigger score!");
      else if(board.every(function(v){return v})&&!canMove()){over=true;setMsg("No moves left! Final score "+score+". Tap Restart to try again.")}}
    draw()}
  function canMove(){for(var r=0;r<4;r++)for(var c2=0;c2<4;c2++){var v=board[r*4+c2];if(c2<3&&board[r*4+c2+1]===v)return true;if(r<3&&board[(r+1)*4+c2]===v)return true}return false}
  onKey(function(e){if(KEYDIR[e.key]){e.preventDefault();move(KEYDIR[e.key])}});
  swipe(gridEl,move);dpad(move);
  add();add();draw();setMsg("Slide tiles to merge matching numbers. Reach 2048!");
},
"star-catch":function(){
  var c=makeCanvas(460,400),x=c.getContext("2d");
  var basket={x:176,w:108},items=[],frame=0,score=0,lives=4,over=false,keys={},catchStreak=0;
  setScore(0,lives,"Lives");setMsg("Catch the stars ⭐ — dodge the bombs 💣!");
  function moveTo(clientX){var r=c.getBoundingClientRect();basket.x=Math.max(0,Math.min(460-basket.w,(clientX-r.left)/r.width*460-basket.w/2))}
  c.addEventListener("mousemove",function(e){moveTo(e.clientX)});
  c.addEventListener("touchmove",function(e){e.preventDefault();moveTo(e.touches[0].clientX)},{passive:false});
  c.addEventListener("click",function(){if(over)restartGame()});
  onKey(function(e){keys[e.key]=true;if(e.key.indexOf("Arrow")===0)e.preventDefault()});
  var up=function(e){keys[e.key]=false};document.addEventListener("keyup",up);state.cleanups.push(function(){document.removeEventListener("keyup",up)});
  rafLoop(function(){
    if(keys.ArrowLeft)basket.x=Math.max(0,basket.x-6);if(keys.ArrowRight)basket.x=Math.min(460-basket.w,basket.x+6);
    x.fillStyle="#081233";x.fillRect(0,0,460,400);
    x.fillStyle="rgba(255,255,255,.6)";for(var i=0;i<40;i++)x.fillRect((i*83)%460,(i*61)%340,2,2);
    if(!over){frame++;
      if(frame%Math.max(26,52-Math.floor(frame/420)*5)===0){var roll=Math.random();items.push({x:24+Math.random()*412,y:-20,vy:1.7+Math.random()*1.3+frame/3200,type:roll<.12?"bomb":roll<.28?"gold":"star"})}
      items.forEach(function(it){it.y+=it.vy;
        if(it.y>348&&it.y<382&&it.x>basket.x-6&&it.x<basket.x+basket.w+6){it.caught=true;
          if(it.type==="bomb"){lives--;setScore(score,lives,"Lives");setMsg(lives>0?"💣 Boom! "+lives+" "+(lives===1?"life":"lives")+" left.":"💣 Boom! Game over — score "+score+". Tap the board to retry.");if(lives<=0)over=true}
          else{catchStreak++;var pts=it.type==="gold"?30:10;if(catchStreak%5===0){pts+=20;setMsg("🔥 "+catchStreak+" stars in a row! Streak bonus +20")}
            score+=pts;setScore(score,lives,"Lives");if(it.type==="gold"&&catchStreak%5!==0)setMsg("🌟 Golden star! +30")}}
        if(it.y>410&&it.type!=="bomb"&&!it.caught){it.missed=true;catchStreak=0;lives--;setScore(score,lives,"Lives");setMsg(lives>0?"A star slipped away! "+lives+" "+(lives===1?"life":"lives")+" left.":"Game over! Score "+score+". Tap the board to retry.");if(lives<=0)over=true}});
      items=items.filter(function(it){return !it.caught&&!it.missed&&it.y<430})}
    x.fillStyle="#fef9c3";x.beginPath();x.arc(416,44,20,0,7);x.fill();x.fillStyle="#081233";x.beginPath();x.arc(407,37,17,0,7);x.fill();
    x.fillStyle="#0d2a1a";x.fillRect(0,388,460,12);x.fillStyle="#34d399";x.fillRect(0,388,460,3);
    items.forEach(function(it){x.font="30px system-ui";x.textAlign="center";x.textBaseline="middle";x.fillText(it.type==="bomb"?"💣":it.type==="gold"?"🌟":"⭐",it.x,it.y)});
    x.font="44px system-ui";x.textAlign="center";x.fillText("🧺",basket.x+basket.w/2,368);
    x.fillStyle="#9db1dd";x.font="700 15px system-ui";x.textAlign="right";x.fillText("♥".repeat(Math.max(lives,0)),446,24);
    if(over){x.fillStyle="rgba(3,7,24,.7)";x.fillRect(0,0,460,400);x.fillStyle="#fff";x.font="900 34px system-ui";x.textAlign="center";x.fillText("Game Over",230,188);x.font="600 17px system-ui";x.fillStyle="#c7d5f7";x.fillText("Score: "+score+"  ·  Tap to play again",230,222)}
  });
},
"math-rush":function(){
  var box=document.createElement("div");box.className="math-box";$("stage").appendChild(box);
  var score=0,streak=0,left=60,playing=false,answer=0;
  box.innerHTML='<div class="math-q" id="mq">Ready?</div><div class="math-opts" id="mo"></div>';
  var startBtn=document.createElement("button");startBtn.className="btn";startBtn.textContent="▶ Start — 60 Seconds";startBtn.style.marginTop="18px";box.appendChild(startBtn);
  setScore(0,"60s","Time Left");setMsg("Solve as many as you can. Wrong answers cost only 1 second!");
  function question(){var lvl=1+Math.floor(streak/5),a,b,op=["+","−","×"][Math.floor(Math.random()*3)];
    if(op==="×"){a=2+Math.floor(Math.random()*(6+lvl*2));b=2+Math.floor(Math.random()*9);answer=a*b}
    else{a=5+Math.floor(Math.random()*(20*lvl));b=3+Math.floor(Math.random()*(15*lvl));if(op==="−"&&b>a){var t=a;a=b;b=t}answer=op==="+"?a+b:a-b}
    $("mq").textContent=a+" "+op+" "+b+" = ?";
    var opts=[answer];while(opts.length<4){var d=answer+[1,-1,2,-2,10,-10,3,-3][Math.floor(Math.random()*8)];if(d>=0&&opts.indexOf(d)<0)opts.push(d)}
    opts.sort(function(){return Math.random()-.5});
    $("mo").innerHTML=opts.map(function(o,i){return '<button data-v="'+o+'">'+o+'</button>'}).join("");
    [].forEach.call($("mo").children,function(btn){btn.onclick=function(){pick(btn)}})}
  function pick(btn){if(!playing||state.paused)return;var v=+btn.dataset.v;
    if(v===answer){btn.classList.add("right");streak++;score+=10+Math.min(streak,10);setScore(score,left+"s","Time Left");setMsg("✅ Correct! Streak: "+streak);setTimeout(question,260)}
    else{btn.classList.add("wrong");streak=0;left=Math.max(0,left-1);setScore(score,left+"s","Time Left");setMsg("❌ Not quite — minus 1 second. Try again!")}}
  onKey(function(e){var n=parseInt(e.key,10);if(n>=1&&n<=4&&$("mo").children[n-1])pick($("mo").children[n-1])});
  startBtn.onclick=function(){startBtn.remove();playing=true;question();
    every(1000,function(){left--;setScore(score,Math.max(left,0)+"s","Time Left");
      if(left<=0){playing=false;$("mq").textContent="⏰ Time Up!";$("mo").innerHTML="";setMsg("Final score "+score+". Tap Restart to beat it!")}})};
},
"reaction-tap":function(){
  var pad=document.createElement("button");pad.className="react-box";$("stage").appendChild(pad);
  var round=0,total=0,state2="idle",t0=0,timer=null,bestMs=0;
  function show(html,cls){pad.className="react-box"+(cls?" "+cls:"");pad.innerHTML=html}
  show("⚡ Tap to Start<small>Wait for green, then tap as fast as you can. 5 rounds.</small>");
  setScore(0,"0 / 5","Round");setMsg("Reflex test! Tap the moment it turns green.");
  pad.onclick=function(){if(state.paused)return;
    if(state2==="idle"||state2==="done"){round=0;total=0;bestMs=0;next()}
    else if(state2==="waiting"){clearTimeout(timer);state2="idle";
      show("😅 Too Soon!<small>Wait for green. Tap to try the round again.</small>","wait");
      setMsg("Early tap! Start the round again.")}
    else if(state2==="go"){var ms=Math.round(performance.now()-t0);round++;
      var pts=Math.max(20,620-ms);total+=pts;if(!bestMs||ms<bestMs)bestMs=ms;
      setScore(total,round+" / 5","Round");
      if(round>=5){state2="done";
        show("🏁 "+ms+" ms<small>Total "+total+" pts · Fastest "+bestMs+" ms. Tap to play again!</small>");
        setMsg("Done! Fastest reaction "+bestMs+"ms — "+(bestMs<220?"elite reflexes! 🔥":bestMs<300?"sharp!":"practice will make you faster!"))}
      else{state2="idle";
        show("⚡ "+ms+" ms<small>+"+pts+" pts · Round "+round+" of 5 done. Tap for the next round.</small>");
        setMsg(ms<250?"Lightning fast! ⚡":"Good — you can go even faster!")}}
  };
  function next(){state2="waiting";show("🔴 Wait for green…","wait");setMsg("Patience… tap the moment it turns green!");
    timer=setTimeout(function(){if(!pad.isConnected||state2!=="waiting")return;
      state2="go";t0=performance.now();show("🟢 TAP!","go")},1100+Math.random()*2400)}
  state.cleanups.push(function(){clearTimeout(timer)});
},
"color-match":function(){
  var COLORS=[["RED","#ef4444"],["BLUE","#3b82f6"],["GREEN","#22c55e"],["YELLOW","#eab308"],["PURPLE","#a855f7"]];
  var box=document.createElement("div");box.className="big-stage";$("stage").appendChild(box);
  box.innerHTML='<div class="color-word" id="cw">Ready?</div><div class="color-opts" id="co" style="margin:0 auto"></div>';
  var score=0,streak=0,left=45,playing=false,ink=null;
  var startBtn=document.createElement("button");startBtn.className="btn";startBtn.textContent="▶ Start — 45 Seconds";startBtn.style.marginTop="18px";box.appendChild(startBtn);
  setScore(0,"45s","Time Left");setMsg("Do not read the word — tap the ink color!");
  function question(){var w=COLORS[Math.floor(Math.random()*COLORS.length)];
    do{ink=COLORS[Math.floor(Math.random()*COLORS.length)]}while(ink[0]===w[0]);
    var cw=$("cw");cw.textContent=w[0];cw.style.color=ink[1];
    var opts=[ink];while(opts.length<4){var c=COLORS[Math.floor(Math.random()*COLORS.length)];
      if(!opts.some(function(o){return o[0]===c[0]}))opts.push(c)}
    opts.sort(function(){return Math.random()-.5});
    $("co").innerHTML=opts.map(function(c){return '<button data-v="'+c[0]+'" style="background:'+c[1]+'">'+c[0]+'</button>'}).join("");
    [].forEach.call($("co").children,function(b){b.onclick=function(){pick(b)}})}
  function pick(b){if(!playing||state.paused)return;
    if(b.dataset.v===ink[0]){streak++;score+=10+Math.min(streak*2,20);setScore(score,left+"s","Time Left");
      setMsg("✅ Correct color! Streak: "+streak);question()}
    else{streak=0;left=Math.max(0,left-1);setScore(score,left+"s","Time Left");
      setMsg("❌ That was the word, not the color! −1 second")}}
  startBtn.onclick=function(){startBtn.remove();playing=true;question();
    every(1000,function(){left--;setScore(score,Math.max(left,0)+"s","Time Left");
      if(left<=0){playing=false;$("cw").textContent="⏰ Time Up!";$("cw").style.color="#fff";$("co").innerHTML="";
        setMsg("Final score "+score+". Tap Restart to beat it!")}})};
},
"whack-mole":function(){
  var grid=document.createElement("div");grid.className="mole-grid";$("stage").appendChild(grid);
  var holes=[],score=0,hits=0,left=30,playing=true,active=-1,golden=false,popTimer=null;
  for(var i=0;i<9;i++){(function(i){var b=document.createElement("button");b.className="mole-hole";
    b.setAttribute("aria-label","Hole "+(i+1));
    b.onclick=function(){if(!playing||state.paused||i!==active)return;
      var pts=golden?30:10;score+=pts;hits++;setScore(score,left+"s","Time Left");
      setMsg(golden?"🌟 Golden mole! +30":"Whack! +10 · "+hits+" moles down");
      hide();pop()};
    grid.appendChild(b);holes.push(b)})(i)}
  setScore(0,"30s","Time Left");setMsg("Whack each mole the moment it pops up! Golden mole = 30 points.");
  function hide(){if(active>-1){holes[active].textContent="";holes[active].classList.remove("pop");active=-1}}
  function pop(){if(!playing)return;hide();
    active=Math.floor(Math.random()*9);golden=Math.random()<.18;
    holes[active].textContent=golden?"🌟":"🐹";holes[active].classList.add("pop");
    clearTimeout(popTimer);
    popTimer=setTimeout(function(){if(!grid.isConnected)return;hide();pop()},Math.max(640,980-hits*12))}
  pop();
  every(1000,function(){left--;setScore(score,Math.max(left,0)+"s","Time Left");
    if(left<=0){playing=false;hide();clearTimeout(popTimer);
      setMsg("⏰ Time up! "+hits+" moles whacked, score "+score+". Tap Restart to go again.")}});
  state.cleanups.push(function(){clearTimeout(popTimer)});
},
"neon-sequence":function(){
  var PADS=[["🔴","#ef4444"],["🟢","#22c55e"],["🔵","#3b82f6"],["🟡","#eab308"]];
  var wrap=document.createElement("div");wrap.className="big-stage";$("stage").appendChild(wrap);
  var grid=document.createElement("div");grid.className="seq-grid";grid.style.margin="0 auto";wrap.appendChild(grid);
  var pads=[],seq=[],input=[],level=0,accepting=false,over=false,token=0;
  PADS.forEach(function(p,i){var b=document.createElement("button");b.className="seq-pad";
    b.style.background="linear-gradient(160deg,"+p[1]+",#0b1538)";b.textContent=p[0];
    b.setAttribute("aria-label","Pad "+(i+1));
    b.onclick=function(){if(!accepting||state.paused||over)return;flash(i);input.push(i);
      var n=input.length-1;
      if(input[n]!==seq[n]){over=true;accepting=false;
        setMsg("❌ Wrong pad! You reached level "+level+", score "+(level-1)*20+". Tap Restart to retry.");return}
      if(input.length===seq.length){accepting=false;setScore(level*20,level,"Level");
        setMsg("✅ Level "+level+" complete! The next pattern is coming…");
        var tk=token;setTimeout(function(){if(tk===token&&grid.isConnected)nextLevel()},900)}};
    grid.appendChild(b);pads.push(b)});
  var startBtn=document.createElement("button");startBtn.className="btn";startBtn.textContent="▶ Start Sequence";startBtn.style.marginTop="18px";wrap.appendChild(startBtn);
  setScore(0,0,"Level");setMsg("Watch the pattern, then tap it back exactly. It grows by one step every level!");
  function flash(i){pads[i].classList.add("lit");
    setTimeout(function(){pads[i].classList.remove("lit")},520)}
  function playSeq(){accepting=false;input=[];var tk=token;
    setMsg("👀 Watch… the level "+level+" pattern");
    seq.forEach(function(p,i){setTimeout(function(){
      if(tk!==token||!grid.isConnected)return;flash(p);
      if(i===seq.length-1)setTimeout(function(){if(tk===token){accepting=true;setMsg("🎯 Your turn — repeat the pattern!")}},420)
    },820*(i+1))})}
  function nextLevel(){level++;seq.push(Math.floor(Math.random()*4));
    setScore((level-1)*20,level,"Level");playSeq()}
  startBtn.onclick=function(){startBtn.remove();token++;seq=[];level=0;over=false;nextLevel()};
  state.cleanups.push(function(){token++});
}};
