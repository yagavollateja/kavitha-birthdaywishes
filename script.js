const params = new URLSearchParams(location.search);
const sister = params.get("name");
if (sister) {
  document.getElementById("sisterNameHero").textContent = sister;
  document.querySelectorAll(".sisterName").forEach(el => el.textContent = sister);
}
const hearts = document.querySelector(".floating-hearts");
function addHeart(){
  const h=document.createElement("span");
  h.textContent=["♡","♥","✦","💗"][Math.floor(Math.random()*4)];
  h.style.left=Math.random()*100+"vw";
  h.style.fontSize=(14+Math.random()*18)+"px";
  h.style.animationDuration=(7+Math.random()*7)+"s";
  hearts.appendChild(h); setTimeout(()=>h.remove(),15000);
}
setInterval(addHeart,850);

document.querySelectorAll(".photo-slot input").forEach(input=>{
  input.addEventListener("change",()=>{
    const file=input.files[0]; if(!file)return;
    const slot=input.parentElement;
    const old=slot.querySelector("img.uploaded-photo"); if(old)old.remove();
    const img=document.createElement("img");
    img.className="uploaded-photo";
    img.src=URL.createObjectURL(file);
    slot.appendChild(img); slot.classList.add("has-image");
  });
});

// Original, synthesized melodies: no copyrighted recordings or external audio files.
let audioCtx=null, timer=null, playing=false, noteIndex=0;
const tracks={
 birthday:{name:"Birthday sparkle",notes:[523,659,784,659,698,784,880,784,659,523,587,659,523,392,523,659],wave:"sine",tempo:330},
 piano:{name:"Gentle piano",notes:[392,494,587,494,440,523,659,523,392,494,587,494,349,440,523,440],wave:"triangle",tempo:460},
 celebrate:{name:"Party chimes",notes:[784,988,1175,988,880,1047,1319,1047,784,988,1175,988,659,784,988,784],wave:"sine",tempo:230}
};
const select=document.getElementById("trackSelect"), playBtn=document.getElementById("playBtn"), toggle=document.getElementById("musicToggle");
function playNote(freq,wave){
  if(!audioCtx)return;
  const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
  osc.type=wave; osc.frequency.value=freq;
  gain.gain.setValueAtTime(0.0001,audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(.12,audioCtx.currentTime+.025);
  gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.28);
  osc.connect(gain);gain.connect(audioCtx.destination);
  osc.start();osc.stop(audioCtx.currentTime+.3);
}
function stopMusic(){
  clearInterval(timer);timer=null;playing=false;
  playBtn.textContent="▶ Play music";toggle.innerHTML="♫ <span>Music off</span>";
}
function startMusic(){
  audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  audioCtx.resume();const track=tracks[select.value];noteIndex=0;playing=true;
  playBtn.textContent="Ⅱ Pause music";toggle.innerHTML="♫ <span>Music on</span>";
  playNote(track.notes[noteIndex++],track.wave);
  timer=setInterval(()=>{if(!playing)return;playNote(track.notes[noteIndex++%track.notes.length],track.wave)},track.tempo);
}
playBtn.addEventListener("click",()=>playing?stopMusic():startMusic());
toggle.addEventListener("click",()=>playing?stopMusic():startMusic());
select.addEventListener("change",()=>{
  document.getElementById("trackName").textContent=tracks[select.value].name;
  if(playing){stopMusic();startMusic();}
});
document.getElementById("wishBtn").addEventListener("click",()=>{
  document.getElementById("flame").classList.add("out");
  document.getElementById("wishMessage").textContent="Your wish is on its way! May this year be your most beautiful one yet. 💖✨";
  document.getElementById("wishBtn").textContent="Wish sent! 💗";
  for(let i=0;i<18;i++)setTimeout(addHeart,i*90);
});
