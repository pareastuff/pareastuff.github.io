/* ---------- «Πίσω» στον εθνικό (25/12). Από έναρξη και καλεσμένους το Πίσω κρατάει εταιρεία και παρουσιαστές.
   Όσες καριέρες έχασαν έτσι την εταιρεία γυρίζουν στις προτάσεις, με χώρο, έναρξη και καλεσμένους όπως ήταν. ---------- */
{const on=()=>{const N=S&&S.nf;if(!N||N.pro||!['nfhost','nfopn','nfgst','nfsp'].includes(S.step))return;un8();N.hl31=1;S.step=N.ven?'nfprod':'nfven';save()},r1=render;render=function(k){on();return r1(k)};
 const v0=V.nfprod;V.nfprod=()=>{const l=S.nf.hl31;return(l?card('<h2>Διάλεξε ξανά εταιρεία</h2><p>Η επιλογή σου χάθηκε από ένα δικό μας λάθος. Ο χώρος, η έναρξη και το interval έμειναν όπως τα είχες.</p>','yel'):'')+v0()};
 const p0=A.prod;A.prod=v=>{if(S.nf.hl31)delete S.nf.hl31;return p0(v)}}
