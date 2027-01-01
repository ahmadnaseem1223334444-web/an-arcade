Object.assign(ENGINES,{
"tic-tac-toe":function(){
  var grid=document.createElement("div");grid.className="ttt-grid";$("stage").appendChild(grid);
  var cells=[],board=new Array(9).fill(""),score=0,wins=0,round=1,locked=false,token=0;
  var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for(var i=0;i<9;i++){(function(i){var b=document.createElement("button");b.className="ttt-cell";
    b.setAttribute("aria-label","Square "+(i+1));
    b.onclick=function(){if(locked||board[i]||state.paused)return;place(i,"X");
      if(!finish()){locked=true;var tk=token;
        setTimeout(function(){if(tk!==token||!grid.isConnected)return;
          place(aiMove(),"O");locked=false;finish()},420)}};
    grid.appendChild(b);cells.push(b)})(i)}
  setScore(0,"Round 1","Match");setMsg("You are X. Three in a line — beat the computer!");
  function place(i,who){board[i]=who;cells[i].textContent=who;cells[i].className="ttt-cell "+who.toLowerCase()}
  function winner(){for(var k=0;k<LINES.length;k++){var L=LINES[k];
    if(board[L[0]]&&board[L[0]]===board[L[1]]&&board[L[1]]===board[L[2]])return{w:board[L[0]],line:L}}return null}
  function aiMove(){var empty=[];board.forEach(function(v,i){if(!v)empty.push(i)});
    function find(who){for(var k=0;k<LINES.length;k++){var L=LINES[k];
      var vals=L.map(function(i){return board[i]});
      if(vals.filter(function(v){return v===who}).length===2&&vals.indexOf("")>-1)
        return L[vals.indexOf("")]}return -1}
    var m=find("O");if(m>-1)return m;
    m=find("X");if(m>-1&&Math.random()<.62)return m;
    if(!board[4]&&Math.random()<.5)return 4;
    var corners=[0,2,6,8].filter(function(i){return !board[i]});
    if(corners.length&&Math.random()<.5)return corners[Math.floor(Math.random()*corners.length)];
    return empty[Math.floor(Math.random()*empty.length)]}
  function finish(){var res=winner();
    if(!res&&board.every(function(v){return v})){score+=30;setScore(score,"Round "+round,"Match");
      setMsg("🤝 Draw! +30 points. Next round…");nextRound();return true}
    if(!res)return false;
    res.line.forEach(function(i){cells[i].classList.add("win")});
    if(res.w==="X"){wins++;score+=100;setMsg("🏆 You win! +100 points. Wins: "+wins)}
    else setMsg("🤖 The computer wins. The next round is yours!");
    setScore(score,"Round "+round,"Match");nextRound();return true}
  function nextRound(){locked=true;var tk=token;
    setTimeout(function(){if(tk!==token||!grid.isConnected)return;
      board=new Array(9).fill("");round++;locked=false;
      cells.forEach(function(c){c.textContent="";c.className="ttt-cell"});
      setScore(score,"Round "+round,"Match");
      if(round%2===0){place(aiMove(),"O");setMsg("Round "+round+" — the computer moves first!")}
      else setMsg("Round "+round+" — your move first!")},1500)}
  state.cleanups.push(function(){token++});
},
"rock-paper-scissors":function(){
  var CHOICES=[["rock","✊","Rock"],["paper","✋","Paper"],["scissors","✌️","Scissors"]];
  var BEATS={rock:"scissors",paper:"rock",scissors:"paper"};
  var box=document.createElement("div");box.className="big-stage";$("stage").appendChild(box);
  box.innerHTML='<div class="rps-hands"><span><span id="rpsYou">❓</span><small>You</small></span><span style="font-size:34px;align-self:center">VS</span><span><span id="rpsCpu">❓</span><small>Computer</small></span></div><div class="rps-opts" id="rpsOpts"></div>';
  var score=0,streak=0,wins=0,rounds=0;
  setScore(0,"0 streak","Streak");setMsg("Rock, paper or scissors — make your move!");
  $("rpsOpts").innerHTML=CHOICES.map(function(c){return '<button data-v="'+c[0]+'" aria-label="'+c[2]+'">'+c[1]+'<small>'+c[2]+'</small></button>'}).join("");
  [].forEach.call($("rpsOpts").children,function(b){b.onclick=function(){if(state.paused)return;
    var you=b.dataset.v,cpu=CHOICES[Math.floor(Math.random()*3)][0];rounds++;
    $("rpsYou").textContent=CHOICES.filter(function(c){return c[0]===you})[0][1];
    $("rpsCpu").textContent=CHOICES.filter(function(c){return c[0]===cpu})[0][1];
    if(you===cpu){score+=10;setMsg("🤝 Tie! +10 points. Choose again!")}
    else if(BEATS[you]===cpu){streak++;wins++;var pts=50+Math.min(streak-1,5)*10;score+=pts;
      setMsg("🏆 You win! +"+pts+" points · streak "+streak+" · wins "+wins+"/"+rounds)}
    else{streak=0;setMsg("😖 The computer wins. Streak over — try again!")}
    setScore(score,streak+" streak","Streak")}});
},
"word-scramble":function(){
  var WORDS=[["APPLE","Fruit"],["MANGO","Fruit"],["TIGER","Animal"],["EAGLE","Bird"],["OCEAN","Nature"],["RIVER","Nature"],["GUITAR","Music"],["PLANET","Space"],["ROCKET","Space"],["BRIDGE","City"],["CASTLE","Building"],["GARDEN","Nature"],["SCHOOL","Place"],["CRICKET","Sport"],["FOOTBALL","Sport"],["RAINBOW","Sky"],["DIAMOND","Gem"],["PENGUIN","Bird"],["ELEPHANT","Animal"],["BUTTERFLY","Insect"],["MOUNTAIN","Nature"],["COMPUTER","Tech"],["KEYBOARD","Tech"],["CHOCOLATE","Sweet"]];
  var box=document.createElement("div");box.className="big-stage";$("stage").appendChild(box);
  box.innerHTML='<div class="word-scramble" id="wsWord">Ready?</div><p class="word-hint" id="wsHint">Put the letters in the right order!</p>'
    +'<form class="word-form" id="wsForm"><input id="wsInput" autocomplete="off" autocapitalize="characters" aria-label="Your answer" placeholder="WORD"><button class="btn" type="submit" style="padding:12px 20px">Check ✓</button><button class="btn ghost" type="button" id="wsSkip" style="padding:12px 18px">Skip ›</button></form>';
  var score=0,solved=0,left=60,playing=false,current=null,pool=[];
  var startBtn=document.createElement("button");startBtn.className="btn";startBtn.textContent="▶ Start — 60 Seconds";startBtn.style.marginTop="18px";box.appendChild(startBtn);
  setScore(0,"60s","Time Left");setMsg("Check the hint, build the word, press Enter!");
  function scramble(w){var a=w.split(""),out;
    do{out=a.slice().sort(function(){return Math.random()-.5}).join("")}while(out===w&&w.length>2);
    return out}
  function next(){if(!pool.length)pool=WORDS.slice().sort(function(){return Math.random()-.5});
    current=pool.pop();
    $("wsWord").textContent=scramble(current[0]);
    $("wsHint").textContent="Hint: "+current[1]+" · "+current[0].length+" letters · first letter: "+current[0][0];
    $("wsInput").value="";$("wsInput").focus()}
  $("wsForm").onsubmit=function(e){e.preventDefault();if(!playing||state.paused)return;
    var v=$("wsInput").value.trim().toUpperCase();
    if(v===current[0]){solved++;var pts=current[0].length*15;score+=pts;
      setScore(score,left+"s","Time Left");
      setMsg("✅ "+current[0]+"! +"+pts+" points · "+solved+" words solved");next()}
    else setMsg("❌ Not quite — hint: "+current[1]+". Try again, or press Skip.")};
  $("wsSkip").onclick=function(){if(playing&&!state.paused){setMsg("⏭️ The word was: "+current[0]);next()}};
  startBtn.onclick=function(){startBtn.remove();playing=true;next();
    every(1000,function(){left--;setScore(score,Math.max(left,0)+"s","Time Left");
      if(left<=0){playing=false;$("wsWord").textContent="⏰ Time Up!";
        $("wsHint").textContent=solved+" words solved";
        setMsg("Final score "+score+" — "+solved+" words. Tap Restart to beat it!")}})};
},
"neon-dodge":function(){
  var c=makeCanvas(420,440),x=c.getContext("2d");
  var ship={x:210,y:380},blocks=[],frame=0,score=0,over=false,keys={};
  setMsg("Dodge the blocks! Pilot your ship with mouse, finger or arrow keys.");
  function moveTo(e){var r=c.getBoundingClientRect(),cx=e.touches?e.touches[0].clientX:e.clientX,
    cy=e.touches?e.touches[0].clientY:e.clientY;
    ship.x=Math.max(22,Math.min(398,(cx-r.left)/r.width*420));
    ship.y=Math.max(60,Math.min(414,(cy-r.top)/r.height*440))}
  c.addEventListener("mousemove",moveTo);
  c.addEventListener("touchmove",function(e){e.preventDefault();moveTo(e)},{passive:false});
  c.addEventListener("click",function(){if(over)restartGame()});
  onKey(function(e){keys[e.key]=true;if(e.key.indexOf("Arrow")===0)e.preventDefault()});
  var up=function(e){keys[e.key]=false};document.addEventListener("keyup",up);
  state.cleanups.push(function(){document.removeEventListener("keyup",up)});
  rafLoop(function(){
    if(keys.ArrowLeft)ship.x=Math.max(22,ship.x-6);
    if(keys.ArrowRight)ship.x=Math.min(398,ship.x+6);
    if(keys.ArrowUp)ship.y=Math.max(60,ship.y-6);
    if(keys.ArrowDown)ship.y=Math.min(414,ship.y+6);
    x.fillStyle="#050b26";x.fillRect(0,0,420,440);
    x.fillStyle="rgba(255,255,255,.65)";
    for(var i=0;i<44;i++){var sy=(i*67+frame*(1+(i%3)))%440;x.fillRect((i*89)%420,sy,2,2)}
    if(!over){frame++;
      if(frame%Math.max(26,50-Math.floor(frame/360)*4)===0)
        blocks.push({x:16+Math.random()*388,y:-30,s:22+Math.random()*30,
          vy:2.2+Math.random()*1.4+frame/1900,rot:Math.random()*3});
      blocks.forEach(function(b){b.y+=b.vy;b.rot+=.02;
        if(!b.near&&b.y>ship.y+14&&Math.abs(b.x-ship.x)<b.s/2+34){b.near=true;score+=5;
          setScore(score,Math.max(score,state.best["neon-dodge"]||0));setMsg("😱 NEAR MISS! +5 — that was so close!")}
        if(Math.abs(b.x-ship.x)<b.s/2+10&&Math.abs(b.y-ship.y)<b.s/2+11){over=true;
          setMsg("💥 Crash! You survived to "+score+" points. Tap the board to fly again.")}});
      blocks=blocks.filter(function(b){return b.y<480});
      if(frame%6===0){score+=2;setScore(score,Math.max(score,state.best["neon-dodge"]||0))}}
    blocks.forEach(function(b){x.save();x.translate(b.x,b.y);x.rotate(b.rot);
      x.fillStyle="rgba(220,38,38,.28)";x.strokeStyle="#f87171";x.lineWidth=2.5;
      
      x.beginPath();x.roundRect(-b.s/2,-b.s/2,b.s,b.s,6);x.fill();x.stroke();x.restore()});
    x.save();x.translate(ship.x,ship.y);
    x.fillStyle="#e0fbff";x.beginPath();x.moveTo(0,-24);x.lineTo(17,16);x.lineTo(6,10);
    x.lineTo(-6,10);x.lineTo(-17,16);x.closePath();x.fill();
    x.fillStyle="#2f7bff";x.beginPath();x.arc(0,-4,6,0,7);x.fill();
    x.fillStyle="#fbbf24";x.beginPath();x.moveTo(-6,12);x.lineTo(0,26+Math.random()*8);
    x.lineTo(6,12);x.closePath();x.fill();x.restore();
    x.fillStyle="#9db1dd";x.font="700 14px system-ui";x.textAlign="left";
    x.fillText("SURVIVAL "+score,14,26);
    if(over){x.fillStyle="rgba(3,7,24,.72)";x.fillRect(0,0,420,440);
      x.fillStyle="#fff";x.font="900 34px system-ui";x.textAlign="center";
      x.fillText("Ship Down!",210,200);x.font="600 17px system-ui";x.fillStyle="#c7d5f7";
      x.fillText("Score: "+score+"  ·  Tap to fly again",210,234)}
  });
},
"tower-stack":function(){
  var c=makeCanvas(420,480),x=c.getContext("2d");
  var W=420,H=480,BH=26,baseY=H-52;
  var stack=[{x:110,w:200,hue:190}],cur=null,debris=[],sparks=[];
  var floors=0,score=0,streak=0,over=false,cam=0,last=0;
  var btn=document.createElement("button");btn.className="btn";
  btn.textContent="⬇ Drop the Block";
  btn.style.cssText="width:min(420px,100%);margin-top:12px;font-size:16px";
  btn.setAttribute("aria-label","Drop the sliding block onto the tower");
  $("stage").appendChild(btn);
  function top(){return stack[stack.length-1]}
  function speed(){return Math.min(150+floors*7,340)}
  function newBlock(){var w=top().w,fromLeft=Math.random()<.5;
    cur={x:fromLeft?6:W-6-w,w:w,dir:fromLeft?1:-1,hue:(190+(floors+1)*14)%360}}
  function blockY(i){return baseY-i*BH+cam}
  function burst(cx,cy){for(var i=0;i<16;i++)sparks.push({x:cx,y:cy,
    vx:(Math.random()-.5)*260,vy:-40-Math.random()*170,life:1,
    col:["#c6f135","#00e5ff","#fbbf24","#fff"][i%4]})}
  function drop(){if(over){restartGame();return}
    if(state.paused||!cur)return;
    var t=top(),dx=cur.x-t.x,y=blockY(stack.length);
    if(Math.abs(dx)<=7){streak++;var bonus=20+streak*10;
      score+=10+bonus;floors++;
      var nw=Math.min(200,cur.w+6);
      var nx=Math.max(6,Math.min(W-6-nw,t.x-(nw-cur.w)/2));
      stack.push({x:nx,w:nw,hue:cur.hue});burst(nx+nw/2,y);
      beep(1180,.16,"triangle");buzz(35);
      setMsg("🎯 PERFECT x"+streak+"! +"+(10+bonus)+(nw>cur.w?" — your block grew wider!":" — flawless!"));
    }else{var left=Math.max(cur.x,t.x),
        right=Math.min(cur.x+cur.w,t.x+t.w),overlap=right-left;
      if(overlap<=4){debris.push({x:cur.x,w:cur.w,y:y,vy:0,hue:cur.hue,rot:0});
        cur=null;over=true;btn.textContent="▶ Stack Again";
        setScore(score,floors,"Floors");
        setMsg("💥 Missed! Game over — you built "+floors+" floor"
          +(floors===1?"":"s")+" for "+score+" points. Tap to stack again.");
        return}
      if(cur.x<t.x)debris.push({x:cur.x,w:t.x-cur.x,y:y,vy:0,hue:cur.hue,rot:0});
      else debris.push({x:right,w:cur.x+cur.w-right,y:y,vy:0,hue:cur.hue,rot:0});
      streak=0;floors++;score+=10;
      stack.push({x:left,w:overlap,hue:cur.hue});
      if(overlap<36)setMsg("😱 So narrow — only "+Math.round(overlap)
        +"px left! One PERFECT drop grows it back.");
      else if(floors%10===0)setMsg("🏗️ Floor "+floors
        +"! The blocks slide faster now — stay sharp!");
      else setMsg("")}
    setScore(score,floors,"Floors");newBlock()}
  c.addEventListener("pointerdown",function(e){e.preventDefault();drop()});
  btn.onclick=drop;
  onKey(function(e){if((e.key===" "||e.key==="ArrowDown")&&!e.repeat){
    e.preventDefault();drop()}});
  newBlock();setScore(0,0,"Floors");
  setMsg("Tap the board, press Space, or hit DROP when the block lines up!");
  function drawBlock(bx,by,bw,hue,glow){
    x.fillStyle="hsl("+hue+",85%,"+(glow?62:54)+"%)";
    x.beginPath();x.roundRect(bx,by,bw,BH-3,6);x.fill();
    x.fillStyle="rgba(255,255,255,.34)";x.fillRect(bx+4,by+3,Math.max(bw-8,0),5);
    x.fillStyle="rgba(0,0,20,.28)";x.fillRect(bx+4,by+BH-10,Math.max(bw-8,0),5);
    x.strokeStyle=glow?"#c6f135":"rgba(255,255,255,.35)";
    x.lineWidth=glow?3:1.5;
    x.beginPath();x.roundRect(bx,by,bw,BH-3,6);x.stroke()}
  rafLoop(function(ts){var dt=last?Math.min(32,ts-last):16;last=ts;
    var targetCam=Math.max(0,(stack.length-11)*BH);
    cam+=(targetCam-cam)*Math.min(1,dt/140);
    if(cur&&!over){cur.x+=cur.dir*speed()*dt/1000;
      if(cur.x<4){cur.x=4;cur.dir=1}
      if(cur.x+cur.w>W-4){cur.x=W-4-cur.w;cur.dir=-1}}
    debris.forEach(function(d){d.vy+=900*dt/1000;d.y+=d.vy*dt/1000;
      d.rot+=dt/260});
    debris=debris.filter(function(d){return d.y<H+60});
    sparks.forEach(function(p){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;
      p.vy+=520*dt/1000;p.life-=dt/620});
    sparks=sparks.filter(function(p){return p.life>0});
    var grad=x.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,"#0a1440");grad.addColorStop(1,"#050b26");
    x.fillStyle=grad;x.fillRect(0,0,W,H);
    x.fillStyle="rgba(255,255,255,.7)";
    for(var i=0;i<42;i++)x.fillRect((i*89)%W,(i*61)%340,2,2);
    x.fillStyle="#fef9c3";x.beginPath();x.arc(372,52,22,0,7);x.fill();
    x.fillStyle="#0a1440";x.beginPath();x.arc(362,45,18,0,7);x.fill();
    x.fillStyle="#0d2a1a";x.fillRect(0,H-26,W,26);
    x.fillStyle="#34d399";x.fillRect(0,H-26,W,4);
    x.fillStyle="rgba(0,229,255,.16)";
    x.fillRect(70,H-52,280,26);
    x.strokeStyle="rgba(0,229,255,.55)";x.lineWidth=2;
    x.strokeRect(70,H-52,280,26);
    var t=top(),aligned=cur&&Math.abs(cur.x-t.x)<=7;
    if(cur&&!over){var gy=blockY(stack.length);
      x.strokeStyle=aligned?"rgba(198,241,53,.95)":"rgba(0,229,255,.4)";
      x.lineWidth=2;x.setLineDash([6,6]);
      [t.x,t.x+t.w].forEach(function(gx){x.beginPath();
        x.moveTo(gx,gy-6);x.lineTo(gx,gy+BH+8);x.stroke()});
      x.setLineDash([]);
      for(var g=3;g>=1;g--){x.globalAlpha=.10;
        drawBlock(cur.x-cur.dir*g*13,gy,cur.w,cur.hue,false)}
      x.globalAlpha=1}
    stack.forEach(function(b,i){var by=blockY(i);
      if(by>H+BH||by<-BH)return;drawBlock(b.x,by,b.w,b.hue,false);
      if(i>0&&i%10===0){x.fillStyle="rgba(255,255,255,.85)";
        x.font="800 12px system-ui";x.textAlign="left";
        x.fillText("🏁 "+i,Math.min(b.x+b.w+8,W-44),by+17)}});
    debris.forEach(function(d){x.save();
      x.translate(d.x+d.w/2,d.y+BH/2);x.rotate(d.rot*.35);
      x.globalAlpha=.85;drawBlock(-d.w/2,-BH/2,d.w,d.hue,false);
      x.restore();x.globalAlpha=1});
    if(cur&&!over)drawBlock(cur.x,blockY(stack.length),cur.w,cur.hue,aligned);
    sparks.forEach(function(p){x.globalAlpha=Math.max(p.life,0);
      x.fillStyle=p.col;x.fillRect(p.x-3,p.y-3,6,6)});
    x.globalAlpha=1;
    x.fillStyle="#fff";x.font="900 30px system-ui";x.textAlign="left";
    x.fillText("FLOOR "+floors,16,40);
    if(streak>=2){x.fillStyle="#c6f135";x.font="900 19px system-ui";
      x.fillText("🔥 PERFECT x"+streak,16,66)}
    x.fillStyle="#9db1dd";x.font="700 13px system-ui";x.textAlign="right";
    x.fillText(over?"":(aligned?"✨ PERFECT ZONE — DROP!":"Line it up…"),W-16,40);
    if(over){x.fillStyle="rgba(3,7,24,.66)";x.fillRect(0,0,W,H);
      x.fillStyle="#fff";x.font="900 36px system-ui";x.textAlign="center";
      x.fillText("Tower Down!",W/2,196);
      x.font="600 18px system-ui";x.fillStyle="#c7d5f7";
      x.fillText(floors+" floors · "+score+" points",W/2,232);
      x.fillText("Tap to stack again",W/2,260)}
  });
}
,
"bubble-pop":function(){
  var c=makeCanvas(420,480),x=c.getContext("2d");
  var W=420,H=480,bubbles=[],parts=[],floats=[];
  var score=0,popped=0,streak=0,bestStreak=0,timeLeft=45,over=false,last=0,spawnAt=0,elapsed=0;
  var HUES=[190,320,265,150,25,210];
  function level(){return 1+Math.floor(elapsed/12)}
  function spawn(){var roll=Math.random(),kind=roll<.07?"gold":roll<.12?"clock":roll<.22?"bomb":"normal";
    var r=kind==="gold"?24:kind==="bomb"?25:26+Math.random()*14;
    bubbles.push({x:r+8+Math.random()*(W-2*r-16),y:H+r+6,r:r,kind:kind,
      hue:HUES[Math.floor(Math.random()*HUES.length)],
      vy:(46+level()*11+Math.random()*26)*(kind==="gold"?1.35:1),
      wob:Math.random()*6.28,wobSp:.8+Math.random()*1.4})}
  function burst(bx,by,hue,n){for(var i=0;i<n;i++){var a=Math.random()*6.28,sp=40+Math.random()*150;
    parts.push({x:bx,y:by,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-30,life:1,hue:hue})}}
  function floatText(tx,ty,txt,col){floats.push({x:tx,y:ty,txt:txt,col:col,life:1})}
  function endGame(){over=true;setScore(score,popped,"Popped");
    setMsg("⏰ Time up! Game over — you popped "+popped+" bubbles for "+score
      +" points. Best streak x"+bestStreak+". Tap Play Again to pop more!");
    beep(520,.25,"triangle");buzz(60)}
  function popAt(px,py){if(over||state.paused)return;
    for(var i=bubbles.length-1;i>=0;i--){var b=bubbles[i];
      var dx=px-b.x,dy=py-b.y;
      if(dx*dx+dy*dy<=(b.r+8)*(b.r+8)){bubbles.splice(i,1);
        if(b.kind==="bomb"){score=Math.max(0,score-30);streak=0;
          burst(b.x,b.y,350,22);floatText(b.x,b.y,"-30","#fb7185");
          beep(140,.3,"sawtooth");buzz(90);
          setMsg("💥 Boom! That was a bomb bubble — minus 30 points. Dodge the spiky ones!")}
        else{streak++;if(streak>bestStreak)bestStreak=streak;popped++;
          var pts=b.kind==="gold"?50:10,bonus=streak>=5?5:0;
          if(b.kind==="clock"){timeLeft=Math.min(60,timeLeft+3);
            floatText(b.x,b.y,"+3s","#c6f135");beep(1320,.18,"triangle");
            setMsg("⏱️ Clock bubble! +3 seconds — keep popping!")}
          else floatText(b.x,b.y,"+"+(pts+bonus),b.kind==="gold"?"#fbbf24":"#fff");
          score+=pts+bonus;burst(b.x,b.y,b.kind==="gold"?45:b.hue,b.kind==="gold"?26:14);
          beep(b.kind==="gold"?1560:700+streak*28,.1,"sine");buzz(18);
          if(b.kind==="gold")setMsg("⭐ GOLDEN bubble! +50 points — amazing!");
          else if(streak>0&&streak%10===0)setMsg("🔥 Streak x"+streak+"! Every pop now earns a +5 bonus!")}
        setScore(score,popped,"Popped");return}}}
  c.addEventListener("pointerdown",function(e){e.preventDefault();
    var r=c.getBoundingClientRect();
    popAt((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)});
  onKey(function(e){if(e.key===" "&&!e.repeat){e.preventDefault();
    var t=null;bubbles.forEach(function(b){if(b.kind!=="bomb"&&(!t||b.y<t.y))t=b});
    if(t)popAt(t.x,t.y)}});
  setScore(0,0,"Popped");
  setMsg("Tap the rising bubbles to pop them! Golden = 50 pts, clock = +3s, spiky bomb = -30. You have 45 seconds!");
  rafLoop(function(ts){var dt=last?Math.min(50,ts-last):16;last=ts;
    if(!over){elapsed+=dt/1000;timeLeft-=dt/1000;
      if(timeLeft<=0){timeLeft=0;endGame()}
      spawnAt-=dt;
      if(spawnAt<=0){spawn();if(level()>=3&&Math.random()<.4)spawn();
        spawnAt=Math.max(340,760-level()*70)}
      bubbles.forEach(function(b){b.y-=b.vy*dt/1000;b.wob+=b.wobSp*dt/1000;
        b.x+=Math.sin(b.wob)*22*dt/1000;
        b.x=Math.max(b.r+4,Math.min(W-b.r-4,b.x))});
      bubbles=bubbles.filter(function(b){return b.y>-b.r-10})}
    parts.forEach(function(p){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;
      p.vy+=240*dt/1000;p.life-=dt/560});
    parts=parts.filter(function(p){return p.life>0});
    floats.forEach(function(f){f.y-=44*dt/1000;f.life-=dt/850});
    floats=floats.filter(function(f){return f.life>0});
    var grad=x.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,"#120a3d");grad.addColorStop(1,"#04122e");
    x.fillStyle=grad;x.fillRect(0,0,W,H);
    x.fillStyle="rgba(255,255,255,.65)";
    for(var i=0;i<40;i++)x.fillRect((i*97)%W,(i*67)%H,2,2);
    x.fillStyle="rgba(0,229,255,.10)";x.fillRect(0,H-30,W,30);
    x.fillStyle="#00e5ff";x.fillRect(0,H-30,W,3);
    bubbles.forEach(function(b){
      if(b.kind==="bomb"){x.fillStyle="#1a0b24";x.strokeStyle="#fb7185";x.lineWidth=3;
        x.beginPath();
        for(var k=0;k<16;k++){var a=k/16*6.283,rr=k%2?b.r*.78:b.r;
          var px=b.x+Math.cos(a)*rr,py=b.y+Math.sin(a)*rr;
          if(k===0)x.moveTo(px,py);else x.lineTo(px,py)}
        x.closePath();x.fill();x.stroke();
        x.font="900 "+Math.round(b.r*.9)+"px system-ui";x.textAlign="center";
        x.fillStyle="#fb7185";x.fillText("✕",b.x,b.y+b.r*.34);return}
      var hue=b.kind==="gold"?45:b.kind==="clock"?95:b.hue;
      var g=x.createRadialGradient(b.x-b.r*.35,b.y-b.r*.4,b.r*.15,b.x,b.y,b.r);
      g.addColorStop(0,"hsla("+hue+",100%,92%,.95)");
      g.addColorStop(.45,"hsla("+hue+",95%,65%,.55)");
      g.addColorStop(1,"hsla("+hue+",95%,55%,.18)");
      x.fillStyle=g;x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill();
      x.strokeStyle="hsla("+hue+",100%,"+(b.kind==="gold"?"70":"80")+"%,.95)";
      x.lineWidth=b.kind==="gold"?3.5:2;
      x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.stroke();
      x.fillStyle="rgba(255,255,255,.9)";
      x.beginPath();x.ellipse(b.x-b.r*.38,b.y-b.r*.46,b.r*.20,b.r*.11,-.7,0,7);x.fill();
      if(b.kind==="gold"||b.kind==="clock"){x.font="900 "+Math.round(b.r*.95)+"px system-ui";
        x.textAlign="center";x.fillStyle=b.kind==="gold"?"#fff7cc":"#eaffd0";
        x.fillText(b.kind==="gold"?"★":"⏱",b.x,b.y+b.r*.36)}});
    parts.forEach(function(p){x.globalAlpha=Math.max(p.life,0);
      x.fillStyle="hsl("+p.hue+",95%,72%)";
      x.beginPath();x.arc(p.x,p.y,3.4,0,7);x.fill()});
    x.globalAlpha=1;
    floats.forEach(function(f){x.globalAlpha=Math.max(f.life,0);
      x.font="900 21px system-ui";x.textAlign="center";x.fillStyle=f.col;
      x.fillText(f.txt,f.x,f.y)});
    x.globalAlpha=1;
    x.fillStyle="#fff";x.font="900 30px system-ui";x.textAlign="left";
    x.fillText("🫧 "+popped,16,40);
    if(streak>=5){x.fillStyle="#c6f135";x.font="900 18px system-ui";
      x.fillText("🔥 STREAK x"+streak,16,66)}
    x.textAlign="right";
    x.fillStyle=timeLeft<=10&&!over?"#fb7185":"#fff";
    x.font="900 30px system-ui";
    x.fillText("⏱ "+Math.ceil(timeLeft)+"s",W-16,40);
    x.fillStyle="rgba(255,255,255,.16)";x.fillRect(16,50,W-32,7);
    x.fillStyle=timeLeft<=10?"#fb7185":"#c6f135";
    x.fillRect(16,50,(W-32)*Math.max(0,timeLeft/60),7);
    if(over){x.fillStyle="rgba(3,7,24,.68)";x.fillRect(0,0,W,H);
      x.fillStyle="#fff";x.font="900 38px system-ui";x.textAlign="center";
      x.fillText("Time Up!",W/2,196);
      x.font="600 19px system-ui";x.fillStyle="#c7d5f7";
      x.fillText(popped+" bubbles popped · "+score+" points",W/2,234);
      x.fillText("Best streak x"+bestStreak+" — tap Play Again!",W/2,264)}
  });
},
"fruit-slice-frenzy":function(){
  var c=makeCanvas(420,480),x=c.getContext("2d");
  var W=420,H=480,items=[],parts=[],floats=[],trail=[];
  var score=0,sliced=0,combo=0,bestCombo=0,lastSliceAt=-9999,timeLeft=60,over=false,last=0,spawnAt=300,elapsed=0,pointer=null;
  var FRUITS=["🍎","🍊","🍋","🍉","🍓","🥝","🍍","🍑"];
  function level(){return 1+Math.floor(elapsed/15)}
  function spawn(){var roll=Math.random(),kind=roll<.06?"gold":roll<.16?"bomb":"fruit";
    var sx=50+Math.random()*(W-100);
    items.push({x:sx,y:H+36,r:kind==="bomb"?27:30,kind:kind,
      sym:kind==="bomb"?"💣":kind==="gold"?"🌟":FRUITS[Math.floor(Math.random()*FRUITS.length)],
      vx:(W/2-sx)*(.35+Math.random()*.4),vy:-(560+Math.random()*150+level()*22),
      rot:Math.random()*6.28,vr:(Math.random()-.5)*3.4})}
  function burst(bx,by,n,col){for(var i=0;i<n;i++){var a=Math.random()*6.28,sp=50+Math.random()*170;
    parts.push({x:bx,y:by,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,life:1,col:col})}}
  function floatText(tx,ty,txt,col){floats.push({x:tx,y:ty,txt:txt,col:col,life:1})}
  function endGame(){over=true;setScore(score,sliced,"Sliced");
    setMsg("⏰ Time up! You sliced "+sliced+" fruit for "+score+" points. Best combo x"+bestCombo+". Tap Play Again to slice more!");
    beep(520,.25,"triangle");buzz(60)}
  function sliceItem(it,now){var i=items.indexOf(it);if(i<0)return;items.splice(i,1);
    if(it.kind==="bomb"){score=Math.max(0,score-30);combo=0;
      burst(it.x,it.y,26,"#fb7185");floatText(it.x,it.y,"-30","#fb7185");
      beep(140,.3,"sawtooth");buzz(90);
      setMsg("💥 Boom! You sliced a bomb — minus 30 points. Let bombs fall!")}
    else{combo=(now-lastSliceAt<450)?combo+1:1;lastSliceAt=now;
      if(combo>bestCombo)bestCombo=combo;sliced++;
      var pts=it.kind==="gold"?50:10,bonus=combo>=3?(combo-2)*5:0;
      score+=pts+bonus;burst(it.x,it.y,it.kind==="gold"?28:16,it.kind==="gold"?"#fbbf24":"#a3e635");
      floatText(it.x,it.y,"+"+(pts+bonus),it.kind==="gold"?"#fbbf24":"#fff");
      beep(it.kind==="gold"?1560:820+combo*40,.09,"sine");buzz(16);
      if(it.kind==="gold")setMsg("🌟 GOLDEN fruit! +50 points — amazing slice!");
      else if(combo>=3)setMsg("🔥 Combo x"+combo+"! Keep slicing fast for bigger bonuses!")}
    setScore(score,sliced,"Sliced")}
  function segDist(px,py,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,len2=dx*dx+dy*dy||1;
    var t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/len2));
    var qx=ax+t*dx-px,qy=ay+t*dy-py;return Math.sqrt(qx*qx+qy*qy)}
  function blade(ax,ay,bx,by){if(over||state.paused)return;var now=performance.now();
    items.slice().forEach(function(it){
      if(segDist(it.x,it.y,ax,ay,bx,by)<=it.r+6)sliceItem(it,now)})}
  function pos(e){var r=c.getBoundingClientRect();
    return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
  c.addEventListener("pointerdown",function(e){e.preventDefault();
    try{c.setPointerCapture(e.pointerId)}catch(err){}
    pointer=pos(e);trail=[{x:pointer.x,y:pointer.y,life:1}];
    blade(pointer.x,pointer.y,pointer.x,pointer.y)});
  c.addEventListener("pointermove",function(e){if(!pointer)return;e.preventDefault();
    var p=pos(e);blade(pointer.x,pointer.y,p.x,p.y);pointer=p;
    trail.push({x:p.x,y:p.y,life:1});if(trail.length>16)trail.shift()});
  function release(){pointer=null}
  c.addEventListener("pointerup",release);c.addEventListener("pointercancel",release);
  onKey(function(e){if(e.key===" "&&!e.repeat){e.preventDefault();if(over||state.paused)return;
    var t=null;items.forEach(function(it){if(it.kind!=="bomb"&&(!t||it.y<t.y))t=it});
    if(t)sliceItem(t,performance.now())}});
  setScore(0,0,"Sliced");
  setMsg("Swipe through the flying fruit to slice it! Golden fruit = 50 pts, bomb = -30. You have 60 seconds!");
  rafLoop(function(ts){var dt=last?Math.min(50,ts-last):16;last=ts;
    if(!over){elapsed+=dt/1000;timeLeft-=dt/1000;
      if(timeLeft<=0){timeLeft=0;endGame()}
      spawnAt-=dt;
      if(spawnAt<=0){var wave=1+Math.floor(Math.random()*(1+Math.min(3,level())));
        for(var w=0;w<wave;w++)spawn();
        spawnAt=Math.max(620,1150-level()*110)}
      items.forEach(function(it){it.vy+=620*dt/1000;it.x+=it.vx*dt/1000;
        it.y+=it.vy*dt/1000;it.rot+=it.vr*dt/1000});
      items=items.filter(function(it){return it.y<H+70||it.vy<0})}
    parts.forEach(function(p){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;
      p.vy+=320*dt/1000;p.life-=dt/600});
    parts=parts.filter(function(p){return p.life>0});
    floats.forEach(function(f){f.y-=46*dt/1000;f.life-=dt/850});
    floats=floats.filter(function(f){return f.life>0});
    trail.forEach(function(t){t.life-=dt/180});
    trail=trail.filter(function(t){return t.life>0});
    var grad=x.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,"#1d0a2e");grad.addColorStop(1,"#041a12");
    x.fillStyle=grad;x.fillRect(0,0,W,H);
    x.fillStyle="rgba(255,255,255,.55)";
    for(var i=0;i<36;i++)x.fillRect((i*113)%W,(i*71)%H,2,2);
    x.fillStyle="rgba(163,230,53,.12)";x.fillRect(0,H-26,W,26);
    x.fillStyle="#a3e635";x.fillRect(0,H-26,W,3);
    items.forEach(function(it){x.save();x.translate(it.x,it.y);x.rotate(it.rot);
      if(it.kind==="gold"){x.fillStyle="rgba(251,191,36,.30)";
        x.beginPath();x.arc(0,0,it.r+9+Math.sin(ts/160)*3,0,7);x.fill()}
      if(it.kind==="bomb"){x.strokeStyle="#fb7185";x.lineWidth=3;
        x.beginPath();x.arc(0,0,it.r+3,0,7);x.stroke()}
      x.font=Math.round(it.r*1.9)+"px system-ui";x.textAlign="center";
      x.textBaseline="middle";x.fillText(it.sym,0,2);x.restore()});
    x.textBaseline="alphabetic";
    if(trail.length>1){x.lineCap="round";x.lineJoin="round";
      for(var ti=1;ti<trail.length;ti++){x.strokeStyle="rgba(0,229,255,"+(trail[ti].life*.85)+")";
        x.lineWidth=2+trail[ti].life*5;x.beginPath();
        x.moveTo(trail[ti-1].x,trail[ti-1].y);x.lineTo(trail[ti].x,trail[ti].y);x.stroke()}}
    parts.forEach(function(p){x.globalAlpha=Math.max(p.life,0);
      x.fillStyle=p.col;x.beginPath();x.arc(p.x,p.y,3.6,0,7);x.fill()});
    x.globalAlpha=1;
    floats.forEach(function(f){x.globalAlpha=Math.max(f.life,0);
      x.font="900 22px system-ui";x.textAlign="center";x.fillStyle=f.col;
      x.fillText(f.txt,f.x,f.y)});
    x.globalAlpha=1;
    x.fillStyle="#fff";x.font="900 30px system-ui";x.textAlign="left";
    x.fillText("🍉 "+sliced,16,40);
    if(combo>=3){x.fillStyle="#c6f135";x.font="900 18px system-ui";
      x.fillText("🔥 COMBO x"+combo,16,66)}
    x.textAlign="right";
    x.fillStyle=timeLeft<=10&&!over?"#fb7185":"#fff";x.font="900 30px system-ui";
    x.fillText("⏱ "+Math.ceil(timeLeft)+"s",W-16,40);
    x.fillStyle="rgba(255,255,255,.16)";x.fillRect(16,50,W-32,7);
    x.fillStyle=timeLeft<=10?"#fb7185":"#c6f135";
    x.fillRect(16,50,(W-32)*Math.max(0,timeLeft/60),7);
    if(over){x.fillStyle="rgba(3,7,24,.68)";x.fillRect(0,0,W,H);
      x.fillStyle="#fff";x.font="900 38px system-ui";x.textAlign="center";
      x.fillText("Time Up!",W/2,196);
      x.font="600 19px system-ui";x.fillStyle="#c7d5f7";
      x.fillText(sliced+" fruit sliced · "+score+" points",W/2,234);
      x.fillText("Best combo x"+bestCombo+" — tap Play Again!",W/2,264)}
  });
},
"neon-lane-dash":function(){
  var W=420,H=520,LANES=[92,210,328],PY=428;
  var c=makeCanvas(W,H),x=c.getContext("2d");
  var dpr=Math.min(2,window.devicePixelRatio||1);
  c.width=W*dpr;c.height=H*dpr;
  c.style.width="min(420px,100%)";c.style.height="auto";c.style.aspectRatio="420/520";
  c.setAttribute("tabindex","0");
  c.setAttribute("aria-label","Neon Lane Dash game board. Tap the left or right side, swipe, or use the arrow keys to switch lanes.");
  var reduced=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var lane=1,px=LANES[1],score=0,distPts=0,hearts=3,shield=false;
  var combo=0,comboTimer=0,coins=0,started=false,over=false;
  var elapsed=0,last=0,spawnAt=700,pickAt=1200,roadOff=0,invuln=0,shake=0,lastHud=-1;
  var items=[],parts=[],floats=[];
  var bg=x.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,"#0a1440");bg.addColorStop(1,"#030918");
  function level(){return 1+Math.floor(elapsed/18)}
  function speed(){return Math.min(reduced?400:540,215+(level()-1)*26)}
  function mult(){return 1+Math.min(4,Math.floor(combo/5))}
  function best(){return state.best["neon-lane-dash"]||0}
  function syncScore(){setScore(score,Math.max(score,best()),"Best");lastHud=score}
  function floatText(tx,ty,txt,col){floats.push({x:tx,y:ty,txt:txt,col:col||"#ffffff",life:1})}
  function burst(bx,by,col,n){if(reduced)return;
    for(var i=0;i<n;i++){var a=Math.random()*6.28,sp=50+Math.random()*170;
      parts.push({x:bx,y:by,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,life:1,col:col})}}
  function start(){if(started||over)return;started=true;
    setMsg("Go! Dodge the barriers, grab coins (+10 × combo) and stars (+25). A shield saves you once!");
    beep(660,.09,"triangle")}
  function move(dir){if(over)return;start();
    var nl=Math.max(0,Math.min(2,lane+dir));
    if(nl!==lane){lane=nl;beep(520,.05,"sine")}}
  function spawnBarrier(){
    var free=Math.floor(Math.random()*3);
    var lanes=[0,1,2].filter(function(l){return l!==free});
    if(!(level()>=3&&Math.random()<.38))
      lanes=[lanes[Math.floor(Math.random()*lanes.length)]];
    lanes.forEach(function(l){items.push({kind:"barrier",lane:l,y:-52,done:false})});
  }
  function spawnPickup(){
    var roll=Math.random(),l=Math.floor(Math.random()*3),i;
    var blocked=items.some(function(it){return it.kind==="barrier"&&it.lane===l&&it.y<170});
    if(blocked)l=(l+1+Math.floor(Math.random()*2))%3;
    if(roll<.55){for(i=0;i<4;i++)items.push({kind:"coin",lane:l,y:-42-i*58,done:false})}
    else if(roll<.82||shield)items.push({kind:"star",lane:l,y:-46,done:false});
    else items.push({kind:"shield",lane:l,y:-46,done:false});
  }
  function endGame(){over=true;started=false;state.paused=false;
    $("pauseBtn").textContent="⏸ Pause";syncScore();persistState();
    setMsg("Game over! Final score "+score+" pts · "+coins+" coins · Level "+level()
      +". Tap Play Again to dash again!");
    beep(420,.3,"triangle");buzz(70)}
  function crash(){
    if(invuln>0||over)return;
    combo=0;comboTimer=0;
    if(shield){shield=false;invuln=1.4;burst(px,PY,"#00e5ff",18);
      setMsg("🛡️ Shield saved you! Keep dashing — grab another shield when it appears.");
      beep(880,.16,"triangle");buzz(50);return}
    hearts--;invuln=1.4;shake=reduced?0:9;burst(px,PY,"#fb7185",20);
    beep(150,.28,"sawtooth");buzz(90);
    if(hearts<=0)endGame();
    else setMsg("💥 Ouch! "+hearts+(hearts===1?" heart":" hearts")
      +" left — you are safe for a moment, keep going!");
  }
  function collect(it){
    var cx=LANES[it.lane];
    if(it.kind==="coin"){combo++;comboTimer=4;coins++;
      var pts=10*mult();score+=pts;
      floatText(cx,PY-56,"+"+pts,"#fbbf24");burst(cx,PY-20,"#fbbf24",10);
      beep(760+Math.min(combo,14)*34,.08,"sine");buzz(14);
      if(combo%5===0)setMsg("🔥 Combo x"+combo+"! Coins now pay "+(10*mult())
        +" pts each — keep the streak alive!")}
    else if(it.kind==="star"){score+=25;
      floatText(cx,PY-56,"+25 ⭐","#fef08a");burst(cx,PY-20,"#fef08a",16);
      beep(1180,.14,"triangle");buzz(24);setMsg("⭐ Star! +25 points — nice dash!")}
    else if(it.kind==="shield"){shield=true;
      floatText(cx,PY-56,"🛡️ SHIELD","#67e8f9");burst(cx,PY-20,"#00e5ff",16);
      beep(940,.16,"triangle");buzz(30);
      setMsg("🛡️ Shield on! It will save you from one crash.")}
    syncScore();
  }
  /* Big touch controls under the road */
  var controls=document.createElement("div");
  controls.className="lane-controls";
  controls.innerHTML='<button type="button" data-move="-1" aria-label="Move left one lane">◀ Left</button>'
    +'<button type="button" data-move="1" aria-label="Move right one lane">Right ▶</button>';
  $("stage").appendChild(controls);
  [].forEach.call(controls.querySelectorAll("button"),function(b){
    b.addEventListener("pointerdown",function(e){e.preventDefault();
      if(over)restartGame();else move(parseInt(b.dataset.move,10))});
  });
  var downX=null,downY=null;
  c.addEventListener("pointerdown",function(e){downX=e.clientX;downY=e.clientY});
  c.addEventListener("pointerup",function(e){
    if(over){restartGame();return}
    if(!started){start();return}
    var dx=downX===null?0:e.clientX-downX;
    if(Math.abs(dx)>24){move(dx>0?1:-1);return}
    var r=c.getBoundingClientRect(),tapX=(e.clientX-r.left)*W/r.width;
    if(tapX<px-34)move(-1);else if(tapX>px+34)move(1);
    downX=null;downY=null;
  });
  onKey(function(e){
    if(e.key==="ArrowLeft"||e.key==="a"||e.key==="A"){e.preventDefault();move(-1)}
    else if(e.key==="ArrowRight"||e.key==="d"||e.key==="D"){e.preventDefault();move(1)}
    else if(e.key===" "||e.key==="Enter"){e.preventDefault();
      if(over)restartGame();else if(!started)start();else if(e.key===" ")togglePause()}
    else if((e.key==="p"||e.key==="P")&&started&&!over)togglePause();
  });
  function update(dt){
    if(started&&!over){
      elapsed+=dt;
      distPts+=dt*(2+level()*0.4);
      var whole=Math.floor(distPts);
      if(whole>0){score+=whole;distPts-=whole}
      roadOff=(roadOff+speed()*dt)%72;
      spawnAt-=dt*1000;pickAt-=dt*1000;
      if(spawnAt<=0){spawnBarrier();
        spawnAt=Math.max(620,1180-level()*62)+Math.random()*260}
      if(pickAt<=0){spawnPickup();pickAt=1500+Math.random()*1100}
      if(invuln>0)invuln-=dt;
      if(comboTimer>0){comboTimer-=dt;if(comboTimer<=0)combo=0}
      items.forEach(function(it){it.y+=speed()*dt});
      items=items.filter(function(it){return it.y<H+70&&!it.gone});
      items.forEach(function(it){
        if(it.done||over)return;
        if(Math.abs(it.y-PY)<44&&Math.abs(LANES[it.lane]-px)<54){
          it.done=true;it.gone=it.kind!=="barrier";
          if(it.kind==="barrier")crash();else collect(it);
        }});
      if(score!==lastHud)syncScore();
    }
    px+=(LANES[lane]-px)*Math.min(1,dt*(reduced?10:14));
    if(shake>0)shake=Math.max(0,shake-dt*26);
    parts.forEach(function(pt){pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;
      pt.vy+=260*dt;pt.life-=dt*1.7});
    parts=parts.filter(function(pt){return pt.life>0});
    floats.forEach(function(f){f.y-=46*dt;f.life-=dt*1.1});
    floats=floats.filter(function(f){return f.life>0});
  }
  function starPath(cx,cy,r){
    x.beginPath();
    for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.48:r;
      var sx=cx+Math.cos(a)*rr,sy=cy+Math.sin(a)*rr;
      if(i===0)x.moveTo(sx,sy);else x.lineTo(sx,sy)}
    x.closePath();
  }
  function draw(ts){
    x.setTransform(dpr,0,0,dpr,0,0);
    x.fillStyle=bg;x.fillRect(0,0,W,H);
    x.save();
    if(shake>0)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
    /* roadside lights */
    for(var i=0;i<9;i++){var ly=((i*72+roadOff)%(H+72))-36;
      x.fillStyle=i%2?"rgba(0,229,255,.8)":"rgba(198,241,53,.8)";
      x.fillRect(14,ly,7,26);x.fillRect(W-21,ly,7,26)}
    /* road */
    x.fillStyle="#081233";x.fillRect(34,0,W-68,H);
    x.fillStyle="rgba(0,229,255,.10)";
    x.fillRect(LANES[lane]-52,0,104,H);
    x.fillStyle="#00e5ff";x.fillRect(34,0,4,H);
    x.fillStyle="#c6f135";x.fillRect(W-38,0,4,H);
    x.fillStyle="rgba(255,255,255,.72)";
    [151,269].forEach(function(dx){
      for(var y=-72+roadOff;y<H;y+=72)x.fillRect(dx-3,y,6,40)});
    /* items */
    items.forEach(function(it){
      var cx=LANES[it.lane],cy=it.y;
      if(it.kind==="barrier"){
        x.fillStyle="#2b0f2e";x.strokeStyle="#fb7185";x.lineWidth=3;
        x.beginPath();x.roundRect(cx-44,cy-18,88,36,8);x.fill();x.stroke();
        x.save();x.beginPath();x.roundRect(cx-44,cy-18,88,36,8);x.clip();
        x.strokeStyle="rgba(251,191,36,.9)";x.lineWidth=7;
        for(var sx=-52;sx<52;sx+=24){x.beginPath();
          x.moveTo(cx+sx,cy+20);x.lineTo(cx+sx+18,cy-20);x.stroke()}
        x.restore();
        x.fillStyle="#ffffff";x.font="900 19px system-ui";x.textAlign="center";
        x.fillText("⚠",cx,cy+7);
      }else if(it.kind==="coin"){
        var pulse=reduced?1:1+Math.sin(ts/180+cy/40)*.07;
        x.fillStyle="#fbbf24";x.strokeStyle="#fff3c4";x.lineWidth=3;
        x.beginPath();x.arc(cx,cy,17*pulse,0,7);x.fill();x.stroke();
        x.strokeStyle="rgba(146,64,14,.75)";x.lineWidth=2.5;
        x.beginPath();x.arc(cx,cy,10*pulse,0,7);x.stroke();
        x.fillStyle="rgba(255,255,255,.9)";
        x.beginPath();x.arc(cx-6,cy-7,3.4,0,7);x.fill();
      }else if(it.kind==="star"){
        x.fillStyle="#fde047";x.strokeStyle="#ffffff";x.lineWidth=2.5;
        starPath(cx,cy,21);x.fill();x.stroke();
      }else if(it.kind==="shield"){
        x.fillStyle="rgba(0,229,255,.2)";x.strokeStyle="#00e5ff";x.lineWidth=3;
        x.beginPath();
        for(var k=0;k<6;k++){var a=Math.PI/6+k*Math.PI/3;
          var hx=cx+Math.cos(a)*23,hy=cy+Math.sin(a)*23;
          if(k===0)x.moveTo(hx,hy);else x.lineTo(hx,hy)}
        x.closePath();x.fill();x.stroke();
        x.strokeStyle="#ffffff";x.lineWidth=4;x.lineCap="round";
        x.beginPath();x.moveTo(cx-9,cy);x.lineTo(cx-2,cy+8);x.lineTo(cx+11,cy-9);x.stroke();
      }
    });
    /* player hover-car */
    x.save();x.translate(px,PY);
    x.rotate(Math.max(-.14,Math.min(.14,(LANES[lane]-px)*.0016)));
    if(invuln>0&&Math.floor(ts/110)%2===0)x.globalAlpha=.45;
    x.fillStyle="rgba(0,0,0,.4)";
    x.beginPath();x.ellipse(0,42,36,10,0,0,7);x.fill();
    x.fillStyle="#07102e";
    [[-34,-26],[26,-26],[-34,20],[26,20]].forEach(function(w){
      x.beginPath();x.roundRect(w[0],w[1],10,24,4);x.fill()});
    var body=x.createLinearGradient(0,-46,0,46);
    body.addColorStop(0,"#38e1ff");body.addColorStop(.55,"#2f7bff");
    body.addColorStop(1,"#1c2a9e");
    x.fillStyle=body;x.strokeStyle="rgba(255,255,255,.75)";x.lineWidth=2;
    x.beginPath();x.roundRect(-30,-46,60,92,20);x.fill();x.stroke();
    x.fillStyle="#dff8ff";
    x.beginPath();x.roundRect(-19,-30,38,34,13);x.fill();
    x.fillStyle="#c6f135";x.fillRect(-4,8,8,34);
    x.fillStyle="#fff7cc";
    x.beginPath();x.arc(-18,-42,5,0,7);x.arc(18,-42,5,0,7);x.fill();
    x.fillStyle="#fb7185";x.fillRect(-24,40,14,5);x.fillRect(10,40,14,5);
    x.restore();
    if(shield){x.strokeStyle="rgba(0,229,255,.9)";x.lineWidth=3;
      x.setLineDash([10,8]);x.lineDashOffset=reduced?0:-ts/24;
      x.beginPath();x.arc(px,PY,58,0,7);x.stroke();x.setLineDash([])}
    /* particles + floating points */
    parts.forEach(function(pt){x.globalAlpha=Math.max(pt.life,0);
      x.fillStyle=pt.col;x.beginPath();x.arc(pt.x,pt.y,3.6,0,7);x.fill()});
    x.globalAlpha=1;
    floats.forEach(function(f){x.globalAlpha=Math.max(f.life,0);
      x.font="900 21px system-ui";x.textAlign="center";x.fillStyle=f.col;
      x.fillText(f.txt,f.x,f.y)});
    x.globalAlpha=1;
    /* HUD */
    x.textAlign="left";x.font="900 21px system-ui";x.fillStyle="#ffffff";
    var heartsTxt="";for(var hi=0;hi<3;hi++)heartsTxt+=hi<hearts?"❤️":"🖤";
    x.fillText(heartsTxt+(shield?" 🛡️":""),14,34);
    x.textAlign="right";x.fillStyle="#c6f135";
    x.fillText("LEVEL "+level(),W-14,34);
    if(combo>=2){x.textAlign="left";x.font="900 18px system-ui";
      x.fillStyle="#fbbf24";
      x.fillText("🔥 Combo x"+combo+" · coins ×"+mult(),14,62)}
    x.restore();
    /* gates */
    if(!started&&!over){
      x.fillStyle="rgba(3,7,24,.72)";x.fillRect(0,0,W,H);
      x.textAlign="center";x.fillStyle="#ffffff";
      x.font="900 37px system-ui";x.fillText("Neon Lane Dash",W/2,150);
      x.font="700 18px system-ui";x.fillStyle="#dbe7ff";
      x.fillText("Tap ◀ ▶, swipe, or use arrow keys",W/2,196);
      x.fillText("to switch lanes",W/2,222);
      x.font="600 16.5px system-ui";x.fillStyle="#c7d5f7";
      x.fillText("Dodge barriers · Coins +10 × combo",W/2,262);
      x.fillText("Stars +25 · Shield saves one crash",W/2,288);
      x.fillText("You have 3 hearts — good luck!",W/2,314);
      x.fillStyle="#c6f135";x.font="900 27px system-ui";
      x.fillText("▶ Tap to Start",W/2,372);
    }
    if(over){
      x.fillStyle="rgba(3,7,24,.72)";x.fillRect(0,0,W,H);
      x.textAlign="center";x.fillStyle="#ffffff";
      x.font="900 40px system-ui";x.fillText("Game Over",W/2,205);
      x.font="700 20px system-ui";x.fillStyle="#dbe7ff";
      x.fillText(score+" pts · "+coins+" coins · Level "+level(),W/2,246);
      x.font="600 17px system-ui";x.fillStyle="#c7d5f7";
      x.fillText("Best: "+Math.max(score,best())+" pts — tap to play again",W/2,278);
    }
  }
  syncScore();
  setMsg("Ready? Tap the road to start. Switch lanes with tap, swipe, ◀ ▶ buttons, or arrow keys. Coins +10 × combo, stars +25, shield saves you once!");
  rafLoop(function(ts){
    var dt=last?Math.min(50,ts-last):16;last=ts;
    update(dt/1000);draw(ts);
  });
}

});

/* =====================================================================
   ADDICTIVE LOOP ENGINE — the "one more try" hook in every game
   Combo streaks, floating points, goal progress, near-best alerts,
   coins + XP + levels, daily quests, celebrations and instant replay.
   Progress is saved on this device and in the Save Scores file.
   ===================================================================== */
var HOOKS={
"neon-snake":"Every 5th orb is GOLDEN — 50 points! The speed keeps rising",
"brick-breaker":"Smash bricks before the ball touches your paddle — combos up to x5!",
"sky-hop":"Fly right through the middle of the gate — PERFECT +3!",
"memory-match":"Fewer moves, bigger score — one more pair, just one more!",
"aim-rush":"30 seconds, small targets, big points — a miss costs only −2",
"merge-2048":"One more merge… 2048 is so close!",
"star-catch":"Catch 5 stars in a row — streak bonus +20!",
"math-rush":"Build your streak — harder questions, bigger points!",
"reaction-tap":"Under 250ms = elite. One more round, get faster!",
"color-match":"Your brain will read the word — you tap the color. Build the streak!",
"whack-mole":"The golden mole appears without warning — 30 points, keep watch!",
"neon-sequence":"The pattern grows every level — how long is your memory?",
"tic-tac-toe":"100 points for a win, and the rounds never end",
"rock-paper-scissors":"Win streaks grow your bonus — do not break the streak!",
"word-scramble":"Longer words, bigger points — the hint makes it easy",
"neon-dodge":"Skim past a block — NEAR MISS +5!",
"tower-stack":"Drop it dead-centre — PERFECT grows your block wider!",
"bubble-pop":"Golden bubble = 50 pts! Pop fast, dodge the spiky bombs!",
"fruit-slice-frenzy":"One swipe, three fruit — combo bonus! Dodge the bombs!",
"neon-lane-dash":"Coins in a row multiply your score — dodge, dash, combo!"};
var LOOP={coins:0,xp:0,level:1,sound:true,combo:0,comboAt:0,maxCombo:0,
  lastScore:0,prevBest:0,score:0,retries:0,totalRetries:0,totalScore:0,
  bestsBeaten:0,nearFlags:{},newBest:false,over:false,guard:false,
  questsDone:{},audio:null};
var QUESTS=[
{id:"play3",ico:"🎮",name:"Play 3 Games",desc:"Try any 3 different games",goal:3,reward:40,
 prog:function(){return Object.keys(state.gamePlays).length}},
{id:"combo5",ico:"🔥",name:"Build a Combo x5",desc:"Score in quick bursts to grow your combo",goal:5,reward:50,
 prog:function(){return LOOP.maxCombo}},
{id:"score800",ico:"💎",name:"Collect 800 Points",desc:"Points from all your games combined",goal:800,reward:60,
 prog:function(){return LOOP.totalScore}},
{id:"beatbest",ico:"🏆",name:"Beat Your Best",desc:"Leave an old record behind in any game",goal:1,reward:80,
 prog:function(){return LOOP.bestsBeaten}},
{id:"retry3",ico:"↻",name:"Try Again 3 Times",desc:"Never stop after a loss — play again",goal:3,reward:40,
 prog:function(){return LOOP.totalRetries}},
{id:"coins150",ico:"🪙",name:"Earn 150 Coins",desc:"Coins come from combos and scoring",goal:150,reward:70,
 prog:function(){return LOOP.coins}}];
function loopTarget(){var b=LOOP.prevBest;
  if(b>0)return{goal:b+1,label:"🎯 Beat your best: "+b+" pts"};
  var ladder=[50,100,200,350,500,800,1200,2000];
  for(var i=0;i<ladder.length;i++)if(LOOP.score<ladder[i])
    return{goal:ladder[i],label:"🎯 Target: "+ladder[i]+" pts"};
  return{goal:LOOP.score+500,label:"🎯 Target: "+(LOOP.score+500)+" pts"}}
function renderLoopBar(){var t=loopTarget(),pct=Math.min(100,Math.round(LOOP.score/t.goal*100));
  var g=$("loopGoal"),f=$("loopFill"),m=$("loopMeta");if(!g)return;
  g.textContent=LOOP.newBest?"👑 A new record is in the making — push it higher!":t.label+" · "+pct+"%";
  f.style.width=pct+"%";
  m.textContent="🪙 "+LOOP.coins+" · ⭐ Lv "+LOOP.level}
function renderLoopLobby(){var lv=$("ppLevel");if(!lv)return;
  lv.textContent="⭐ Level "+LOOP.level;
  $("ppCoins").textContent="🪙 "+LOOP.coins+" coins";
  var need=LOOP.level*100,into=LOOP.xp%need;
  $("xpFill").style.width=Math.round(into/need*100)+"%";
  $("xpText").textContent="Just "+(need-into)+" XP to Level "+(LOOP.level+1)+" — keep playing!";
  $("questList").innerHTML=QUESTS.map(function(q){
    var done=!!LOOP.questsDone[q.id],pr=Math.min(q.prog(),q.goal);
    return '<div class="quest'+(done?" done":"")+'"><span class="q-ico">'+q.ico+'</span>'
      +'<span><b>'+q.name+'</b><small>'+q.desc+' · reward 🪙 '+q.reward+'</small></span>'
      +'<span class="q-prog">'+(done?"✓ Done":pr+" / "+q.goal)+'</span></div>'}).join("")}
function loopToast(t){var el=$("loopToast");if(!el)return;el.textContent=t;
  el.classList.add("show");clearTimeout(el._t);
  el._t=setTimeout(function(){el.classList.remove("show")},3400)}
function checkQuests(){var changed=false;
  QUESTS.forEach(function(q){if(!LOOP.questsDone[q.id]&&q.prog()>=q.goal){
    LOOP.questsDone[q.id]=true;changed=true;
    LOOP.coins+=q.reward;addXP(50,true);
    loopToast("🎉 Quest complete: "+q.name+"! +🪙 "+q.reward+" coins");
    confettiBurst();buzz(60);beep(880,.14,"triangle")}});
  if(changed){renderLoopLobby();renderLoopBar();schedulePersist()}}
function addXP(n,silent){LOOP.xp+=n;var need=LOOP.level*100;
  while(LOOP.xp>=need){LOOP.xp-=need;LOOP.level++;need=LOOP.level*100;
    LOOP.coins+=50;
    if(!silent)loopToast("⭐ LEVEL UP! You are now Level "+LOOP.level+" — bonus 🪙 50!");
    confettiBurst();buzz(80);beep(1046,.2,"triangle")}}
function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}
function beep(freq,dur,type){if(!LOOP.sound)return;
  try{if(!LOOP.audio){var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;LOOP.audio=new AC()}
    if(LOOP.audio.state==="suspended")LOOP.audio.resume();
    var o=LOOP.audio.createOscillator(),g=LOOP.audio.createGain(),t=LOOP.audio.currentTime;
    o.type=type||"sine";o.frequency.setValueAtTime(freq,t);
    g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+(dur||.1));
    o.connect(g);g.connect(LOOP.audio.destination);o.start(t);o.stop(t+(dur||.1));
  }catch(e){}}
function toggleLoopSound(){LOOP.sound=!LOOP.sound;
  $("soundBtn").textContent=LOOP.sound?"🔊 Sound":"🔇 Muted";
  if(LOOP.sound)beep(660,.1,"triangle");persistState()}
document.addEventListener("pointerdown",function(){if(LOOP.sound&&!LOOP.audio)beep(1,.01)},true);
function floatPts(text,big){var card=document.querySelector(".stage-card");if(!card)return;
  var el=document.createElement("span");el.className="float-pts"+(big?" big":"");
  el.textContent=text;
  el.style.left=(38+Math.random()*26)+"%";el.style.top=(30+Math.random()*22)+"%";
  card.appendChild(el);setTimeout(function(){el.remove()},980)}
function confettiBurst(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var card=document.querySelector(".stage-card");if(!card)return;
  var colors=["#c6f135","#00e5ff","#fbbf24","#fb7185","#8b5cf6","#fff"];
  for(var i=0;i<26;i++){var bit=document.createElement("span");
    bit.className="confetti-bit";
    bit.style.left=Math.random()*100+"%";
    bit.style.background=colors[i%colors.length];
    bit.style.animationDelay=(Math.random()*.35)+"s";
    bit.style.transform="rotate("+(Math.random()*180)+"deg)";
    card.appendChild(bit);
    (function(b){setTimeout(function(){b.remove()},2100)})(bit)}}
function loopStart(g){LOOP.combo=0;LOOP.comboAt=0;LOOP.lastScore=0;LOOP.score=0;
  LOOP.prevBest=state.best[g.id]||0;LOOP.nearFlags={};LOOP.newBest=false;LOOP.over=false;
  var hc=$("hudCombo");if(hc)hc.textContent="x1";
  var cf=$("comboFill");if(cf)cf.style.width="0";
  renderLoopBar();
  var tick=setInterval(function(){if(state.paused||LOOP.over)return;
    if(LOOP.combo>0){var left=4000-(Date.now()-LOOP.comboAt);
      if(left<=0){LOOP.combo=0;var h=$("hudCombo");if(h)h.textContent="x1";
        var f=$("comboFill");if(f)f.style.width="0"}
      else{var f2=$("comboFill");if(f2)f2.style.width=Math.round(left/40)+"%"}}},120);
  state.cleanups.push(function(){clearInterval(tick)})}
function loopOnScore(n){if(typeof n!=="number"||!state.current)return;
  var delta=n-LOOP.lastScore;LOOP.score=n;
  if(delta>0&&!LOOP.over){
    var now=Date.now();
    var qualifying=(delta>=5||now-(LOOP.lastQual||0)>900);
    if(qualifying){LOOP.combo=(now-LOOP.comboAt<4000)?LOOP.combo+1:1;LOOP.lastQual=now}
    LOOP.comboAt=now;
    if(LOOP.combo>LOOP.maxCombo)LOOP.maxCombo=LOOP.combo;
    var mult=1+Math.min(LOOP.combo-1,9)*0.5;
    var coins=Math.max(1,Math.round(delta/10*mult));
    LOOP.coins+=coins;LOOP.totalScore+=delta;addXP(Math.max(1,Math.round(delta/5)),false);
    var hc=$("hudCombo");if(hc)hc.textContent="x"+LOOP.combo+(LOOP.combo>=5?" 🔥":"");
    if(qualifying){floatPts("+"+delta,delta>=30||LOOP.combo>=8);
      beep(440+Math.min(LOOP.combo,12)*45,.09,"triangle")}
    if(LOOP.combo===5||LOOP.combo===10||LOOP.combo===15){
      floatPts("🔥 COMBO x"+LOOP.combo,true);buzz(40);
      var st=$("stage");if(st){st.classList.remove("stage-pulse");
        void st.offsetWidth;st.classList.add("stage-pulse")}}
    if(LOOP.prevBest>0&&!LOOP.newBest){
      var pct=n/LOOP.prevBest;
      if(pct>=0.8&&pct<1&&!LOOP.nearFlags.n80){LOOP.nearFlags.n80=true;
        loopToast("😱 Only "+(LOOP.prevBest-n)+" pts behind your best — just a little more!")}
      if(n>LOOP.prevBest){LOOP.newBest=true;LOOP.bestsBeaten++;
        loopToast("👑 NEW RECORD! "+n+" pts — your old best of "+LOOP.prevBest+" is beaten!");
        confettiBurst();buzz(90);beep(988,.22,"triangle")}}
    checkQuests()}
  LOOP.lastScore=n;renderLoopBar();schedulePersist()}
var OVER_RE=/game over|time up|crash!|ship down|final score|wrong pad|no moves left|you win|done! fastest|boom! game over/i;
function loopOnMsg(t){if(!t||LOOP.guard||!state.current)return;
  if(OVER_RE.test(t)&&!LOOP.over){LOOP.over=true;state.paused=false;
    var pb=$("pauseBtn");if(pb)pb.textContent="⏸ Pause";
    setTimeout(showReplay,650)}}
function hideReplay(){var r=$("replayBar");if(r){r.className="replay-bar";r.innerHTML=""}}
function showReplay(){var r=$("replayBar");if(!r||!state.current)return;
  var g=state.current,best=state.best[g.id]||0,gap=best-LOOP.score;
  var head,sub;
  if(LOOP.newBest){head="👑 New Record — "+LOOP.score+" pts!";
    sub="Record beaten! Now take it even higher — one more try?"}
  else if(gap>0&&gap<=Math.max(30,best*0.15)){head="😱 So close — just "+gap+" pts away!";
    sub="Your best of "+best+" was within reach. Next try you will beat it — keep that combo fast!"}
  else if(LOOP.score>0){head="🔥 "+LOOP.score+" pts — not bad!";
    sub=(best?"Your best is "+best+" pts. ":"")+"One more try — go further this time!"}
  else{head="💪 No worries!";
    sub="No champion wins on the first try. Play again and you will get the hang of it!"}
  r.innerHTML="<h3>"+head+"</h3><p>"+sub+"<br>🪙 Coins: "+LOOP.coins
    +" · ⭐ Level "+LOOP.level+" · 🔥 Best combo x"+Math.max(LOOP.maxCombo,1)+"</p>"
    +'<div class="replay-btns"><button class="btn" onclick="restartGame()">▶ Play Again — One More Try!</button>'
    +'<button class="btn ghost" onclick="shareArcade(\'score\')">↗ Share Score</button>'
    +'<button class="btn ghost" onclick="nextGame()">🎲 Next Game</button>'
    +'<button class="btn ghost" onclick="goHome()">🏠 Home</button></div>';
  r.className="replay-bar show";
  try{r.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(e){}}
function nextGame(){var others=GAMES.filter(function(x){return !state.current||x.id!==state.current.id});
  openGame(others[Math.floor(Math.random()*others.length)].id)}
document.addEventListener("keydown",function(e){
  if((e.key==="r"||e.key==="R")&&state.current&&!$("view-game").classList.contains("hidden")
    &&!(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)))restartGame()});


var INFO={
about:{t:"About AN Arcade",h:'<p><b>AN Arcade</b> is the browser games home of <b>AN Productions</b>, the story-video company behind channels like TikTok One and TikTok Two.</p><p>We build original mini games — 20 and growing — that anyone can play instantly — no downloads, no sign-ups, no heavy installs. Every game on AN Arcade is created in-house and designed mobile-first, so it runs smoothly on the phone already in your pocket.</p><h2>Our Promise</h2><ul><li>Original, family-friendly games for all ages</li><li>Fast loading and honest, light advertising</li><li>New games added regularly</li><li>Free forever — ads keep the lights on</li></ul><h2>The Road Ahead</h2><p>AN Arcade is growing: daily challenges and your personal leaderboard with saveable scores are already here, and an online global leaderboard plus two-player games are on our roadmap. Follow AN Productions on TikTok, Facebook and YouTube for new game announcements.</p>'},
privacy:{t:"Privacy Policy",h:'<p>Last updated: December 2026.</p><h2>What We Collect</h2><p>AN Arcade games run entirely in your browser. We do not ask for accounts, names, email addresses or payment details to play, Your best scores and favorites are saved in your browser storage on your own device so they are there when you return, and the Save Scores button downloads a backup file that stays on your device.</p><h2>Advertising</h2><p>We may show ads through partners such as Google AdSense. Ad partners may use cookies to show relevant ads and measure performance, in line with their own privacy policies. You can control ad personalisation in your Google account settings.</p><h2>Cookies</h2><p>See our Cookie Policy for details. You can block or delete cookies in your browser settings at any time; games will still work.</p><h2>Children</h2><p>Our games are family-friendly. We do not knowingly collect personal information from children.</p><h2>Contact</h2><p>Questions about privacy? Reach us through the Contact page.</p>'},
terms:{t:"Terms of Use",h:'<p>By playing on AN Arcade you agree to these terms.</p><h2>Playing Fair</h2><ul><li>Games are provided free for personal entertainment.</li><li>Please do not copy, redistribute or re-host our games without permission from AN Productions.</li><li>Do not attempt to disrupt the site or other players.</li></ul><h2>Ownership</h2><p>All games, artwork, names and branding on AN Arcade are original creations owned by AN Productions.</p><h2>Availability</h2><p>We work hard to keep AN Arcade online and bug-free, but the service is provided "as is" without warranties. Games may be updated or retired at any time.</p><h2>Changes</h2><p>These terms may be updated as AN Arcade grows. Continued play means you accept the latest version.</p>'},
cookies:{t:"Cookie Policy",h:'<p>AN Arcade itself needs no cookies to play. Your best scores and favorites are kept in your browser storage on this device (not a cookie), and Save Scores downloads a backup file so you can load them back any time.</p><h2>Third-Party Cookies</h2><p>If advertising is shown, ad partners (such as Google) may set cookies to deliver and measure ads. These are governed by the partner\'s policies.</p><h2>Your Control</h2><p>You can block or delete cookies in your browser settings, and manage Google ad personalisation at myaccount.google.com. Blocking cookies never stops you from playing.</p>'},
advertise:{t:"Advertise With Us",h:'<p>AN Arcade offers clean, clearly-labelled ad spaces: leaderboard, in-feed, below-game and sidebar placements — the same spots you see marked "Advertisement" across the site.</p><h2>Why AN Arcade?</h2><ul><li>Engaged players who stay for repeat sessions</li><li>Mobile-first audience across Pakistan and beyond</li><li>Family-friendly environment, brand-safe placements</li></ul><p>Ad serving is planned through Google AdSense. For direct partnerships, reach AN Productions through the Contact page.</p>'},
contact:{t:"Contact Us",h:'<p>Game idea? Found a bug? Want to advertise? Write your message below and copy it — then send it to AN Productions on TikTok, Facebook or YouTube.</p><label>Your name<input id="cName" placeholder="e.g. Ahmad"></label><label>Subject<input id="cSubject" placeholder="e.g. New game idea"></label><label>Message<textarea id="cMsg" rows="5" placeholder="Write your message…"></textarea></label><button class="btn" onclick="copyContact()">📋 Copy Message</button><p id="cDone" style="color:var(--green);font-weight:700"></p>'}
};
function openInfo(key){cleanup();state.current=null;var p=INFO[key];if(!p)return;
  setMeta(p.t+" | AN Arcade",p.t+" — AN Arcade by AN Productions.");setHash("#/page/"+key);
  $("infoBox").innerHTML='<div class="crumb" style="margin-top:0"><button onclick="goHome()">← Back to Games</button></div><h1>'+p.t+'</h1>'+p.h;
  show("info")}
function copyContact(){var text="Name: "+($("cName").value||"-")+"\nSubject: "+($("cSubject").value||"-")+"\nMessage: "+($("cMsg").value||"-");
  function done(){$("cDone").textContent="✅ Copied! Now paste it in a message to AN Productions."}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){$("cDone").textContent=text});
  else $("cDone").textContent=text}
$("year").textContent=new Date().getFullYear();
loadPersisted();
renderHome();restartSpotTimer();
window.addEventListener("beforeunload",persistState);
document.addEventListener("visibilitychange",function(){if(document.hidden)persistState()});
function routeFromHash(){
  var m=location.hash.match(/^#\/game\/([a-z0-9-]+)$/);
  if(m&&byId(m[1])){if(!state.current||state.current.id!==m[1])openGame(m[1]);return}
  var pg=location.hash.match(/^#\/page\/([a-z]+)$/);
  if(pg&&INFO[pg[1]]){openInfo(pg[1]);return}
  if(!$("view-home").classList.contains("hidden"))return;
  goHome();
}
window.addEventListener("hashchange",routeFromHash);
routeFromHash();

/* 3D tilt + hero parallax: fine pointers only, one rAF, transform-only.
   Mobile/touch and reduced-motion users skip this entirely (no cost). */
(function(){
  /* Pause decorative hero animation off-screen or in a hidden tab */
  var hero=document.querySelector(".hero-main");
  if(hero&&"IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      document.body.classList.toggle("anim-paused",!en[0].isIntersecting);
    },{threshold:0.02}).observe(hero);
  }
  document.addEventListener("visibilitychange",function(){
    document.body.classList.toggle("tab-hidden",document.hidden);
    if(document.hidden&&state.current&&!state.paused&&!LOOP.over
      &&!$("view-game").classList.contains("hidden")){
      state.paused=true;$("pauseBtn").textContent="▶ Resume";
      setMsg("Paused — tap Resume to continue.")}
  });
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  var SEL=".card,.feat,.pick,.daily,.spotlight,.top-picks";
  var raf=null,current=null,lastX=0,lastY=0,heroRect=null;
  function reset(el){if(!el)return;el.style.transform="";el.classList.remove("tilt-live")}
  function frame(){
    raf=null;
    if(hero&&heroRect){
      var hx=((lastX-heroRect.left)/heroRect.width-.5)*2;
      var hy=((lastY-heroRect.top)/heroRect.height-.5)*2;
      if(hx>=-1.2&&hx<=1.2&&hy>=-1.2&&hy<=1.2){
        hero.style.setProperty("--mx",hx.toFixed(3));
        hero.style.setProperty("--my",hy.toFixed(3));
      }
    }
    if(!current)return;
    var r=current.getBoundingClientRect();
    if(!r.width||!r.height)return;
    var dx=(lastX-r.left)/r.width-.5, dy=(lastY-r.top)/r.height-.5;
    var big=current.classList.contains("top-picks")||current.classList.contains("spotlight");
    var ax=big?4.5:9, ay=big?5.5:11, lift=current.classList.contains("card")?-6:-3;
    current.style.setProperty("--gx",((dx+.5)*100).toFixed(1)+"%");
    current.style.setProperty("--gy",((dy+.5)*100).toFixed(1)+"%");
    current.style.transform="translateY("+lift+"px) rotateX("+(-dy*ax).toFixed(2)+"deg) rotateY("+(dx*ay).toFixed(2)+"deg)";
  }
  document.addEventListener("pointermove",function(e){
    lastX=e.clientX;lastY=e.clientY;
    var el=e.target.closest?e.target.closest(SEL):null;
    if(current&&current!==el){reset(current);current=null}
    if(el&&el!==current){current=el;current.classList.add("tilt-live")}
    if(hero&&e.target.closest&&e.target.closest(".hero-main"))heroRect=hero.getBoundingClientRect();
    else if(heroRect&&(lastY<heroRect.top||lastY>heroRect.bottom)){heroRect=null;
      hero.style.setProperty("--mx","0");hero.style.setProperty("--my","0")}
    if(!raf)raf=requestAnimationFrame(frame);
  },{passive:true});
  document.addEventListener("pointerout",function(e){
    var el=e.target.closest?e.target.closest(SEL):null;
    if(el&&!el.contains(e.relatedTarget)){reset(el);if(current===el)current=null}
  },{passive:true});
  window.addEventListener("blur",function(){reset(current);current=null},{passive:true});
})();
