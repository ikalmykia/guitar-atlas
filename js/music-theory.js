'use strict';
// Pitch classes, chord/scale formulas, note spelling, voicings and guitar fingering search.
const mod=n=>((n%12)+12)%12;
const nat={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, letters=Object.keys(nat), chrom=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const roots=['C','C#','Db','D','D#','Eb','E','F','F#','Gb','G','G#','Ab','A','A#','Bb','B'];
const ru={C:atlasText("chord.do"),D:atlasText("chord.re"),E:atlasText("chord.mi"),F:atlasText("chord.fa"),G:atlasText("chord.sol"),A:atlasText("chord.la"),B:atlasText("chord.ti")};
const fmt=s=>s.replace(/#/g,'♯').replace(/b/g,'♭');
const pc=s=>mod(nat[s[0]]+(s.slice(1).match(/#/g)||[]).length-(s.slice(1).match(/b/g)||[]).length);
const rn=s=>ru[s[0]]+(s.slice(1)?' '+s.slice(1).replace(/#/g,'♯').replace(/b/g,'♭'):'');
const definitions=[
['',atlasText("chord.major_triad"),atlasText("chord.major_major_usually_no_suffix"),[0,4,7],['1','3','5'],atlasText("chord.major_third_and_perfect_fifth_usually_a_stable_bright_s"),['maj','M','major']],
['m',atlasText("chord.minor_triad"),atlasText("chord.minor_minor"),[0,3,7],['1','b3','5'],atlasText("chord.minor_third_and_perfect_fifth_often_a_softer_or_more_me"),['min','minor','-']],
['dim',atlasText("chord.diminished_triad"),atlasText("chord.diminished_diminished_dim"),[0,3,6],['1','b3','b5'],atlasText("chord.two_minor_thirds_the_diminished_fifth_creates_tension"),['°','o']],
['aug',atlasText("chord.augmented_triad"),atlasText("chord.augmented_augmented_aug"),[0,4,8],['1','3','#5'],atlasText("chord.two_major_thirds_the_augmented_fifth_creates_an_unstabl"),['+']],
['5',atlasText("chord.power_chord_fifth_chord"),atlasText("chord.power_chord_root_and_fifth"),[0,7],['1','5'],atlasText("chord.there_is_no_third_so_the_chord_is_neither_major_nor_min"),[]],
['sus2',atlasText("chord.suspended_second_chord"),atlasText("chord.suspended_second_third_replaced"),[0,2,7],['1','2','5'],atlasText("chord.open_sound_neither_major_nor_minor_is_established"),[]],
['sus4',atlasText("chord.suspended_fourth_chord"),atlasText("chord.suspended_fourth_third_replaced"),[0,5,7],['1','4','5'],atlasText("chord.the_fourth_often_resolves_to_the_third"),['sus']],
['6',atlasText("chord.major_sixth_chord"),atlasText("chord.sixth_sixth"),[0,4,7,9],['1','3','5','6'],atlasText("chord.major_triad_with_an_added_major_sixth"),[]],
['m6',atlasText("chord.minor_sixth_chord"),atlasText("chord.minor_sixth_minor_with_major_sixth"),[0,3,7,9],['1','b3','5','6'],atlasText("chord.minor_triad_with_a_major_sixth"),[]],
['7',atlasText("chord.dominant_seventh_chord"),atlasText("chord.dominant_seventh_major_triad_with_minor_seventh"),[0,4,7,10],['1','3','5','b7'],atlasText("chord.the_tritone_between_the_third_and_seventh_creates_a_ten"),['dom7']],
['maj7',atlasText("chord.major_seventh_chord"),atlasText("chord.major_seventh_major_seventh"),[0,4,7,11],['1','3','5','7'],atlasText("chord.major_triad_with_a_major_seventh_soft_color_and_tension"),['M7','Δ7','△7']],
['m7',atlasText("chord.minor_seventh_chord"),atlasText("chord.minor_seventh_minor_with_minor_seventh"),[0,3,7,10],['1','b3','5','b7'],atlasText("chord.minor_triad_with_a_minor_seventh"),['min7','-7']],
['mMaj7',atlasText("chord.minor_major_seventh_chord"),atlasText("chord.minor_major_seventh_minor_with_major_seventh"),[0,3,7,11],['1','b3','5','7'],atlasText("chord.minor_triad_with_a_major_seventh_and_distinctive_tensio"),['mM7','m(maj7)','minmaj7']],
['m7b5',atlasText("chord.half_diminished_seventh_chord"),atlasText("chord.half_diminished_seventh_half_diminished"),[0,3,6,10],['1','b3','b5','b7'],atlasText("chord.diminished_triad_with_a_minor_seventh"),['ø','ø7']],
['dim7',atlasText("chord.diminished_seventh_chord"),atlasText("chord.diminished_seventh_diminished_seventh"),[0,3,6,9],['1','b3','b5','bb7'],atlasText("chord.four_notes_stacked_in_minor_thirds"),['°7','o7']],
['aug7',atlasText("chord.augmented_dominant_seventh_chord"),atlasText("chord.augmented_seventh_augmented_fifth_and_minor_seventh"),[0,4,8,10],['1','3','#5','b7'],atlasText("chord.a_tense_variation_of_the_dominant_seventh"),['7#5','+7']],
['7b5',atlasText("chord.dominant_seventh_with_a_flat_fifth"),atlasText("chord.flat_fifth_flat_fifth"),[0,4,6,10],['1','3','b5','b7'],atlasText("chord.altered_dominant_seventh_chord"),[]],
['7sus4',atlasText("chord.suspended_fourth_seventh_chord"),'seventh suspended fourth',[0,5,7,10],['1','4','5','b7'],atlasText("chord.dominant_color_without_the_third"),['7sus']],
['add9',atlasText("chord.major_add9_chord"),atlasText("chord.added_ninth_added_ninth"),[0,4,7,14],['1','3','5','9'],atlasText("chord.a_ninth_is_added_without_a_seventh"),[]],
['madd9',atlasText("chord.minor_add9_chord"),'minor added ninth',[0,3,7,14],['1','b3','5','9'],atlasText("chord.minor_triad_with_an_added_ninth"),[]],
['9',atlasText("chord.dominant_ninth_chord"),atlasText("chord.dominant_ninth_minor_seventh_and_major_ninth"),[0,4,7,10,14],['1','3','5','b7','9'],atlasText("chord.dominant_seventh_with_an_added_ninth"),[]],
['maj9',atlasText("chord.major_ninth_chord"),atlasText("chord.major_ninth_major_seventh_and_major_ninth"),[0,4,7,11,14],['1','3','5','7','9'],atlasText("chord.extended_major_seventh_chord"),['M9']],
['m9',atlasText("chord.minor_ninth_chord"),atlasText("chord.minor_ninth_minor_with_minor_seventh_and_major_ninth"),[0,3,7,10,14],['1','b3','5','b7','9'],atlasText("chord.extended_minor_seventh_chord"),[]],
['6/9',atlasText("chord.major_6_9_chord"),atlasText("chord.six_nine_sixth_and_ninth"),[0,4,7,9,14],['1','3','5','6','9'],atlasText("chord.major_triad_with_sixth_and_ninth_without_a_seventh"),['69']],
['7b9',atlasText("chord.dominant_seventh_with_a_flat_ninth"),atlasText("chord.flat_ninth_flat_ninth"),[0,4,7,10,13],['1','3','5','b7','b9'],atlasText("chord.altered_dominant_with_strong_tension"),[]],
['7#9',atlasText("chord.dominant_seventh_with_a_sharp_ninth"),atlasText("chord.sharp_ninth_sharp_ninth"),[0,4,7,10,15],['1','3','5','b7','#9'],atlasText("chord.expressive_blues_or_jazz_color"),[]],
['11',atlasText("chord.dominant_eleventh_chord"),atlasText("chord.eleventh_eleventh"),[0,4,7,10,14,17],['1','3','5','b7','9','11'],atlasText("chord.extended_chord_some_tones_are_often_omitted_on_guitar"),[]],
['13',atlasText("chord.dominant_thirteenth_chord"),atlasText("chord.thirteenth_thirteenth"),[0,4,7,10,14,17,21],['1','3','5','b7','9','11','13'],atlasText("chord.the_full_formula_has_seven_notes_omissions_are_necessar"),[]]
].map(([s,name,origin,ints,deg,desc,aliases])=>({s,name,origin,ints,deg,desc,aliases}));
function spell(root,interval,degree){let step=Number(degree.replace(/[^0-9]/g,''))-1, l=letters[(letters.indexOf(root[0])+step)%7], delta=mod(pc(root)+interval-nat[l]);if(delta>6)delta-=12;return l+(delta>=0?'#'.repeat(delta):'b'.repeat(-delta));}
function parse(raw){let v=raw.trim().replace(/\s+/g,'').replace(/♯/g,'#').replace(/♭/g,'b').replace(/^([a-g])/,x=>x.toUpperCase());let m=v.match(/^([A-G](?:#|b){0,2})(.*)$/);if(!m)throw Error(atlasText("chord.enter_a_root_note_a_g_for_example_cm_or_f_7"));let root=m[1],s=m[2],bass=null;let slash=s.match(/\/([A-G](?:#|b){0,2})$/);if(slash){bass=slash[1];s=s.slice(0,-slash[0].length)}let def=definitions.find(d=>d.s===s||d.aliases.includes(s));if(!def)throw Error(atlasText("chord.this_symbol_is_not_supported_yet_choose_a_chord_type_fr"));let tones=def.ints.map((n,i)=>({n,deg:def.deg[i],name:spell(root,n,def.deg[i]),p:mod(pc(root)+n)}));return {root,def,bass,tones,symbol:root+def.s+(bass?'/'+bass:'')};}
const colors=['#255bc2','#167b65','#ad681e','#8457b6','#b14665','#397e97','#776229'];const tuning=[40,45,50,55,59,64];const intervalNames={'1':atlasText("chord.perfect_unison"),'2':atlasText("chord.major_second"),'b3':atlasText("chord.minor_third"),'3':atlasText("chord.major_third"),'4':atlasText("chord.perfect_fourth"),'b5':atlasText("chord.diminished_fifth"),'5':atlasText("chord.perfect_fifth"),'#5':atlasText("chord.augmented_fifth"),'6':atlasText("chord.major_sixth"),'bb7':atlasText("chord.diminished_seventh"),'b7':atlasText("chord.minor_seventh"),'7':atlasText("chord.major_seventh"),'b9':atlasText("chord.minor_ninth"),'9':atlasText("chord.major_ninth"),'#9':atlasText("chord.augmented_ninth"),'11':atlasText("chord.perfect_eleventh"),'13':atlasText("chord.major_thirteenth")};

const intervalInfo=[
[atlasText("chord.perfect_unison"),'1',atlasText("chord.consonance"),atlasText("tools.identical_pitch")],[atlasText("chord.minor_second"),'b2',atlasText("chord.dissonance"),atlasText("tools.sharp_close_sound")],[atlasText("chord.major_second"),'2',atlasText("chord.dissonance"),atlasText("tools.mild_tension")],[atlasText("chord.minor_third"),'b3',atlasText("chord.consonance"),atlasText("tools.minor_color")],[atlasText("chord.major_third"),'3',atlasText("chord.consonance"),atlasText("tools.major_color")],[atlasText("chord.perfect_fourth"),'4',atlasText("tools.context_dependent"),atlasText("tools.stability_depends_on_bass_and_context")],[atlasText("chord.tritone"),'b5',atlasText("chord.dissonance"),atlasText("tools.diminished_fifth_augmented_fourth")],[atlasText("chord.perfect_fifth"),'5',atlasText("chord.consonance"),atlasText("tools.open_stable_sound")],[atlasText("chord.minor_sixth"),'b6',atlasText("chord.consonance"),atlasText("tools.inversion_of_a_major_third")],[atlasText("chord.major_sixth"),'6',atlasText("chord.consonance"),atlasText("tools.inversion_of_a_minor_third")],[atlasText("chord.minor_seventh"),'b7',atlasText("chord.dissonance"),atlasText("tools.mild_or_dominant_tension")],[atlasText("chord.major_seventh"),'7',atlasText("chord.dissonance"),atlasText("tools.sharp_semitone_tension_against_the_octave")],[atlasText("tools.perfect_octave"),'8',atlasText("chord.consonance"),atlasText("tools.same_note_in_another_register")]];
const scaleDefs={
major:[[0,2,4,5,7,9,11],['1','2','3','4','5','6','7']],
minor:[[0,2,3,5,7,8,10],['1','2','b3','4','5','b6','b7']],
harmonic:[[0,2,3,5,7,8,11],['1','2','b3','4','5','b6','7']],
melodic:[[0,2,3,5,7,9,11],['1','2','b3','4','5','6','7']],
pentmajor:[[0,2,4,7,9],['1','2','3','5','6']],
pentminor:[[0,3,5,7,10],['1','b3','4','5','b7']],
blues:[[0,3,5,6,7,10],['1','b3','4','b5','5','b7']],
dorian:[[0,2,3,5,7,9,10],['1','2','b3','4','5','6','b7']],
mixolydian:[[0,2,4,5,7,9,10],['1','2','3','4','5','6','b7']]};
function scaleTones(root,mode){const [ints,deg]=scaleDefs[mode];return ints.map((n,i)=>({n,deg:deg[i],name:spell(root,n,deg[i]),p:mod(pc(root)+n)}))}
function chordTones(symbol){return parse(symbol).tones}

function chordVoicing(c){let base=48+pc(c.root),a=c.tones.map(t=>base+t.n);if(c.bass)a.unshift(36+pc(c.bass));return a}

function generateShapes(st){let required=new Set(st.tones.map(t=>t.p)), bass=pc(st.bass||st.root), allowed=new Set([...required,bass]);if(allowed.size>6)return [];let out=new Map();for(let start=1;start<=13;start++){let opts=tuning.map(m=>[-1,...Array.from({length:4},(_,i)=>start+i).filter(f=>allowed.has(mod(m+f))),...(start===1&&allowed.has(m%12)?[0]:[])]);let cur=[];function dfs(i){if(i===6){let sounding=cur.map((f,j)=>f<0?null:tuning[j]+f).filter(n=>n!==null);if(sounding.length<Math.max(3,allowed.size)||mod(Math.min(...sounding))!==bass)return;let got=new Set(sounding.map(mod));if([...required].some(p=>!got.has(p)))return;let pressed=cur.filter(f=>f>0),min=pressed.length?Math.min(...pressed):0,max=pressed.length?Math.max(...pressed):0;let first=cur.findIndex(f=>f>=0),last=cur.findLastIndex(f=>f>=0),holes=cur.slice(first,last+1).filter(f=>f<0).length;let score=(max-min)*2+min*.26+holes*4+(6-sounding.length)*1.3+pressed.length*.24-cur.filter(f=>f===0).length*.65;let k=cur.join(',');if(!out.has(k))out.set(k,{f:[...cur],score,min,max,sounding}) ;return}for(let f of opts[i]){cur.push(f);dfs(i+1);cur.pop()}}dfs(0)}let sorted=[...out.values()].sort((a,b)=>a.score-b.score), chosen=[];for(let band of [[0,2],[3,5],[6,8],[9,13]]){let x=sorted.find(v=>v.min>=band[0]&&v.min<=band[1]);if(x)chosen.push(x)}for(let x of sorted){if(chosen.length>=6)break;if(!chosen.includes(x))chosen.push(x)}return chosen.sort((a,b)=>a.score-b.score)}
