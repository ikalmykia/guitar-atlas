'use strict';
// Browser audio synthesis (no DOM initialization or network requests).
let audio;
function tone(midi,t=0,duration=.85,gain=.10){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();let start=audio.currentTime+t;let g=audio.createGain();g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(gain,start+.014);g.gain.exponentialRampToValueAtTime(.0001,start+duration);g.connect(audio.destination);[1,2,3].forEach((h,i)=>{let o=audio.createOscillator(),v=audio.createGain();o.frequency.value=440*2**((midi-69)/12)*h;v.gain.value=[1,.25,.10][i];o.connect(v);v.connect(g);o.start(start);o.stop(start+duration+.01)})}catch(e){$('error').textContent=atlasText("chord.the_browser_could_not_play_audio")}}
function play(arr,arp=false){arr.forEach((m,i)=>tone(m,arp?i*.27:i*.028,arp?1.1:1.4,.15/Math.sqrt(arr.length)))}
