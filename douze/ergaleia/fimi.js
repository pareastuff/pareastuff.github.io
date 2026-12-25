/* ---------- Πόσο γνωστοί είναι, διορθώσεις 25/12. Ισχύουν από την αρχή της σεζόν (S.f7a), για να μην αλλάξει ό,τι τρέχει. ---------- */
const FM7A={'Ελένη Φοντάνα':90,'Κατερίνα Λιάκου':85,'Sasuke':76},FMC7={};
{const r0=roster;roster=c=>{const B=r0(c);if(!S||!S.nk||!S.f7a||c!=='gr'&&c!=='cy')return B;const k=FMC7[c];if(k&&k.B===B)return k.L;const L=B.map(a=>FM7A[a.name]?{...a,stats:{...a.stats,star:FM7A[a.name]}}:a);FMC7[c]={B,L};return L};
 const on=()=>{if(S&&S.nk&&!S.f7a&&!S.pick&&['asst','brief','wave','route'].includes(S.step)){S.f7a=1;memo.clear()}},r1=render;render=function(k){on();return r1(k)}}
