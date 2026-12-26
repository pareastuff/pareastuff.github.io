/* Πλατίνα, δόση 6: δεδομένα για τη Eurovision. Βγαίνουν από το From Demo to Douze με το εργαλείο eu_data.js. Φορτώνουν μόνο όταν ανοίγει το κυκλάκι.
   EUCL: κωδικός|όνομα|σημαία|περιοχή|γλώσσα|είδη|δύναμη|μπάτζετ|πόσο πιθανό να συμμετέχει|κατευθείαν στον τελικό. EUJ, EUP: φιλίες επιτροπών και κοινού. */
'use strict';
const EUCL=`gr|Ελλάδα|🇬🇷|Mediterranean|Greek|pop laiko ethno dance|60.3|3|1|0
al|Αλβανία|🇦🇱|Balkans|Albanian|ballad ethno pop|48.4|2|0.95|0
ad|Ανδόρα|🇦🇩|West|Catalan|pop ballad rock|45|1|0.06|0
am|Αρμενία|🇦🇲|Caucasus|Armenian|pop ethno dance|58.2|2|0.95|0
au|Αυστραλία|🇦🇺|Oceania|English|pop dance ballad|62.6|4|0.95|0
at|Αυστρία|🇦🇹|Central|German|pop dance alternative|53.8|3|0.95|0
az|Αζερμπαϊτζάν|🇦🇿|Caucasus|Azerbaijani|pop ballad dance|53.5|3|0.95|0
be|Βέλγιο|🇧🇪|West|French|alternative pop dance|55.7|3|0.95|0
ba|Βοσνία|🇧🇦|Balkans|Bosnian|ballad ethno pop|38|1|0.06|0
bg|Βουλγαρία|🇧🇬|Balkans|Bulgarian|pop ballad ethno|65.1|2|0.95|0
ca|Καναδάς|🇨🇦|North America|English|pop ballad rnb|45|4|0.95|0
hr|Κροατία|🇭🇷|Balkans|Croatian|pop rock ethno|47.2|2|0.95|0
cy|Κύπρος|🇨🇾|Mediterranean|Greek|pop laiko dance latin|55.6|2|0.95|0
cz|Τσεχία|🇨🇿|Central|Czech|alternative pop rock|49|2|0.06|0
dk|Δανία|🇩🇰|Nordic|Danish|pop rock ballad|51.4|3|0.95|0
ee|Εσθονία|🇪🇪|Baltic|Estonian|pop alternative novelty|55.3|2|0.95|0
fi|Φινλανδία|🇫🇮|Nordic|Finnish|rock dance pop|56.1|3|0.95|0
fr|Γαλλία|🇫🇷|West|French|chanson ballad pop|46.5|5|0.95|1
ge|Γεωργία|🇬🇪|Caucasus|Georgian|ethno pop rock|37|2|0.95|0
de|Γερμανία|🇩🇪|Central|German|pop rock ballad|25.8|5|0.95|1
hu|Ουγγαρία|🇭🇺|Central|Hungarian|pop ethno alternative|60.3|2|0.06|0
is|Ισλανδία|🇮🇸|Nordic|Icelandic|alternative pop rock|46.6|2|0.35|0
ie|Ιρλανδία|🇮🇪|West|English|pop ballad alternative|34.7|3|0.35|0
il|Ισραήλ|🇮🇱|Mediterranean|Hebrew|pop ballad dance|64|3|0.95|0
it|Ιταλία|🇮🇹|Mediterranean|Italian|pop rock ballad|69.3|5|0.95|1
lv|Λετονία|🇱🇻|Baltic|Latvian|pop alternative ballad|40.2|2|0.95|0
lt|Λιθουανία|🇱🇹|Baltic|Lithuanian|pop alternative ballad|57.8|2|0.95|0
lu|Λουξεμβούργο|🇱🇺|West|Luxembourgish|pop chanson dance|48.4|2|0.95|0
mt|Μάλτα|🇲🇹|Mediterranean|Maltese|pop ballad dance|50|2|0.95|0
md|Μολδαβία|🇲🇩|East|Romanian|ethno dance pop|56.8|1|0.95|0
mc|Μονακό|🇲🇨|West|French|chanson pop ballad|45|1|0.06|0
me|Μαυροβούνιο|🇲🇪|Balkans|Montenegrin|ballad ethno pop|32.6|1|0.95|0
ma|Μαρόκο|🇲🇦|North Africa|Arabic|ethno pop ballad|45|2|0.06|0
nl|Ολλανδία|🇳🇱|West|Dutch|pop alternative dance|64.5|4|0.35|0
mk|Β. Μακεδονία|🇲🇰|Balkans|Macedonian|ballad ethno pop|30.4|1|0.95|0
no|Νορβηγία|🇳🇴|Nordic|Norwegian|pop ethno dance|67.2|4|0.95|0
pl|Πολωνία|🇵🇱|East|Polish|pop ethno ballad|53.2|3|0.95|0
pt|Πορτογαλία|🇵🇹|West|Portuguese|ballad alternative ethno|51.3|2|0.95|0
ro|Ρουμανία|🇷🇴|East|Romanian|pop dance ethno|55.5|2|0.95|0
sm|Άγιος Μαρίνος|🇸🇲|Mediterranean|Italian|pop dance rock|32.5|1|0.95|0
rs|Σερβία|🇷🇸|Balkans|Serbian|ballad ethno pop|55.2|2|0.95|0
sk|Σλοβακία|🇸🇰|Central|Slovak|pop rock ballad|45|2|0.06|0
si|Σλοβενία|🇸🇮|Balkans|Slovene|pop alternative ballad|41.9|2|0.45|0
es|Ισπανία|🇪🇸|West|Spanish|latin pop dance|29.5|5|0.45|1
se|Σουηδία|🇸🇪|Nordic|Swedish|pop dance ballad|76.3|5|0.95|0
ch|Ελβετία|🇨🇭|Central|German|pop ballad alternative|53.6|4|0.95|0
tr|Τουρκία|🇹🇷|Mediterranean|Turkish|pop ethno rock|45|3|0.06|0
ua|Ουκρανία|🇺🇦|East|Ukrainian|ethno pop rap|74.8|3|0.95|0
gb|Ην. Βασίλειο|🇬🇧|West|English|pop dance ballad|27.8|5|0.95|1`,EUJ=`gr:al3 am1.6 az2.1 ba-0.7 bg0.8 ch-1.5 cy5.7 cz-1.4 dk-1.1 fi-1 ie-1.1 il-0.8 is-0.9 lt-1.1 md2.1 me1.8 mk-0.7 nl-0.9 no-1 ro1.3 se-1.9 sm1.3 ua-1
al:am0.8 at-0.8 au-1.1 ba1.1 be-1 ch0.8 cy1.4 cz-0.8 dk-0.9 ee-0.9 es1.1 fi-1.1 fr0.9 ge-1.3 gr2.3 ie-0.9 is-0.9 it3 lt-1.4 lv-1.2 me1.4 mk3.9 mt0.8 nl-0.9 pt-1.3 se-0.8 sm1.6 tr2.2 ua-1.3
ad:am-1.1 ba-1.4 es2.4 fi0.8 fr0.9 il0.8 mc0.9 pt2.1 rs-1 tr-0.8
am:al-1 at-0.9 au-1.1 az-2.3 be-0.7 cy1.8 fr2.6 ge3 gr1.5 hu-1.4 ie-1.1 il0.8 lt-1.1 md1.4 me1.6 mt1 pt0.7 ro-0.7 tr-1
au:al-1.1 be0.9 bg1.5 ch-0.8 dk0.7 es1.1 ie1.8 is1.6 it-1.5 md1.1 nl-0.9 pl1 pt-0.9 ro-1 se1.1 ua-1
at:am1.1 ba1.9 ch0.9 cy-1.2 cz0.8 gr-1.3 hr1.2 md-0.8 nl0.9 tr0.9 ua-1.7
az:al2.6 am-2 at-2 au-1 ba0.9 be-1.3 ch-1.4 cz-1.7 dk-1.5 fi-1.1 fr-1.7 ge1.8 gr1.2 hu1.1 is-0.9 md1.5 me1.3 mt0.9 nl-1.8 no-1.3 ro1.1 se-1.8 tr2.1 ua3
be:at1.8 au1 az-0.8 ba-0.8 cz0.8 hr-1 it1.1 lt-0.8 md-1.2 me-0.8 mk-1.3 mt-0.9 nl1.8 rs-0.7 tr1.7
ba:cy-1 cz1.6 dk-1 fr0.8 hr2.7 is-1 lt-0.8 lv-0.7 me1.2 mk2.5 mt-0.8 nl-0.9 rs2.6 si1.8 sm1.7 tr1.4
bg:am2.4 at2.1 be1.1 ch-0.8 cy1.2 dk-0.9 fi-1 gr2.4 is-1.6 lv-0.9 md1.1 mk1.1 mt1.5 pt-0.8 ro-0.7 se-1.9 tr1.2 ua-1
ca:
hr:al0.8 am-1.3 at-1 az-0.9 ba3 be-1.4 cz1.6 de-0.8 ee-0.8 hu2 il0.9 it1.4 mk1.9 no-1 ro-0.9 rs3.2 se-1.4 si2.4
cy:al0.8 az1 ba-1.1 bg1.3 ch-0.8 cz-1.4 de-0.9 ee-0.9 gr5.6 it0.7 lv-0.9 mk-1.1 mt0.8 nl-1 no-1 pt-0.8 tr-1.2
cz:at-1.1 au-0.7 cy-1 dk0.9 ee-0.7 gb1 gr-1.2 hu1.6 ie1.9 it-1.3 md-0.8 mk1.1 nl0.9 pt1.1 se1.3 si2.2 tr-1
dk:am-1.1 au1.1 az-1.2 de0.7 fi1.5 ge-1.1 gr-0.8 ie0.7 is1.8 it-1.7 lv1 md-1 nl1.1 no1.4 rs-0.7 se2.8 tr0.7
ee:al-1.3 am-1.4 ba-1.3 bg0.8 ch1.2 dk0.9 fi2.9 gr-1.1 il-1.5 lt1 lv2 md-1.2 me-0.9 mk-1.2 no1.1 ro-0.8 rs-1 se1.7 si-0.7 tr-1.2
fi:al-0.7 am-1.1 au1.6 az-1.2 bg0.9 ch1 es-0.8 fr0.8 gr-0.9 is1.3 md-0.8 pt-0.8 ro-0.9 se2.9 ua-1.1
fr:am2.1 ch-0.9 cy-0.8 ee-0.8 ge-0.8 hr-0.8 ie-0.9 il2.7 lt-0.8 mc1.1 md-1 pt2.3 se-0.8 tr2.6
ge:al-0.8 am2.2 au-1.9 az2.2 bg-0.8 hr-0.8 ie-0.9 it1.4 lt0.8 lv1.8 mk-1.4 mt-0.7 rs-0.7 ua1.8
de:au0.9 az-0.8 be-0.7 cz-1 md-1.1 pl1.2 si-0.7 tr2.6
hu:au1.1 az1.3 ba-0.7 cy-1.3 cz1.2 dk1.8 fr-0.9 is0.8 it-0.7 md-1 nl1.1 pl0.8 se-0.8 ua-0.7
is:am-1.2 at0.9 au2.2 az-0.7 ba-0.9 cy-0.7 cz0.9 dk1.6 fi1.4 gr-1.1 ie0.7 it-1 md-1.2 me-0.9 mt-0.7 nl1.1 no1.9 se1.6 tr-1.1
ie:al-1.1 am-1 au-1.8 ba-0.8 be1.4 bg1.4 gb1.3 ge-0.8 gr-1.1 hu-0.8 it-1.6 lu0.9 lv0.9 md-0.8 mk-0.8 mt0.8 se0.8 tr-1.2 ua-1
il:al-0.9 am0.8 at0.9 au1 ba-1.3 be0.7 bg-0.8 hr-0.7 hu0.8 ie-0.7 lu1.9 ro1.3 rs-1.4 tr-1 ua1.6
it:am0.8 au-1.3 be1.9 bg-1.8 ch-0.8 de1.1 dk1.9 ee1.3 fr-0.8 ie1 lv-0.9 md0.8 mt1.8 nl-0.8 pt-1.8 se-0.7 sm1.4
lv:al-1 ba-1.1 cy-0.8 dk0.7 ee2.6 gr-1.4 il-1.2 is1 it-1.6 lt2.7 lu1 mk-0.8 ro-0.8 rs-1 tr-1.4 ua1.8
lt:al-1.3 am-1.2 at0.8 ba-1.1 be0.8 cy-1 ee0.8 ge2.8 gr-1.5 hr-0.8 ie1 lv3.1 mk-1.5 mt-1.1 nl0.7 pl1 pt1.3 ro-1 rs-1.2 tr-1 ua1.7
lu:au1.2 cz-1.1 fr1.9 gr-0.9 hr1 ie-0.8 il-0.8 it-1.9 pl-0.8 ro3
mt:at-1.1 ba-1 be-1.4 bg1.1 cy1.7 cz-0.7 de-0.7 gb0.9 hu-1 it3.2 me0.8 nl-0.9 ro0.8 rs-1 sm0.7
md:al-0.7 at-0.9 au1.4 az0.8 bg1.6 ch-0.7 dk-1.1 ee1 fi-1.3 fr-1 hu-0.8 it-1.1 nl-2 ro4.2 rs-0.9 se-1.1 tr-0.7 ua2.7
mc:dk1 fr0.8 il0.7
me:al4.4 am1.2 at-1 au-1.9 ba2.2 bg-0.9 cz-1.6 de-0.7 ee-0.8 gr2.1 hr2.1 il-1.5 lv-1.3 mk1 mt1.1 nl-1.7 pl-1.2 pt-1.4 rs5.5 se-1.4 sm0.9
ma:
nl:al-0.8 at1 az-0.9 be2.2 ch1.6 dk0.8 il0.7 it-1.4 md-0.7 mk-1.1 pt1.2 ro-0.8 se0.8 tr2.1 ua-0.9
mk:al3.7 am-0.8 at-1.6 ba1.6 be-0.8 bg1.9 ch-0.8 ge-0.9 gr-0.9 hr1.8 ie-0.7 it0.8 lt-0.9 me1.3 nl-0.9 no-1.1 pt-1 rs4 se-1.6 si1.1 tr1.7
no:az-0.7 ba1.1 be-0.8 bg0.7 dk1.9 fi1.6 ge-1.1 hr-1.2 is1.2 nl0.8 se2.4 ua-0.8
pl:au2 be1.3 fr-1 ge0.8 il0.9 md-1 me-0.7 mt-0.9 si0.8 sm1 tr-1 ua1.6
pt:ba-0.9 be1.3 cy-1.3 cz1.3 es2 gr-1.4 il-1.2 lt1.1 lv1.1 mk-0.8 mt-0.8 nl0.8 se-1.1 sm-0.8 tr-1.2 ua1.1
ro:au1 ba-0.8 be-0.7 bg-0.7 cz1.1 fr-0.9 ge-0.8 gr0.8 hu0.9 is-0.9 it-0.7 lv-0.8 md4.5 mk0.7 nl0.8 no-1 pl-0.8 se-0.9 tr1.1
sm:al1.2 at-1.3 au-1.5 bg-1.1 cz-1.4 dk-0.9 fr-0.8 gr2.1 hr-0.7 it3.2 md1.1 me1.7 mk-1.3 mt0.9 se-1.3 ua-0.8
rs:au-1.7 ba2.2 be-1.1 ch-1 ge-0.7 gr0.9 hr1.7 hu1.9 ie-0.8 it0.7 lv-1.1 me3.4 mk3.2 ro-0.8 si1.7 tr-1.1
sk:ee0.9
si:am-0.8 au-1.4 ba2.3 be0.9 cz1.9 ge-0.8 gr-0.8 hr2.3 ie-0.7 il-1.2 it1.8 me0.7 mk1.4 mt-0.8 rs1.4 tr-1.1
es:ad2.4 al-1 au1.4 ba-1.1 de0.9 fr0.9 ge-0.8 hr-1.2 it1.1 lt-0.9 mk-1.2 pt1.4 ro2.1 tr-0.9 ua-0.8
se:am-0.9 at0.9 au2.5 ba1.1 bg-0.7 ch1.1 dk1.3 fi2.6 gr-0.9 is1 mk-1.5 no2 pt-0.8 ua-0.8
ch:am-1.1 at0.8 az-1.5 ba1.1 cy-0.8 cz1.1 de1.2 ee0.8 ge-1.2 ie1 md-0.9 mk0.8 mt-1.2 nl1.5 no0.8 pt1.8 ro-1 tr1.2
tr:al1.1 am1.5 az2.1 ba2.3 bg1.3 dk-1.1 ge1.3 lt-0.7 lv-0.9 md0.7 mk1.2 rs-1.5
ua:al-1 at-1.3 az1.8 bg-2.2 cy-0.9 cz1.3 dk-1 es-0.9 fi-0.8 ge2 gr-0.8 hr0.8 lu1 lv0.8 md0.8 no-1 rs-0.9
gb:am-0.9 au0.7 ba-0.9 bg1.3 ch-0.7 dk1 ie1.8 it-2.1 lt1.1`,EUP=`gr:al5.4 am2.3 ba-1.4 bg1.7 cy7.9 dk-1.5 ee-0.9 fi-1.1 fr0.9 ge2.2 hr-0.9 hu-0.9 ie-1.1 is-1.2 it1.3 lt-1.6 lv-1.1 mk-1 no-0.7 pl-0.9 pt-1 ro0.7 se-1.6 si-0.9 tr-0.9 ua-1.4
al:am-1.1 ba1.9 bg1.9 cy1.2 cz-1 dk-1.1 ee-0.7 es0.8 fi-1.1 ge-1.1 gr4.5 hr0.8 is-1.4 it4.7 lt-1.5 lu0.7 lv-1.4 md-2.3 me2.2 mk4.4 no-0.8 pl-1.1 ro-1 rs-1.1 sm2 tr3.6 ua-1.9
ad:am-1.9 ba-2.3 bg-0.8 es3.9 fi1.3 fr1.5 hr-1 il1.3 mc1.5 md-0.9 mk-1.1 nl0.7 pt3.6 rs-1.6 tr-1.4 ua0.7
am:al-1 az-2.6 ba-1.3 be-0.8 cy3.6 fi-1.4 fr3 ge5.5 gr3.2 hr-0.7 hu-1.6 ie-1.2 il-0.9 is-1.1 it-0.9 lt-1.6 lu-0.8 lv-1.2 me0.9 mt1.9 no-0.8 ro-1.2 rs-0.7 tr-1.6
au:al-1.4 am-0.8 az-0.9 dk2 ee-0.8 fi1.2 gb1 hr0.8 hu-1 ie2.5 is1.3 it-2 mt2.9 pl-1.8 se0.8 ua-1.5
at:au0.8 ba4.2 ch1.3 cy-1.4 cz0.8 de2.3 es-0.7 fi-0.9 fr-0.8 ge-1.1 gr-1.6 hr3.1 hu0.7 it1.4 lt-1.6 lu0.9 nl0.7 pl0.7 rs3.5 se-0.9 tr1.5 ua-1.1
az:am-2.2 cy1.2 dk-0.8 fi-0.9 fr-0.7 ge3.3 hr-1 hu0.8 il3.5 is-1.7 lt-1.4 mt1.7 nl-0.9 pl-1.6 pt-0.9 rs-1.4 se-1.1 sm1.9 tr3.6 ua1.5
be:am2.4 az-0.9 ba-1.4 cy-0.8 ee-0.8 es0.8 fr2.1 ge-0.8 gr1.1 hr-1.4 ie0.7 me-1.1 mk-1.2 nl5.3 no-0.7 pl2.1 pt1.1 rs-1.8 si-0.8 sm-1 tr2.8 ua-1.4
ba:al1.1 am-1.7 az1.5 cy-1.3 dk-1.7 ee-1 fi-0.7 fr1 ge-0.7 hr5.4 hu-1.3 is-1.5 lt-1.1 lv-1.1 md-0.9 me3 mk4.1 nl-0.9 pl-1.1 ro-1 rs4.1 si3 tr2.3 ua-0.9
bg:am2.9 az0.8 ba-0.7 cy2.7 dk-1.4 ee-0.9 gr3.7 ie-1.1 is-1.4 it-1 lt-1.3 lv-1.3 mk4 no-1.1 pl-0.7 pt-0.7 rs1.3 se-1.4 tr2
ca:
hr:al2.5 am-1.5 ba5.2 be-1 bg-1 cz0.7 dk-1 ge-0.8 gr-1.1 hu1.4 il-2.1 is-0.9 it2.1 lt-1.5 md-0.8 me2.5 mk3.9 nl-0.8 no-0.8 pl-1.3 ro-1.1 rs6.5 se-1.1 si5.5 ua-0.7
cy:al-1.7 am2.3 at-0.9 ba-2 be-0.8 bg4.2 de-0.9 dk-1 ee-0.7 es0.7 fi-1.4 ge0.7 gr7.9 hr-1.4 ie-0.9 il1.1 is-1 lv-1.1 md-0.7 me-0.8 mk-0.9 no-0.8 pt-1 ro1.4 se-0.9 si-1 tr-2 ua0.8
cz:al-0.9 am2.1 az3.3 cy-1.1 fr-1.2 gr-0.8 il1.1 it-2.3 lt-1.1 lu-0.7 md1.6 pl0.8 pt-0.8 se-0.8 tr-1.7 ua4
dk:al-1.2 am-1.9 au1.3 az-0.8 ba1.1 be1.3 cy-0.8 de0.8 es-0.8 fi1.5 ge-1.4 gr-1.9 hr-1.6 hu-0.7 ie1.2 il-1.1 is4.3 it-2.4 md-1.4 mk-1.4 nl1.7 no4 pt-0.7 rs-1.9 se5.3 si-0.7 tr1.2 ua-1
ee:al-2 am-2 az-1.1 ba-2.3 bg-1.6 cy-0.7 dk1.4 fi5.4 gr-2.1 hr-1.4 hu1 il-1.9 lt2.2 lv3.9 me-1 mk-1.1 no1 pl-1.2 ro-1.1 rs-2.5 se2.2 tr-1.9 ua0.7
fi:al-0.9 am-1.9 at1 au1 az-1.5 bg-1 ch1 cy-1 dk1.3 ee5.7 ge-0.7 gr-2 hu1.7 is3.1 it-1.3 md-1.3 mk-1.1 mt-0.7 no2 pl-1.4 ro-1.2 rs-0.7 se2.5 ua-0.9
fr:am5 az-1.1 be1.6 cy-1.1 cz-1 dk-1 ee-0.8 es1.7 fi-1.6 ge-0.8 gr-1.1 hr-1.4 hu-1 ie-1.1 il3.7 it1.1 lt-1.2 lu1.3 lv-0.9 mc1.8 md1.5 mk-1.3 mt-0.8 nl-0.9 no-2.1 pl1.1 pt5.2 ro1.2 rs1.3 se-1.6 si-0.8 sm-1.1 tr4.3 ua-0.9
ge:al-1.2 am6.5 au-1.8 az4 ba-0.9 be-0.8 bg-0.8 ch-1.4 cy0.8 dk-1.3 fi-1.5 hr-1.4 hu-0.8 ie-0.9 il1 is-1 it-1 lt2.9 lv1.6 mk-0.9 nl-1 no-1.2 pl-1.1 pt-1 ro-0.9 rs-0.9 se-1.3 si-1.1 sm1.8 ua3.1
de:at1.1 az-1.5 ch0.9 cy-0.9 ee-0.8 es-0.7 ge-0.7 gr1.9 hr1.8 md-1 me-0.8 mk-1.1 pl3.4 ro-1 se-1.3 si-0.7 tr4.3 ua-1.5
hu:am-1.4 au-0.7 az1.2 ba-1.4 bg0.8 dk1 is2.6 it-0.8 lt-0.9 lv-0.8 mk-1.1 nl1.4 pl1 pt-1 sm1.3
is:al-1.4 am-1.9 au1.8 az-0.7 ba-1.7 be0.8 bg-1.5 cz1 dk4.5 fi2.7 fr0.8 ge-1.2 gr-1.6 il-0.9 it-1.7 md-0.9 me-0.8 mk-1.2 nl1.4 no3.1 pl1.8 rs-1.4 se3.4 si-0.9 tr-1.8 ua-1.2
ie:al-1.6 am-1.9 au0.9 az-1.5 ba-1.3 bg-0.9 dk1.4 ee0.9 gb2.5 ge-0.8 gr-1.7 hu-1 il-0.8 it-2 lt5.7 lv2.8 me-0.8 mk-1.4 mt0.7 pl3.4 ro0.8 rs-1.9 tr-2 ua-0.8
il:al-1.4 am2.6 au1.2 az0.7 ba-2.1 cz1.7 es1 fi-1 fr0.8 ge1.5 hr-0.9 hu-0.7 is-0.8 lt-1.4 lu3 lv-0.9 md0.9 mk-0.7 pl-1 ro1.8 rs-1.6 tr-1.7 ua1.6
it:al5 am-0.7 au-0.9 az-1.3 be-0.8 fi-0.9 ie-1.1 lt-1 lv-1.1 md3.4 mk-0.8 nl-0.9 pl1.1 pt-0.8 ro4 se-2.1 sm2.6 ua2.3
lv:al-1.9 am-1.3 ba-1.9 bg-1.7 cy-1 ee5.8 fi0.9 fr-0.7 ge0.8 gr-2.5 hu-0.8 ie0.7 il-0.8 it-1.3 lt5.7 me-0.8 mk-1.6 pl-0.9 ro-1.5 rs-2 tr-2.3 ua1.5
lt:al-2 am-1.6 ba-1.8 be0.7 bg-1.1 cy-0.9 ee4 ge3.4 gr-2 hr-1 hu-0.9 il-2.2 it0.7 lv6.2 me-0.9 mk-1.4 pl1.2 ro-1.2 rs-1.6 tr-1.7 ua1.7
lu:am-0.9 at-0.8 au-1.1 bg0.8 ch-1.1 fr1.2 gr2.2 lt1.2 no-1 pt3.3 ro0.9 se-0.7 ua-0.7
mt:am-1.3 au2.3 az1.4 ba-1.8 bg0.8 cy0.9 cz-0.9 ee-1 fr-0.9 gb2 hr-0.7 hu-1 ie1.1 it4.8 lt-0.7 md-2.2 nl0.8 pl-1 pt-0.8 se1.6 sm1.8 tr-0.9 ua-1.3
md:az3.5 ba-1.4 be-0.8 dk-1.8 fi-1.1 hr-0.9 hu-1.3 ie-1.1 il1.1 is-1.1 mk-1.1 nl-0.8 pt-0.8 ro6.6 rs-1.2 si-0.7 tr-1.2 ua2.9
mc:al-0.7 am-0.8 ch0.8 cy1 dk1.7 fr1.3 gr-0.9 hu-0.7 ie0.9 il1.2 md-0.9 nl0.8 ua-0.8
me:al5.2 am-1.1 at-1.2 au-1.4 az1.6 ba3.6 be-0.8 cz-0.8 dk-1.3 ee-0.9 fi-1.3 ge-0.8 hr3.7 ie-0.9 il-1 is-1 it1.2 lt-0.7 lu0.9 lv-1.4 md-1 mk3.7 nl-1.8 no-1.4 pl-1.6 ro-1.7 rs6.4 se-1.5 si3.7 tr-1
ma:
nl:al-1.6 am2.3 az-0.8 ba1.3 be4 bg-0.9 cy-0.9 de0.9 dk0.9 ge-1 hr-1 il0.9 it-1.1 lt-0.9 lv-0.7 md-1.1 mk-0.8 pl1.2 ro-0.8 tr3.5 ua-1.4
mk:al7.4 at-1.4 au-1.2 ba2.6 bg2.4 de-0.8 dk-1.6 ee-1.6 ge-1 gr-0.7 hr4.6 hu-1 ie-0.9 il-1 is-1.8 lt-1.9 lv-0.8 me2.9 no-1.6 pl-1.4 pt-1.1 ro-0.9 rs5.7 se-1.5 si1.7 tr2.9 ua-1.1
no:al-1 am-1.7 au0.9 az-1 ba1.8 cy-1.2 dk3.7 es-0.7 fi2 ge-1.5 gr-1.1 hr-1.4 is3.6 it-1.6 lt3.2 md-1.4 mk-1.5 pl1.4 se4.3 ua-1.8
pl:al-0.8 ba-1.1 bg-1.1 ch0.8 cz0.7 fi0.7 gr-1.7 hu1.6 il-0.8 it-1 mk-1.2 rs-1 se0.7 si0.8 tr-1.7 ua4
pt:al-1.3 am-1.5 ba-1.5 cz-0.7 es4.4 fr1 hr-1.4 it0.9 lt-0.8 md3.6 mk-1.2 nl1 pl-1.4 ro1.5 rs-1.2 sm-0.8 tr-2 ua2.5
ro:az0.9 ba-1.3 ch0.9 fi-0.9 ge-1.1 gr1.7 hr-0.8 hu3.7 is-1.1 it0.8 lt-1.5 lv-1.1 md6.8 no-0.8 pl-1.2 tr1.9
sm:at-1 ba-0.8 cy1.5 gr2.5 hr-0.7 is-0.8 it1.7 no-0.8 se-1 tr1
rs:al-1.3 am-1.1 au-0.8 az-0.9 ba3.7 dk-1.2 ee-1 ge-0.9 gr1.7 hr4.3 hu4.7 il-1.1 is-0.8 lt-1.4 lv-1.2 me6 mk5.7 nl-1.1 pl-2.1 se-0.9 si4.1 tr-1.9 ua-1.9
sk:al-0.8 ba0.9 ee1.6 ge-0.8 mt0.9 tr-1.1
si:al1 am-2.1 at1.1 au-0.7 az-1 ba3.8 dk0.7 ee-0.9 fi-0.8 ge-1 hr5.8 ie-1 il-1.4 it2.1 lt-1.7 md-1 me3.4 mk4.5 mt-1 pl-1.4 ro-1.3 rs6.1 sm-0.8 tr-1.8 ua-1.1
es:ad4 al-1.1 am1 az-1.7 ba-2 bg3.5 cy-0.8 de1.2 ee-1.3 fr0.9 ge-1.1 gr-1 hr-1.2 hu-0.7 it1.6 lt-0.9 mk-1.1 pt2.9 ro3.8 rs-1.6 tr-1.5 ua0.9
se:am-0.9 au1.3 az-1.2 ba2.5 be0.7 bg-1 cy-0.7 dk3.6 ee1.6 fi4.8 ge-1 gr-0.9 hr-0.8 is3 it-2 md-2 no3.5 pl1.2 ro-1 si-1 sm-0.7 ua-1.6
ch:al5.2 am-1.6 at1.9 az-1.4 ba1.9 bg-1.6 cy-1.4 cz-1.1 de2.3 ee-1.7 es1.3 ge-1.6 hr1.9 it3.3 lt-1.8 lv-0.8 md-2.2 mk1.5 mt-0.9 no-1.1 pt4.5 ro-1.5 rs5.2 tr2 ua-2.9
tr:al1.9 am2.5 at0.7 az3.5 ba3.8 bg2.1 ch-0.8 cy-0.8 dk-1.8 ee-0.9 fi-0.9 fr-0.9 ge2.1 it-0.7 lt-1.2 lv-1.4 md1.2 mk2 no-0.8 pl-0.7 pt-0.8 rs-2.5 se-0.8
ua:al-1.4 at-0.7 az2.3 ba-1.1 be-0.8 bg-1.7 cy-1 cz0.9 ge3.3 gr-1.5 hr0.9 it-1.2 lt2 lv0.7 md2.7 nl-0.9 no1.1 pl2.9 ro-0.9 rs-1.6 se-0.9 sk1 tr-0.9
gb:al-1.2 am-1.9 at-0.8 au1 az-1.3 ba-1.6 bg2.2 ch-0.8 cy0.8 ee-0.7 fr-0.8 ge-1.4 hr-1.6 hu-0.9 ie4.8 is0.8 it-2.5 lt4.7 lu-0.9 lv1.7 md-0.9 me-0.9 mk-1.5 mt1.7 pl3.1 rs-2.1 si-1.1 tr1.1 ua-1.9`,EUNM=`Albanian|Arta Blerina Drita Elira Flutura Genta Ilda Kaltrina Mirela Nora Rudina Teuta Vjosa|Agron Besnik Dardan Erion Fatos Gentian Ilir Kreshnik Luan Mentor Petrit Skender Valon|Bardhi Cela Dervishi Gashi Hysa Kola Lleshi Marku Ndreu Prifti Rexha Shehu Tafa Ulqini Vata Xhaka Zefi Berisha Dushku Koci
Catalan|Aina Bruna Carla Elna Gisela Jana Laia Mariona Neus Queralt Roser Txell|Arnau Biel Blai Enric Ferran Guillem Jofre Martí Oriol Pau Quim Roc|Alsina Bosch Casals Dalmau Escolà Farré Guasch Marfany Naudi Pujal Riba Sala Torres Vilanova Areny Font Ribot Solà
Armenian|Anahit Arpine Gayane Hasmik Karine Lilit Lusine Mariam Nairi Shushan Tatevik Zara|Ara Aram Armen Davit Gevorg Hayk Karen Levon Narek Samvel Tigran Vahan|Abrahamyan Avagyan Davtyan Galstyan Ghazaryan Hakobyan Karapetyan Manukyan Melkonyan Nersisyan Petrosyan Sahakyan Simonyan Tadevosyan Vardanyan Yeghiazaryan Zakaryan Mkrtchyan
English|Abigail Bonnie Cassie Daisy Freya Harriet Imogen Jodie Kiera Maisie Poppy Tamsin Willa Zadie|Alfie Callum Declan Ellis Finley Harvey Jasper Kit Lewis Miles Rory Spencer Toby Wes|Ashworth Barlow Carrow Dunmore Eastley Fairbank Garland Hartnell Inglewood Kestrel Langford Merrick Northcott Pemberton Quill Radley Selwood Thorne Underhill Westbrook
German|Annika Birte Carlotta Elisa Franziska Greta Hanna Jule Klara Leonie Marlene Nele Ronja Svenja|Anton Benno Clemens Emil Florian Hannes Jannik Konrad Lennart Moritz Niklas Ruben Tillmann Valentin|Ackermann Baumgart Dornfeld Eberling Falkner Grünwald Hartwig Kaltenbach Lindemann Morgenroth Niemeyer Oberhuber Riedl Sommerfeld Tannert Uhlmann Vogelsang Winterstein Zeller Brandl
Azerbaijani|Aytac Aysel Fidan Günel Ilaha Könül Leyla Nigar Rena Sevda Turana Ülviyyə|Anar Elçin Emil Farid Kamran Murad Orxan Rauf Ruslan Samir Tural Vüsal|Abbasov Babayev Cəfərov Eyvazov Feyzullayev Hacıyev Ibrahimov Kərimov Mansurov Nəbiyev Orucov Qasımov Rzayev Salmanov Tağıyev Vəliyev Yusifov Zeynalov
French|Adèle Brune Capucine Delphine Éloïse Fantine Garance Inès Jeanne Lison Maëlle Noémie Ophélie Solène|Achille Baptiste Corentin Désiré Étienne Félix Gaspard Hugo Jules Léandre Maxence Octave Rémi Valère|Aubertin Beaurepaire Chantreuil Delacourt Escoffier Fontanel Garnier Hautbois Jacquemin Lambertin Marchandeau Noirel Poitevin Quesnel Rocheteau Sauvageot Thibault Vasseur Delvaux Maréchal
Bosnian|Ajla Amra Dženana Edina Emina Hana Lamija Merima Naida Selma Šejla Zerina|Adnan Armin Benjamin Damir Emir Haris Kenan Mirza Nedim Samir Tarik Vedad|Alić Begić Čaušević Delić Fazlić Hadžić Imamović Jahić Karić Lukić Mehić Omerović Pašić Ramić Softić Tahirović Zukić Bešić
Bulgarian|Albena Boryana Desislava Elitsa Gergana Iva Kalina Lora Mila Nevena Ralitsa Tsvetelina Yana|Asen Boyan Deyan Emil Georgi Hristo Ivaylo Krasimir Lyubomir Martin Nikolay Plamen Rumen|Atanasov Balabanov Chavdarov Dobrev Filipov Gospodinov Hadzhiev Kamenov Lazarov Mladenov Naydenov Panov Radev Slavov Todorov Uzunov Valchev Yankov Zlatev Minkov
Croatian|Ana Barbara Dora Ema Iva Jelena Katarina Lucija Marija Nika Petra Tena Vanja|Ante Bruno Domagoj Filip Goran Hrvoje Ivan Josip Krešimir Luka Marin Nikola Tin|Babić Crnković Dujmović Ferenčak Grgić Horvatin Jurišić Kolar Lovrić Matijević Novosel Perković Radman Skračić Turković Vuković Zadro Barišić Marušić Bulat
Greek|Andri Christiana Despina Eleni Froso Georgia Ioanna Katerina Maria Natasa Panayiota Stella Theodora Xenia|Andreas Charis Demetris Evagoras Giorgos Kyriakos Loizos Marios Neofytos Panos Sotiris Stavros Theofanis Vasos|Aristidou Charalambous Demetriou Efthymiou Georgallides Hadjicosta Ioannides Kleanthous Loizides Michaelides Neocleous Papaphotiou Solomonides Theocharous Vrahimis Xenofontos Yiangou Zenios
Czech|Adéla Barbora Denisa Eliška Hana Jitka Klára Lucie Markéta Nikola Tereza Veronika|Adam Bohumil Dominik Filip Jakub Kryštof Lukáš Matěj Ondřej Radek Štěpán Vojtěch|Bartoš Čermák Dostál Fiala Havránek Janda Kadlec Lukeš Mareš Novotný Pokorný Růžička Sedláček Tichý Urban Vaněk Zeman Kolář
Danish|Asta Birgitte Clara Ditte Ellen Freja Ida Josefine Karla Liv Maja Signe|Anders Bertil Christoffer Esben Frederik Gustav Jeppe Kasper Lasse Mads Rasmus Søren|Bang Dahl Eskildsen Friis Gregersen Holst Iversen Juhl Kjær Lauridsen Mortensen Nygaard Overgaard Ravn Skov Thygesen Vestergaard Winther
Estonian|Anu Birgit Eliise Grete Hanna Kadri Liis Maarja Piret Riin Triinu Ülle|Ants Erki Hendrik Indrek Jaan Kaarel Margus Oliver Priit Rasmus Siim Tanel|Aavik Ilves Jõgi Kallas Kask Lepik Mets Nurme Oja Pärn Raudsepp Saar Tamme Uibo Vaher Õunap Kuusk Rand
Finnish|Aada Elina Hilla Iina Jenni Kaisa Lotta Minttu Noora Outi Pihla Saana Venla|Aleksi Eetu Heikki Ilari Jaakko Kalle Lauri Miika Niko Onni Petteri Santtu Tuomas|Aaltonen Haapala Heiskanen Järvelä Kallio Koskela Laaksonen Mäkinen Niemelä Ollila Peltonen Rautio Salmela Tuominen Uusitalo Virtala Ylönen Karhu
Georgian|Ana Eka Elene Ia Ketevan Lali Maka Natia Nino Salome Tamar Teona|Avto Beka Dato Giga Irakli Koba Levan Luka Nika Otar Sandro Zaza|Abashidze Beridze Chkheidze Dolidze Gelashvili Iashvili Javakhishvili Kapanadze Lomidze Maisuradze Nozadze Okropiridze Papashvili Rukhadze Shengelia Tsereteli Vashakidze Zarandia
Hungarian|Anikó Boglárka Dóra Eszter Flóra Gréta Hajnal Ilona Kinga Lilla Nóra Réka Zsófia|Ádám Balázs Csaba Dénes Ernő Ferenc Gergő Huba István Kristóf Márton Tamás Zoltán|Balogh Csordás Dobos Erdei Fazekas Gulyás Halász Juhász Kocsis Lakatos Molnár Nemes Orosz Pásztor Rácz Somogyi Takács Varga Vörös Zentai
Icelandic|Ásta Birna Edda Guðrún Hildur Katla Lóa Rakel Sigrún Sóley Unnur Vala|Ari Baldur Dagur Einar Gunnar Hákon Jökull Kári Orri Sindri Stefán Viktor|Arnarson Björnsson Einarsson Grímsson Hauksson Ingason Jónsson Kristinsson Magnússon Ólafsson Pálsson Ragnarsson Sigurðsson Þórsson Valdimarsson Steinsson
Hebrew|Adi Ayala Dana Efrat Gal Hila Keren Liron Maya Neta Shira Tamar Yael|Amit Assaf Dor Eyal Gil Idan Lior Matan Nadav Omer Ron Tal Yuval|Alon Bar-Lev Dayan Eshel Friedman Golan Harari Katzir Lavi Mizrahi Navon Oren Peled Regev Segal Tzur Vardi Yarden Zohar Barkai
Italian|Aurora Benedetta Chiara Domitilla Elettra Fiamma Ginevra Ilaria Ludovica Miriam Ornella Serena Viola|Alessio Bruno Cosimo Dario Elia Fausto Gioele Leandro Manfredi Nicolò Pietro Ruggero Tommaso|Albanesi Bertolucci Carminati Danesi Esposti Fontanelli Galimberti Lanzetta Morandini Negroni Orlandini Palmieri Quaranta Ricciardi Salvemini Tarantini Ubaldi Valentini Zanetti Bellomo
Latvian|Agnese Anete Dace Elīna Ieva Justīne Kristīne Laura Madara Paula Sanita Zane|Andris Edgars Gatis Ivars Jānis Kārlis Lauris Mārtiņš Oskars Raivis Toms Valdis|Auziņš Balodis Celmiņš Dzenis Eglītis Freimanis Grīnbergs Jansons Kalniņš Liepiņš Mednis Ozols Priede Rozītis Siliņš Teteris Vītols Zariņš
Lithuanian|Agnė Austėja Eglė Gabija Ieva Justina Kotryna Lina Milda Rūta Simona Viltė|Andrius Dainius Edvinas Gediminas Jonas Karolis Lukas Mantas Paulius Rokas Tomas Vytas|Adomaitis Balčiūnas Butkus Daukša Gintautas Jankauskas Kazlauskas Lapinskas Mažeika Norkus Petrauskas Rimkus Sabonis Stankus Urbonas Vaitkus Žukauskas Šimkus
Luxembourgish|Anouk Cathy Danielle Fabienne Josée Lynn Manon Mireille Nathalie Tessy Véronique Sandy|Charel Claude Fränk Georges Jempi Luc Marc Nico Pol Serge Tom Yves|Bintner Dondelinger Elsen Feltes Goergen Hoffmann Kieffer Lentz Majerus Neuman Pesch Reuter Schiltz Thill Wagener Weydert Zeimet Kremer
Maltese|Antonella Bernardette Claudia Daniela Francesca Glorianne Janice Kimberley Maria Nicole Rebecca Thea|Aidan Carmelo Clint Fabrizio Glen Jeremy Kevin Ludwig Matthew Owen Raymond Trevor|Abela Attard Borg Camilleri Debono Ellul Farrugia Galea Mallia Mifsud Pace Sammut Spiteri Tabone Vella Xuereb Zammit Buttigieg
Romanian|Alina Bianca Corina Daria Ecaterina Florentina Ilinca Loredana Mădălina Oana Raluca Simona Teodora|Adrian Bogdan Călin Dragoș Emanuel Florin George Horia Liviu Matei Răzvan Sorin Vlad|Albu Bălan Ciobanu Dragomir Enescu Florescu Grigorescu Iliescu Lazăr Mocanu Negru Oprea Petrescu Rusu Stănescu Toma Ursu Vasilescu Zamfir Codreanu
Montenegrin|Anđela Bojana Dragana Ivana Jovana Ksenija Milica Nađa Sanja Tijana Vesna Žana|Balša Danilo Filip Goran Igor Luka Marko Novak Pavle Rade Stefan Vuk|Boljević Čolović Dapčević Đurović Ivanović Kažić Lekić Mijović Nikčević Perović Radulović Šćepanović Tomović Vujović Zečević Bulatović Raičević Popivoda
Arabic|Amina Dalia Farah Hala Ibtissam Jamila Lamia Mariam Noor Rania Salma Yasmine Zineb|Adel Bilal Fadi Hicham Idris Karim Majd Nabil Omar Rami Sami Tarek Youssef|Abboud Benali Chahine Darwish El-Khoury Fares Ghannam Haddad Idrissi Kassem Lahoud Mansour Nassar Qasim Rahal Saliba Tazi Zaidan Bouzid Shukri
Dutch|Anouk Bente Carlijn Esmee Femke Iris Jorinde Loes Maud Noor Roos Sterre Tess|Bram Casper Daan Floris Gijs Jurre Lars Matthijs Niels Pepijn Ruben Sjoerd Wouter|Aalders Bakhuizen Dekkers Elzinga Goossens Haverkamp Jonker Kuipers Lammers Meijerink Nijhof Oosterveld Postma Rietveld Schipper Terpstra Uiterwijk Veldman Westra Zuidema
Macedonian|Aleksandra Biljana Dafina Elena Frosina Ivana Kristina Marija Natalija Simona Tamara Violeta|Aleksandar Bojan Daniel Filip Goce Igor Jovan Kiril Martin Nikola Stefan Vlatko|Angelovski Blazevski Cvetkovski Dimovski Georgievski Hristovski Ivanovski Jovanovski Kostovski Lazarevski Mitrevski Nikolovski Petrovski Ristovski Stojanovski Trajkovski Velkovski Zdravkovski
Norwegian|Astrid Bodil Dagny Eline Frida Guro Hedda Ingrid Kaja Live Marte Silje Tonje|Aksel Bjørnar Eirik Fredrik Halvor Ivar Jonas Kristian Leif Magnus Odin Sander Trond|Aune Bakken Dalen Engebretsen Fossum Grønvold Haugen Isaksen Kvamme Lunde Moen Nordli Opsahl Rønning Solberg Tveit Ulriksen Vik Østby Brekke
Polish|Agata Bogna Celina Dominika Ewelina Hania Iga Kalina Lena Magda Ola Róża Zosia|Antoni Bartek Czesław Damian Ernest Filip Hubert Igor Kuba Leon Maciej Olek Szymon|Adamczyk Borowski Cieślak Dudziak Filipowski Gajewski Jasiński Kaczmarek Lisowski Malinowski Nowicki Olszewski Pawlak Rogalski Sikora Tomczak Urbaniak Wilczyński Zawadzki Bielski
Portuguese|Alice Beatriz Catarina Débora Filipa Graça Inês Joana Leonor Mafalda Rita Teresa Vera|Afonso Bernardo Cristóvão Diogo Fausto Gonçalo Henrique João Lourenço Miguel Nuno Rodrigo Tiago|Abrantes Barreto Carvalhal Duarte Esteves Figueira Guerreiro Lacerda Machado Nogueira Oliveira Pinheiro Queirós Ramalho Saraiva Tavares Valadares Xavier Falcão Moura
Serbian|Aleksandra Bojana Danica Dunja Isidora Jelena Katarina Lena Marija Nevena Sofija Teodora Una|Aleksa Bogdan Dejan Filip Jovan Lazar Miloš Nemanja Ognjen Petar Stefan Uroš Vuk|Antić Bogdanović Cvetković Dimitrijević Gavrilović Ilić Janković Knežević Lazić Marković Nedeljković Obradović Pantić Ristić Savić Todorović Vasić Živković Stanković Milovanović
Slovak|Alexandra Barbora Dominika Eva Ivana Jana Katarína Lucia Michaela Nina Simona Zuzana|Andrej Boris Dušan Igor Jozef Lukáš Marek Matúš Peter Róbert Samuel Tomáš|Baláž Čech Ďurica Forgáč Gajdoš Hudák Janík Kováč Lipták Mihálik Novák Oravec Polák Sloboda Tóth Urban Vlček Zajac
Slovene|Ajda Barbara Eva Ines Katja Lara Maja Neža Pia Špela Tina Zala|Aljaž Blaž Domen Gašper Jaka Klemen Luka Matic Nejc Rok Tadej Žiga|Bizjak Cerar Dolenc Erjavec Furlan Golob Hribar Jereb Kranjc Lesjak Mlakar Oblak Potočnik Rozman Slapar Turk Vidmar Zupan
Spanish|Alba Blanca Carmen Daniela Estrella Irene Julia Lola Marina Nerea Paloma Rocío Triana|Adrián Bruno César Diego Elías Fermín Gael Iker Joaquín Lucas Martín Pablo Telmo|Aguilar Barranco Campillo Doñate Escudero Figueroa Gallardo Hinojosa Ibáñez Jurado Lozano Montero Navarrete Olmedo Palacios Quintana Robledo Salazar Trujillo Valverde
Swedish|Agnes Alva Ebba Elsa Hedvig Ines Klara Linnea Moa Nova Saga Tilde Wilma|Adam Albin Edvin Emil Gustaf Hjalmar Isak Linus Melker Noel Rasmus Sixten Viggo|Ahlberg Blomqvist Dahlgren Ekström Forsell Granath Hedlund Idén Kjellberg Lindgren Malmström Norén Oskarsson Palmgren Rosén Sjögren Törnkvist Westling Åkerman Östlund
Turkish|Aslı Aylin Beren Ceren Defne Elif Gizem İrem Melis Nehir Selin Zeynep|Alp Barış Can Deniz Emre Kaan Kerem Mert Onur Tolga Umut Volkan|Aksoy Bozkurt Çelik Demirci Erdem Güneş Korkmaz Özkan Polat Sezer Tekin Uysal Yalçın Yıldırım Karaca Toprak Şahin Bulut
Ukrainian|Alina Bohdana Daryna Halyna Iryna Kateryna Lesia Marta Nadiia Oleksandra Solomiia Uliana Zoriana|Andrii Bohdan Danylo Fedir Hryhorii Ivan Kyrylo Maksym Nazar Oleh Petro Roman Tymur|Bondarenko Vovk Hrytsenko Dovzhenko Zinchenko Ivanchuk Kovalenko Lysenko Melnyk Nechai Ostapenko Pavlenko Romanchuk Savchenko Tkachuk Kharchenko Tsymbal Shevchuk Yarema Moroz`,EUTI=`Albanian|Zjarr;Yje;Verë;Deti;Dashuria ime;Bashkë;Liri;Zemër;Ëndërr;Natë;Hëna;Dielli;Gënjeshtra;Kërcej;Qëndro;Ik;Kthehu;Të dua;E vetme;Lot;Qielli;Era
Catalan|Foc;Estels;Estiu;El mar;Amor meu;Junts;Llibertat;Cor;Somni;Nit;Lluna;Sol;Mentides;Ballo;Queda't;Vés-te'n;Torna;T'estimo;Sola;Llàgrimes;Cel;Vent
Armenian|Krak;Astgher;Amar;Tsov;Sirelis;Miasin;Azatutyun;Sirt;Yeraz;Gisher;Lusin;Arev;Sut;Parum em;Mna;Gna;Veradardzir;Sirum em kez;Menak;Artasuk;Yerkinq;Kami
English|Afterglow;Arcadia;Ashes;Ballroom;Bang Bang Heart;Battlefield;Before the Rain;Bitter Sweet;Black Diamond;Blindfold;Blue Moonlight;Bones;Borderline;Breathe Again;Bright Side;Broken Glass;Bulletproof;Burning Bridges;Butterflies;Candlelight;Carousel;Catch Me;Chandelier Rain;Chasing Stars;Cherry Lips;City of Gold;Cold as Fire;Colours;Comet;Crazy Little Love;Crown of Thorns;Crystal Clear;Daydream;Diamonds in the Dust;Disco Queen;Dragonfly;Dreamcatcher;Drumbeat;Echoes;Electric Kiss;Embers;Empire;Euphoric;Ever After;Faded Lines;Feel It;Fever Dream;Firestarter;Flames;Flawless;Fly Away;Forever Young Hearts;Free Fall;Ghost;Glitter;Glow;Gold Rush;Gravity;Halo;Heartbreak Hotel Lobby;Heartless;Heavy Crown;Hero of My Own;Hold Me Closer;Honey;Horizon;Hurricane;Hypnotized;Icarus;Invincible;Island;Jealous;Jump;Kaleidoscope;Karma;Kiss Me in the Dark;Lava;Legends;Let Me Go;Light Me Up;Lighthouse;Lightning;Little Secrets;Lonely Planet;Lost in Paradise;Love Bomb;Lullaby;Mad Love;Magnetic;Masquerade;Medicine;Mermaid;Midnight Train;Million Voices Rising;Mirrorball;Monster;Moonchild;Motion;Neon Nights;Never Let Go;Nightcall;No Turning Back;Northern Lights;Ocean Eyes;On Fire;One More Time;Origami;Outlaw;Paper Heart;Paradise Lost;Phoenix Rising;Pink Champagne;Planets;Poison;Pressure;Promise;Queen of Kings Again;Rain on Me;Rebel;Red Lipstick;Renegade;Rhythm;Riptide;Rise;Rollercoaster;Run Wild;Runaway;Rush;Sacrifice;Salt Water;Satellite Heart;Scars;Secret Garden;Shadows;Shine;Silhouette;Silver Lining;Sirens;Skin;Sky High;Slow Motion;Smoke and Mirrors;Snowflake;Solar;Soldier;Sorry Not Sorry;Spaceship;Sparks;Spellbound;Stardust
German|Feuer;Sterne;Sommer;Meer;Mein Herz;Zusammen;Freiheit;Traum;Nacht;Mond;Sonne;Lügen;Tanzen;Bleib;Geh;Komm zurück;Ich liebe dich;Allein;Tränen;Himmel;Wind;Regen
Azerbaijani|Od;Ulduzlar;Yay;Dəniz;Sevgilim;Birlikdə;Azadlıq;Ürək;Yuxu;Gecə;Ay;Günəş;Yalanlar;Rəqs;Qal;Get;Qayıt;Səni sevirəm;Tək;Göz yaşları;Səma;Külək
French|Feu;Étoiles;Été;La mer;Mon amour;Ensemble;Liberté;Cœur;Rêve;Nuit;Lune;Soleil;Mensonges;Danser;Reste;Va-t'en;Reviens;Je t'aime;Seule;Larmes;Ciel;Vent
Bosnian|Vatra;Zvezde;Leto;More;Ljubavi moja;Zajedno;Sloboda;Srce;San;Noć;Mesec;Sunce;Laži;Igram;Ostani;Idi;Vrati se;Volim te;Sama;Suze;Nebo;Vetar
Bulgarian|Огън;Звезди;Лято;Море;Любов моя;Заедно;Свобода;Сърце;Сън;Нощ;Луна;Слънце;Лъжи;Танцувам;Остани;Върви;Върни се;Обичам те;Сама;Сълзи;Небе;Вятър
Croatian|Vatra;Zvijezde;Ljeto;More;Ljubavi moja;Zajedno;Sloboda;Srce;San;Noć;Mjesec;Sunce;Laži;Plešem;Ostani;Idi;Vrati se;Volim te;Sama;Suze;Nebo;Vjetar
Czech|Oheň;Hvězdy;Léto;Moře;Lásko má;Spolu;Svoboda;Srdce;Sen;Noc;Měsíc;Slunce;Lži;Tančím;Zůstaň;Jdi;Vrať se;Miluju tě;Sama;Slzy;Nebe;Vítr
Danish|Ild;Stjerner;Sommer;Havet;Min skat;Sammen;Frihed;Hjerte;Drøm;Nat;Månen;Solen;Løgne;Danse;Bliv her;Gå;Kom tilbage;Jeg elsker dig;Alene;Tårer;Himlen;Vinden
Estonian|Tuli;Tähed;Suvi;Meri;Mu arm;Koos;Vabadus;Süda;Unistus;Öö;Kuu;Päike;Valed;Tantsin;Jää;Mine;Tule tagasi;Ma armastan sind;Üksi;Pisarad;Taevas;Tuul
Finnish|Tuli;Tähdet;Kesä;Meri;Rakkaani;Yhdessä;Vapaus;Sydän;Unelma;Yö;Kuu;Aurinko;Valheet;Tanssi;Jää;Mene;Palaa;Rakastan sinua;Yksin;Kyyneleet;Taivas;Tuuli
Georgian|Tsetskhli;Varskvlavebi;Zaprkhuli;Zghva;Chemo siqvaruli;Ertad;Tavisupleba;Guli;Otsneba;Ghame;Mtvare;Mze;Tsquili;Vtsekav;Darchi;Tsadi;Dabrundi;Miqvarkhar;Martokhi;Tsremli;Tsa;Kari
Hungarian|Tűz;Csillagok;Nyár;Tenger;Szerelmem;Együtt;Szabadság;Szív;Álom;Éjszaka;Hold;Nap;Hazugság;Táncolok;Maradj;Menj;Gyere vissza;Szeretlek;Egyedül;Könnyek;Ég;Szél
Icelandic|Eldur;Stjörnur;Sumar;Hafið;Ástin mín;Saman;Frelsi;Hjarta;Draumur;Nótt;Tunglið;Sólin;Lygar;Dansa;Vertu;Farðu;Komdu aftur;Ég elska þig;Ein;Tár;Himinn;Vindur
Hebrew|Esh;Kochavim;Kayitz;Yam;Ahuvi;Beyachad;Chofesh;Lev;Chalom;Laila;Yareach;Shemesh;Shkarim;Rokedet;Tisha'er;Lech;Tachzor;Ani ohevet otach;Levad;Dma'ot;Shamayim;Ru'ach
Italian|Fuoco;Stelle;Estate;Mare;Amore mio;Insieme;Libertà;Cuore;Sogno;Notte;Luna;Sole;Bugie;Ballo;Resta;Vattene;Torna;Ti amo;Da sola;Lacrime;Cielo;Vento
Latvian|Uguns;Zvaigznes;Vasara;Jūra;Mana mīla;Kopā;Brīvība;Sirds;Sapnis;Nakts;Mēness;Saule;Meli;Dejoju;Paliec;Ej;Atgriezies;Es tevi mīlu;Viena;Asaras;Debesis;Vējš
Lithuanian|Ugnis;Žvaigždės;Vasara;Jūra;Mano meile;Kartu;Laisvė;Širdis;Svajonė;Naktis;Mėnulis;Saulė;Melas;Šoku;Pasilik;Eik;Sugrįžk;Myliu tave;Viena;Ašaros;Dangus;Vėjas
Luxembourgish|Feier;Stären;Summer;D'Mier;Meng Léift;Zesummen;Fräiheet;Häerz;Dram;Nuecht;Mound;Sonn;Ligen;Danzen;Bleif;Gëff;Komm zréck;Ech hunn dech gär;Eleng;Tréinen;Himmel;Wand
Maltese|Nar;Stilel;Sajf;Baħar;Imħabba tiegħi;Flimkien;Libertà;Qalb;Ħolma;Lejl;Qamar;Xemx;Gideb;Niżfen;Ibqa';Mur;Erġa' lura;Inħobbok;Waħdi;Dmugħ;Sema;Riħ
Romanian|Foc;Stele;Vară;Marea;Iubirea mea;Împreună;Libertate;Inimă;Vis;Noapte;Luna;Soare;Minciuni;Dansez;Rămâi;Pleacă;Întoarce-te;Te iubesc;Singură;Lacrimi;Cerul;Vânt
Montenegrin|Vatra;Zvezde;Leto;More;Ljubavi moja;Zajedno;Sloboda;Srce;San;Noć;Mesec;Sunce;Laži;Igram;Ostani;Idi;Vrati se;Volim te;Sama;Suze;Nebo;Vetar
Arabic|Nar;Nujum;Sayf;Bahr;Habibi;Ma'an;Hurriya;Qalbi;Hulm;Layl;Qamar;Shams;Akadhib;Arqus;Ibqa;Imshi;Irja';Bahebak;Wahdi;Dumu';Sama;Riyah
Dutch|Vuur;Sterren;Zomer;De zee;Mijn liefde;Samen;Vrijheid;Hart;Droom;Nacht;Maan;Zon;Leugens;Dansen;Blijf;Ga;Kom terug;Ik hou van jou;Alleen;Tranen;Hemel;Wind
Macedonian|Оган;Ѕвезди;Лето;Море;Љубов моја;Заедно;Слобода;Срце;Сон;Ноќ;Месечина;Сонце;Лаги;Играм;Остани;Оди;Врати се;Те сакам;Сама;Солзи;Небо;Ветер
Norwegian|Ild;Stjerner;Sommer;Havet;Kjære deg;Sammen;Frihet;Hjerte;Drøm;Natt;Månen;Solen;Løgner;Danse;Bli her;Gå;Kom tilbake;Jeg elsker deg;Alene;Tårer;Himmelen;Vinden
Polish|Ogień;Gwiazdy;Lato;Morze;Kochanie;Razem;Wolność;Serce;Sen;Noc;Księżyc;Słońce;Kłamstwa;Tańczę;Zostań;Odejdź;Wróć;Kocham cię;Sama;Łzy;Niebo;Wiatr
Portuguese|Fogo;Estrelas;Verão;Mar;Meu amor;Juntos;Liberdade;Coração;Sonho;Noite;Lua;Sol;Mentiras;Dançar;Fica;Vai;Volta;Amo-te;Sozinha;Lágrimas;Céu;Vento
Serbian|Vatra;Zvezde;Leto;More;Ljubavi moja;Zajedno;Sloboda;Srce;San;Noć;Mesec;Sunce;Laži;Igram;Ostani;Idi;Vrati se;Volim te;Sama;Suze;Nebo;Vetar
Slovak|Oheň;Hviezdy;Leto;More;Láska moja;Spolu;Sloboda;Srdce;Sen;Noc;Mesiac;Slnko;Klamstvá;Tancujem;Zostaň;Choď;Vráť sa;Ľúbim ťa;Sama;Slzy;Nebo;Vietor
Slovene|Ogenj;Zvezde;Poletje;Morje;Ljubezen moja;Skupaj;Svoboda;Srce;Sanje;Noč;Luna;Sonce;Laži;Plešem;Ostani;Pojdi;Vrni se;Ljubim te;Sama;Solze;Nebo;Veter
Spanish|Fuego;Estrellas;Verano;Mar;Mi amor;Juntos;Libertad;Corazón;Sueño;Noche;Luna;Sol;Mentiras;Bailar;Quédate;Vete;Vuelve;Te quiero;Sola;Lágrimas;Cielo;Viento
Swedish|Eld;Stjärnor;Sommar;Havet;Min älskling;Tillsammans;Frihet;Hjärta;Dröm;Natt;Månen;Solen;Lögner;Dansa;Stanna;Gå;Kom tillbaka;Jag älskar dig;Ensam;Tårar;Himlen;Vinden
Turkish|Ateş;Yıldızlar;Yaz;Deniz;Aşkım;Birlikte;Özgürlük;Kalp;Rüya;Gece;Ay;Güneş;Yalanlar;Dans;Kal;Git;Geri dön;Seni seviyorum;Yalnız;Gözyaşı;Gökyüzü;Rüzgar
Ukrainian|Вогонь;Зорі;Літо;Море;Кохання моє;Разом;Свобода;Серце;Мрія;Ніч;Місяць;Сонце;Брехня;Танцюю;Залишся;Іди;Повернись;Я тебе кохаю;Сама;Сльози;Небо;Вітер`,EUST=`g|The Quiet Hours;Paper Lanterns;NORDHAUS;Velvet Static;Seven Suitcases;The Lost Umbrellas;Glass Harbour;MIDNIGHT DEPOT;Copper Birds;Salt & Thunder;The Wrong Elevator;Lunar Kiosk;KOBALT 9;Winter Tenants;The Late Trains;Marble Teeth;Radio Meadow;ECHO PARLOUR;Little Avalanche;The Sunday Robots;Tin Orchard;Blue Laundry;FAROLA;The Borrowed Coats;Wild Ledger;Plastic Moon Choir;The Ninth Floor;SIGNAL HILL;Honey Factory;Slow Volcano;The Paper Kings;Neon Pastry;OTTO VON DISCO;Mint Condition Ghosts;Harbour Wolves;The Tall Lamps;Cinema Zero;VANTA;Foxglove Society;Broken Carousel
f|MIRELLE;Novah;Lumi;AVELINE;NYXA;RIVKA;Isla Vey;Ondine;Suvi;ARIA NOX;Juno Bly;Celeste;Mavi;Fern;Odessa
m|ZEPHYR;Tiko;Orlo;Bastien;Domino;MARLO;Quinn Ash;Pilou;TEO TEO;KIRAN;Lazlo;RAFAL;OZAN;Sol;Vasco`,EUPC=`#concept id|τίτλος|θέματα|είδη|ρυθμοί|στοιχείο|ετικέτες|κόστος(χιλ)|ρίσκο|χορός|δύναμη|φόντο|περιγραφή
taxi|Ταξί στη βροχή|heart city love|ballad rnb pop laiko laikopop jazz|slow mid|N|city rain love|14|3|10|8|night|Μια νυχτερινή διαδρομή μέσα στην πόλη. Βροχή στα τζάμια, φώτα που περνούν, ένας άνθρωπος στο πίσω κάθισμα.
wave|Ένα κύμα που ανοίγει|sea heart hope summer|ballad entechno folk alternative classical ethno|slow mid|M|sea light love|16|2|10|9|sea|Όλα γαλάζια και ακίνητα, ώσπου στο ρεφρέν ανοίγει ένα τεράστιο κύμα.
temple|Ναός μετά τον σεισμό|myth power dark|metal electronic classical ethno rock|mid up fast|S|myth stone fire|26|5|30|10|blocks|Οι κολόνες πέφτουν μία μία και ο καλλιτέχνης μένει όρθιος στη μέση.
kitchen|Κουζίνα, τρεις το πρωί|love heart fun roots|novelty rnb jazz laiko chanson pop|mid slow up|N|home love funny|9|2|15|6|blocks|Ρεαλιστικό σκηνικό σπιτιού. Μία εξομολόγηση στο ημίφως, σαν σκηνή από ταινία.
gala|Η δεξίωση που καταρρέει|party fame fun body|dance pop laikopop latin novelty|up fast|S|party fame funny|17|4|55|7|gold|Μια επίσημη δεξίωση που διαλύεται όσο ανεβαίνει ο ρυθμός.
mirror|Εκατό καθρέφτες|dark fame body heart|electronic pop alternative trap rnb|mid up|T|dark light fame|24|5|25|9|rays|Ο καλλιτέχνης χάνεται ανάμεσα στα είδωλά του και δεν ξέρουμε ποιος τραγουδάει.
square|Πλατεία του χωριού|roots party fun|folk ethno laiko laikopop dance|mid up fast|N|folk home party|13|2|45|8|warm|Τραπέζια, σημαιάκια και ένας χορός που μεγαλώνει ώσπου πιάνει όλη τη σκηνή.
elevator|Σε δύο τετραγωνικά|city love body fun|rnb pop trap jazz novelty|mid up|C|city funny love|15|3|25|8|blocks|Όλη η ιστορία σε έναν στενό θάλαμο, με την κάμερα μέσα στον χώρο.
fire|Η φωτιά υπακούει|power body dark|dance metal rock ethno electronic latin|up fast|S|fire party dark|27|6|55|8|gold|Κάθε κίνηση του χεριού ανάβει και από ένα μέτωπο φωτιάς.
empty|Μόνος σε άδεια σκηνή|heart hope sea love|ballad entechno chanson jazz classical folk|slow mid|M|light love|4|2|0|9|dark|Ένα φως, ένας άνθρωπος και τρία λεπτά χωρίς κρυψώνα.
arcade|Αισθητική δεκαετίας ’80|fun party city summer|electronic pop dance rap novelty|up fast|T|tech funny party|18|3|40|7|rays|Νέον, πλέγματα και γραφικά εποχής, με νέα εικόνα σε κάθε ρεφρέν.
storm|Στο μάτι της καταιγίδας|power dark sea hope|rock metal ballad classical electronic|slow mid up|S|dark sea light|22|4|20|9|night|Αέρας, αστραπές και στο κέντρο απόλυτη ησυχία.
wedding|Γλέντι γάμου|fun love heart party|novelty laikopop laiko ethno pop|mid up|N|funny party love|14|4|40|7|warm|Μακρύ τραπέζι, λευκά υφάσματα και ένας χορός που ανοίγει στο ρεφρέν.
labyrinth|Ο λαβύρινθος|myth dark city|electronic alternative metal ethno rap|mid up|C|myth dark stone|25|6|30|10|blocks|Η κάμερα ακολουθεί τον καλλιτέχνη ανάμεσα σε τοίχους που μετακινούνται.
ferry|Το τελευταίο καράβι|sea summer heart roots|entechno laiko folk pop laikopop|slow mid up|N|sea love home|15|2|20|8|sea|Μια αποβάθρα, μια βαλίτσα και το καράβι που φεύγει στο τελευταίο κουπλέ.
rooftop|Ταράτσα με κεραίες|city summer party love|rap trap rnb pop alternative|mid up|C|city light party|12|2|35|7|night|Μια ταράτσα το βράδυ, με όλη την πόλη από πίσω να αναβοσβήνει.
statues|Τα αγάλματα ξυπνούν|myth power body|classical electronic ethno dance alternative|mid up|P|myth stone dark|19|4|60|9|warm|Οι χορευτές είναι αγάλματα που παίρνουν ζωή ένα ένα στον ρυθμό.
circus|Άδειο τσίρκο|fame fun dark hope|chanson jazz novelty alternative rock|mid up|S|funny dark party|21|5|45|8|gold|Ένα εγκαταλειμμένο τσίρκο, ζεστό φως και μία παράσταση χωρίς θεατές.
grandma|Το πατρικό σαλόνι|roots hope fun|folk entechno ethno rap ballad|slow mid|N|home folk funny|10|2|10|9|warm|Παλιές φωτογραφίες, κεντήματα και μια τηλεόραση που δείχνει οικογενειακές εικόνες.
glass|Μέσα στο γυάλινο κουτί|dark fame body power|trap electronic pop alternative|mid up fast|M|dark light tech|23|5|30|9|rays|Ο καλλιτέχνης τραγουδάει κλεισμένος, ώσπου το γυαλί σπάει.
bus|Νυχτερινό 040|city heart hope|rap rnb alternative entechno jazz|slow mid|C|city rain home|13|2|15|8|night|Ένα άδειο λεωφορείο διασχίζει την πόλη και ανεβαίνουν οι αναμνήσεις.
sun|Ο ήλιος δύει τρία λεπτά|summer love hope sea|pop latin laikopop dance folk|mid up|M|light sea love|16|1|25|7|warm|Ένας τεράστιος ήλιος κατεβαίνει αργά πίσω από τον καλλιτέχνη.
kafeneio|Παλιό καφενείο|roots fun hope|laiko folk novelty jazz entechno|mid up|T|folk funny light|18|5|25|9|night|Λίγα τραπέζια, ζωντανοί μουσικοί και ατμόσφαιρα γειτονιάς.
court|Η δίκη|power fame heart fun|chanson rap rock novelty pop|mid up|N|fame funny dark|14|4|20|8|blocks|Ένας κατηγορούμενος απέναντι σε ενόρκους. Η ετυμηγορία έρχεται στην τελευταία νότα.
puppet|Κόβω τις κλωστές|power dark body fame|electronic pop alternative chanson|mid up|N|dark funny light|17|5|55|10|rays|Ξεκινά σαν μαριονέτα και κόβει μία κλωστή σε κάθε ρεφρέν.
garden|Κήπος μέσα από το τσιμέντο|hope city love roots|entechno folk alternative rnb ballad|slow mid|N|light home love|17|2|15|9|warm|Λουλούδια σπάνε το πάτωμα όσο δυναμώνει η φωνή.
club|Κλαμπ χωρίς ταβάνι|party body summer|dance electronic latin trap laikopop|up fast|T|party tech light|20|3|60|6|rays|Μια πίστα που δεν τελειώνει, με φώτα που χτυπούν ακριβώς πάνω στο μπάσο.
siren|Το κάλεσμα των σειρήνων|myth sea body fun|pop dance ethno electronic latin|up mid|P|myth sea party|18|4|60|8|sea|Χορός σε μπλε φως και κίνηση που θυμίζει νερό.
news|Έκτακτο δελτίο|fame city fun power|rap trap novelty pop rock|up mid fast|C|fame tech funny|16|4|30|8|blocks|Οθόνες, τίτλοι ειδήσεων και ένας άνθρωπος που διακόπτει το πρόγραμμα.
snow|Χιόνι τον Αύγουστο|heart hope love summer|ballad pop classical alternative|slow mid|M|light love rain|15|2|10|8|night|Χιόνι που πέφτει μόνο πάνω από έναν άνθρωπο, σε σκοτεινή σκηνή.
wrestling|Το ρινγκ|power fun body|rap rock metal novelty dance|up fast|S|party funny fire|19|5|50|7|gold|Ένα ρινγκ με σκληρό φως. Ο αντίπαλος είναι ο ίδιος του ο εαυτός.
loom|Ο αργαλειός|roots myth hope|ethno folk entechno electronic|slow mid up|P|folk myth light|20|3|40|10|rays|Κόκκινες κλωστές απλώνονται ώσπου υφαίνουν όλη τη σκηνή.
hotel|Δωμάτιο 12|heart dark love body|rnb jazz trap chanson alternative|slow mid|C|dark love city|14|3|15|8|dark|Ένα δωμάτιο ξενοδοχείου που περιστρέφεται αργά όσο προχωρά η ιστορία.
runway|Πασαρέλα|fame power body summer|dance pop electronic laikopop trap|up fast mid|S|fame light party|18|3|45|6|gold|Μια μεγάλη πασαρέλα, δυνατός αέρας και αυστηρή χορογραφία.
rave|Παραδοσιακός κύκλος, ηλεκτρονικός ρυθμός|roots party body|ethno dance electronic folk laikopop|up fast|P|folk party fire|19|4|65|10|rays|Κλαρίνο, στροβοσκόπιο και κυκλικός χορός που δεν σπάει.
oracle|Το μαντείο|myth dark fun hope|electronic ethno alternative rap metal|mid up|N|myth dark fire|20|4|30|9|gold|Καπνός, χρυσό φως και μια μορφή που απαντά σε κάθε στίχο.
balloon|Χίλια γράμματα|hope love heart|ballad pop classical folk rnb|slow mid|M|light love home|12|2|5|7|warm|Γράμματα που δεν στάλθηκαν ποτέ πέφτουν αργά πάνω στη σκηνή.
office|Ώρες γραφείου|fun city power|novelty rap electronic pop rock|up mid|P|funny city tech|13|4|55|8|blocks|Γραφεία σε σειρές και χορευτές που σπάνε σιγά σιγά τη ρουτίνα.
heartbeat|Ένας παλμός για όλους|body love hope power|electronic rnb pop dance alternative|mid up|T|tech light love|21|3|30|8|rays|Η σκηνή χτυπάει σαν καρδιά και συγχρονίζεται με το κοινό.
underwater|Κρατάω την ανάσα μου|sea dark heart love|alternative electronic ballad classical|slow mid|C|sea dark light|24|5|25|10|sea|Κίνηση σε αργό ρυθμό, σαν κάτω από το νερό. Η τελευταία νότα είναι η ανάσα.
#prop id|τίτλος|ετικέτες|στοιχείο|κόστος|ρίσκο|χορός|δύναμη|σχέδιο
car|Ταξί σε τομή|city rain love funny|N|22|2|0|9|taxi
stairs|Σκάλα δέκα μέτρων|fame party light fire|S|20|2|5|6|stairs
cloth|Ύφασμα τριάντα μέτρων|sea light love dark|M|9|3|10|8|cloth
column|Κολόνες που πέφτουν|myth stone fire dark|S|26|5|0|8|column
none|Μόνο φωτισμός|light love dark|M|0|0|0|5|none
fridge|Φωτισμένη κουζίνα|home funny love city|N|8|1|0|7|fridge
table|Τραπέζι για δώδεκα|home folk party funny|N|7|1|10|7|table
moon|Φεγγάρι τεσσάρων μέτρων|light love city rain sea|T|21|1|0|7|moon
boat|Ξύλινη βάρκα|sea myth home love|N|14|2|0|8|boat
mirrors|Τείχος από καθρέφτες|dark fame light|C|24|4|5|9|mirrors
cube|Κύβος από LED|tech light dark city|T|30|3|0|8|cube
swing|Κούνια από το ταβάνι|light love funny home|R|13|6|5|7|swing
bed|Κρεβάτι που γυρίζει|love dark city|C|15|4|0|8|bed
tree|Ελιά με αληθινές ρίζες|home folk light myth|N|18|1|0|8|tree
throne|Θρόνος από μικρόφωνα|fame fire dark party|S|16|2|0|6|throne
lamp|Κολόνα του δρόμου|city rain home|N|7|1|0|7|lamp
piano|Γυάλινο πιάνο|light love rain fame|S|22|2|0|7|piano
ring|Στεφάνι φωτιάς|fire party myth dark|S|24|6|5|7|ring
wheel|Μεγάλη περιστρεφόμενη ρόδα|tech stone dark party|R|27|8|30|10|wheel
screen|Οθόνες παλιάς τηλεόρασης|tech funny fame home|T|14|1|0|7|screens
sofa|Παλιός καναπές|home funny folk|N|6|1|0|6|sofa
box|Γυάλινο κουτί|dark tech light|C|23|5|0|9|box
statue|Κεφάλι αγάλματος|myth stone fame|S|21|1|0|7|statue
drum|Τύμπανα σε σειρά|folk party fire myth|P|12|2|15|7|drum
thread|Κόκκινα νήματα|folk myth dark love|P|13|4|10|9|thread
bar|Μπαρ|party city love funny|N|11|2|5|6|bar
trampoline|Κρυφή πλατφόρμα άλματος|party funny light|A|10|8|40|8|tramp
rock|Βράχος που ανοίγει|sea myth stone|S|24|4|0|8|rock
desk|Κινούμενα γραφεία|city funny tech|P|9|3|25|7|desk
horse|Ξύλινο άλογο|myth home funny folk|N|19|2|0|8|horse
#special id|τίτλος|ετικέτες|στοιχείο|κόστος|ρίσκο|δύναμη|στιγμή|σχέδιο
flames|Φωτιές στο τελευταίο ρεφρέν|fire party dark stone|S|18|3|13|trick|flames
rain|Αληθινή βροχή|rain sea city love|S|22|5|14|trick|rain
quick|Αλλαγή κοστουμιού σε ένα δευτερόλεπτο|fame party love light|R|11|5|7|reveal|flash
hold|Μία νότα, δώδεκα δευτερόλεπτα|light love dark home|M|0|5|3|bignote|glow
fly|Ανύψωση με συρματόσχοινα|light myth sea party|R|26|8|14|trick|glow
drone|Σμήνος από drones|tech light city|T|28|5|14|drop|drones
petals|Βροχή από πέταλα|love light home folk|N|8|1|8|none|petals
break|Χορευτικό μέρος πλήρους έντασης|party tech fire folk|I|4|4|6|dancebreak|flash
shadow|Θέατρο σκιών|dark city myth|T|17|3|10|none|shadow
fog|Χαμηλή ομίχλη|sea dark myth stone|M|7|1|8|none|fog
laser|Σχηματισμός λέιζερ|tech dark party|T|20|3|12|drop|laser
black|Συσκότιση πριν το ρεφρέν|dark light love|C|0|3|4|drop|shadow
sparks|Σπίθες από ψηλά|fire party fame light|S|15|2|11|none|sparks
crowd|Το κοινό συμμετέχει|party home funny folk|N|2|5|5|trick|petals
hologram|Δεύτερος εαυτός σε ολόγραμμα|tech fame dark|T|30|5|14|trick|holo
wind|Μηχανή αέρα|fame light sea love|S|3|1|4|none|petals
snow|Χιόνι μόνο πάνω από έναν|light rain love home|N|9|1|8|none|snow
collapse|Το σκηνικό διαλύεται στο φινάλε|stone dark funny fire|S|24|8|14|trick|flash
confetti|Κανόνια με κομφετί|party funny fame|S|7|1|7|none|confetti
silence|Τρία δευτερόλεπτα σιωπής|love dark light home|M|0|6|4|drop|glow
#cam id|τίτλος|ετικέτες|στοιχείο|κόστος|ρίσκο|δύναμη
static|Σταθερά πλάνα|light home stone love|N|0|0|2
eyes|Πολύ κοντινό στο πρόσωπο|love dark light home|C|4|2|10
oner|Μονοπλάνο τριών λεπτών|city home love sea dark|C|17|7|17
crane|Γερανός πάνω από το κοινό|party fame light sea|S|10|1|8
hand|Κάμερα στο χέρι|city dark party rain|R|4|3|8
beat|Κόψιμο πάνω στον ρυθμό|party tech fire funny|C|8|1|10
spider|Κάμερα σε συρματόσχοινο|stone fire party myth|S|13|2|10
dolly|Αργό τράβελινγκ|love sea light rain home|M|7|0|9
mirror|Πλάνο μέσα από καθρέφτη|dark fame love|C|9|4|12
top|Από ψηλά, σαν σχέδιο|folk myth tech party|P|9|1|10
pov|Από τη θέση του χορευτή|party city tech fire|R|11|5|12
tv|Αισθητική ντοκιμαντέρ|funny city fame|N|5|2|9
split|Διαίρεση οθόνης|tech funny fame|T|8|2|9
drone|Drone μέσα στη σκηνή|light sea myth fire|T|16|4|12
selfie|Κάμερα στο χέρι του καλλιτέχνη|funny love city home|R|1|6|9
wide|Γενικό πλάνο σε όλη τη σκηνή|light sea stone folk myth|S|2|0|6
medium|Μεσαίο πλάνο, από τη μέση και πάνω|love home city light|N|2|0|6
follow|Η κάμερα ακολουθεί τον καλλιτέχνη|party city dark fire|R|6|1|8
slowzoom|Αργό ζουμ από μακριά στο πρόσωπο|love dark light rain|M|5|1|8`,EUCT=[["sto","Στοκχόλμη","Nordic",20,"Μεγάλη σκηνή και σκανδιναβικός τύπος."],["rix","Ρίγα","Baltic",13,"Μικρός χώρος, πολύ πιστό κοινό."],["vie","Βιέννη","Central",18,"Κεντρική Ευρώπη και αρκετοί δημοσιογράφοι."],["ams","Άμστερνταμ","West",22,"Το μεγαλύτερο από όλα. Εκεί κρίνονται οι πρώτες εντυπώσεις."],["val","Βαλέτα","Mediterranean",13,"Μεσογειακό κοινό και πολλές συνεντεύξεις."],["beg","Βελιγράδι","Balkans",11,"Ζωντανό κοινό από όλα τα Βαλκάνια."],["waw","Βαρσοβία","East",15,"Μεγάλη αγορά στην ανατολική Ευρώπη."],["tbs","Τιφλίδα","Caucasus",18,"Μικρή διοργάνωση με επιρροή στον Καύκασο."],["syd","Σίδνεϊ","Oceania",45,"Πολύ μακρινό ταξίδι για λίγα αλλά φανατικά μέσα."]],EURG={"Nordic":"Βορράς","Baltic":"Βαλτική","Central":"Κεντρική Ευρώπη","West":"Δύση","Mediterranean":"Μεσόγειος","Balkans":"Βαλκάνια","East":"Ανατολή","Caucasus":"Καύκασος","Oceania":"Ωκεανία"},EUCR=[{"id":"leak","w":"song","t":"Διέρρευσε το τραγούδι","p":"Ένα πρόχειρο ντέμο κυκλοφορεί σε ομάδες fans και σε δύο ιστοσελίδες, εβδομάδες πριν την ανακοίνωση.","o":[{"t":"Βγάλε απόψε την κανονική έκδοση","cost":16,"fx":{"buzz":8,"stress":6},"out":"Η επίσημη έκδοση ανέβηκε το ίδιο βράδυ και κάλυψε τη διαρροή.","risk":[0.3,{"buzz":-3,"production":-3,"stress":6},"Βγήκε βιαστικά, με μίξη που δεν ήταν έτοιμη."]},{"t":"Μην απαντήσεις","cost":0,"fx":{"buzz":-3},"out":"Η συζήτηση έσβησε σε λίγες μέρες, μαζί με μέρος του ενδιαφέροντος."},{"t":"Κάνε το ντέμο μέρος της καμπάνιας","cost":0,"fx":{"buzz":12,"mood":4},"out":"Δείξατε πώς γεννήθηκε το τραγούδι και το κοινό το εκτίμησε.","risk":[0.45,{"buzz":-6,"mood":-10},"Φάνηκε σαν δικαιολογία και ο καλλιτέχνης ενοχλήθηκε."]}]},{"id":"copy","w":"song","t":"Καταγγελία για ομοιότητα","p":"Συνθέτης από το εξωτερικό υποστηρίζει ότι το ρεφρέν μοιάζει με δικό του έργο.","o":[{"t":"Ζήτα γνωμάτευση μουσικολόγου","cost":24,"fx":{"buzz":3},"out":"Η γνωμάτευση δεν βρήκε αντιγραφή. Το θέμα έκλεισε."},{"t":"Άλλαξε τέσσερις νότες","cost":8,"fx":{"hook":-5,"originality":5},"out":"Το ρεφρέν άλλαξε λίγο και το ζήτημα τελείωσε εκεί."},{"t":"Μην απαντήσεις","cost":0,"fx":{"buzz":7},"out":"Η δημοσιότητα έκανε το τραγούδι γνωστό σε άλλες τρεις χώρες.","risk":[0.4,{"buzz":-4,"originality":-9,"trust":-6},"Το θέμα έμεινε ανοιχτό και οι επιτροπές ακούν το ρεφρέν με επιφύλαξη."]}]},{"id":"tattoo","w":"song","t":"Παλιά δήλωση του καλλιτέχνη","p":"Σε συνέντευξη του 2019 είχε μιλήσει υποτιμητικά για τη Eurovision. Το απόσπασμα κυκλοφορεί ξανά.","o":[{"t":"Δημόσια συγγνώμη","cost":0,"fx":{"buzz":2,"mood":-6,"trust":-4},"out":"Ζήτησε συγγνώμη. Δεν του ήταν εύκολο."},{"t":"Συνέντευξη με όλη την ιστορία","cost":10,"fx":{"buzz":10,"mood":5},"out":"Εξήγησε τι άλλαξε από τότε και έπεισε.","risk":[0.25,{"buzz":-2},"Η συνέντευξη κράτησε το θέμα στην επικαιρότητα."]},{"t":"Στήριξέ τον χωρίς σχόλιο","cost":0,"fx":{"buzz":-4,"trust":9,"mood":5},"out":"Μέρος των fans δυσαρεστήθηκε. Ο καλλιτέχνης το εκτίμησε."}]},{"id":"lyric","w":"song","t":"Λέξη με άλλη σημασία","p":"Μια λέξη του ρεφρέν θεωρείται προσβλητική σε άλλη ευρωπαϊκή γλώσσα.","o":[{"t":"Άλλαξε τη λέξη","cost":4,"fx":{"lyrics":3,"buzz":-1},"out":"Η νέα λέξη ταίριαξε καλύτερα."},{"t":"Κράτα την","cost":0,"fx":{"buzz":5,"lyrics":-2},"out":"Εξηγήσατε τη σημασία της και συζητήθηκε αρκετά."},{"t":"Κάνε καμπάνια γύρω από τη λέξη","cost":14,"fx":{"buzz":11,"originality":3,"mood":-4},"out":"Η εξήγηση έγινε θέμα και έφερε νέο κοινό.","risk":[0.35,{"buzz":-5,"mood":-9},"Η καμπάνια θεωρήθηκε προκλητική."]}]},{"id":"radio","w":"song","t":"Το ραδιόφωνο δεν το παίζει","p":"Ο μεγαλύτερος σταθμός της χώρας λέει ότι το τραγούδι δεν ταιριάζει στο πρόγραμμά του.","o":[{"t":"Κάνε ραδιοφωνική έκδοση","cost":18,"fx":{"buzz":7,"production":3},"out":"Η νέα έκδοση μπήκε στη λίστα του σταθμού."},{"t":"Στράφηκε σε μικρότερους σταθμούς","cost":4,"fx":{"buzz":4,"stress":6,"mood":2},"out":"Σαράντα συνεντεύξεις σε δύο εβδομάδες. Απέδωσαν."},{"t":"Μην επιμείνεις","cost":0,"fx":{"buzz":-3,"trust":3},"out":"Το τραγούδι έμεινε εκτός ραδιοφώνου. Ο καλλιτέχνης συμφώνησε με τη στάση σου."}]},{"id":"cold","w":"city","t":"Κρυολόγημα πριν το jury show","p":"Η φωνή έχει βραχνιάσει και οι επιτροπές ψηφίζουν αύριο.","o":[{"t":"Σιωπή για 24 ώρες","cost":0,"fx":{"vocals":-3,"stress":-6,"consistency":-2},"out":"Ξεκούραση, εισπνοές και καμία λέξη ως την πρόβα."},{"t":"Κάλεσε ειδικό φωνίατρο","cost":28,"fx":{"vocals":-1},"out":"Η θεραπεία βοήθησε. Η φωνή επανήλθε σχεδόν πλήρως."},{"t":"Κανονική πρόβα","cost":0,"fx":{"consistency":6,"mood":4},"out":"Η φωνή ζεστάθηκε και σταθεροποιήθηκε.","risk":[0.45,{"vocals":-7,"mood":-6},"Η πρόβα επιβάρυνε τη φωνή."]}]},{"id":"customs","w":"city","t":"Το σκηνικό έμεινε στο τελωνείο","p":"Λείπει ένα έγγραφο και η πρόβα είναι σε δύο μέρες.","o":[{"t":"Πλήρωσε εκτελωνιστή","cost":32,"fx":{},"out":"Το σκηνικό έφτασε την παραμονή της πρόβας."},{"t":"Κατασκεύασε απλούστερη εκδοχή εδώ","cost":14,"fx":{"effects":-5,"concept":-2},"out":"Λειτουργεί, αλλά φαίνεται η διαφορά στα κοντινά."},{"t":"Βγείτε χωρίς αυτό","cost":0,"fx":{"effects":-10,"concept":-6,"stress":7},"out":"Η εμφάνιση άλλαξε σε μία νύχτα και έχασε μέρος της ιδέας."}]},{"id":"fight","w":"stage","t":"Διαφωνία στη δημιουργική ομάδα","p":"Ο creative director θέλει λιγότερη κίνηση. Ο χορογράφος θεωρεί ότι έτσι χάνεται η ένταση.","o":[{"t":"Στήριξε τη σκηνοθεσία","cost":0,"fx":{"concept":4,"choreo":-7},"out":"Λιγότερα βήματα και πιο καθαρή εικόνα."},{"t":"Στήριξε τη χορογραφία","cost":0,"fx":{"choreo":9,"concept":-3},"out":"Η κίνηση έμεινε και έγινε το κέντρο της εμφάνισης."},{"t":"Κάλεσέ τους σε κοινή συνάντηση","cost":12,"fx":{"concept":2,"choreo":3,"mood":3},"out":"Βρήκαν κοινή λύση, σκηνή προς σκηνή.","risk":[0.3,{"concept":-2,"choreo":-2,"mood":-3},"Η συνάντηση όξυνε τη διαφωνία."]}]},{"id":"dancer","w":"stage","t":"Τραυματισμός χορευτή","p":"Διάστρεμμα στην πρόβα. Δεν μπορεί να χορέψει για δύο εβδομάδες.","o":[{"t":"Φέρε έμπειρο αντικαταστάτη","cost":22,"fx":{"choreo":1},"out":"Έμαθε τη χορογραφία σε μία μέρα."},{"t":"Βάλε μέλος της ομάδας στη θέση του","cost":2,"fx":{"choreo":-8,"mood":5},"out":"Έδωσε ό,τι μπορούσε και η ομάδα τον στήριξε."},{"t":"Ένας λιγότερος, νέα χορογραφία","cost":0,"fx":{"choreo":-6,"concept":3,"stress":5},"out":"Η σκηνή άδειασε λίγο και η ιδέα φάνηκε πιο καθαρά."}]},{"id":"dress","w":"stage","t":"Πρόβλημα στο κοστούμι","p":"Στην τελική πρόβα το ρούχο δεν εφαρμόζει και η ραφή δεν αντέχει την κίνηση.","o":[{"t":"Ράψε το από την αρχή","cost":24,"fx":{"costume":3},"out":"Το δεύτερο βγήκε καλύτερο από το πρώτο."},{"t":"Πρόχειρη επιδιόρθωση","cost":0,"fx":{"costume":-3,"stress":6},"out":"Κράτησε ως το τέλος.","risk":[0.3,{"costume":-10,"mood":-6},"Η ραφή άνοιξε στη μέση της πρόβας."]},{"t":"Προσωπικό ρούχο του καλλιτέχνη","cost":0,"fx":{"costume":-6,"mood":8,"presence":3},"out":"Λιγότερο εντυπωσιακό, αλλά ένιωσε άνετα."}]},{"id":"exes","w":"stage","t":"Δηλώσεις πρώην συντρόφου","p":"Σε τηλεοπτική συνέντευξη υποστηρίζει ότι το τραγούδι μιλά για τη σχέση τους.","o":[{"t":"Άσε τον καλλιτέχνη να απαντήσει","cost":0,"fx":{"buzz":10,"stress":9},"out":"Απάντησε με αξιοπρέπεια και κέρδισε το κοινό.","risk":[0.35,{"buzz":4,"stress":16,"mood":-8},"Η απάντηση άνοιξε νέο κύκλο δηλώσεων."]},{"t":"Καμία δήλωση","cost":0,"fx":{"buzz":-1,"trust":5},"out":"Το θέμα έκλεισε χωρίς συνέχεια."},{"t":"Δύο μέρες εκτός πόλης","cost":10,"fx":{"stress":-12,"mood":6,"choreo":-2},"out":"Γύρισε πιο ήρεμος, με δύο χαμένες πρόβες."}]},{"id":"song2","w":"stage","t":"Άλλη χώρα με παρόμοια ιδέα","p":"Η πρώτη πρόβα μιας άλλης αποστολής έχει πολλά κοινά στοιχεία με τη δική σας σκηνή.","o":[{"t":"Άλλαξε βασική λεπτομέρεια","cost":18,"fx":{"originality":3,"concept":2},"out":"Η εμφάνιση απέκτησε δική της ταυτότητα."},{"t":"Απλοποίησέ το","cost":0,"fx":{"effects":-5,"concept":5},"out":"Η πιο λιτή εκδοχή λειτούργησε καλύτερα."},{"t":"Μίλησε δημόσια για το θέμα","cost":0,"fx":{"buzz":6,"concept":-3},"out":"Ακούστηκε η δική σας πλευρά, αλλά η σύγκριση έμεινε."}]},{"id":"hotel","w":"city","t":"Θόρυβος στο ξενοδοχείο","p":"Εκδήλωση ως το πρωί, ακριβώς κάτω από το δωμάτιο του καλλιτέχνη.","o":[{"t":"Άλλαξε ξενοδοχείο","cost":18,"fx":{"stress":-6,"mood":4},"out":"Ήσυχο δωμάτιο και κανονικός ύπνος."},{"t":"Μείνετε εκεί","cost":0,"fx":{"stress":8,"consistency":-3},"out":"Κοιμήθηκε λίγο και φάνηκε στην πρόβα."},{"t":"Πήγαινε στην εκδήλωση να τραγουδήσει","cost":0,"fx":{"buzz":7,"mood":9,"consistency":-3},"out":"Τραγούδησε ένα κομμάτι και το βίντεο έγινε θέμα.","risk":[0.3,{"vocals":-6,"mood":4,"buzz":7},"Τραγούδησε παραπάνω απ’ όσο έπρεπε και κούρασε τη φωνή."]}]},{"id":"press","w":"city","t":"Δύσκολη συνέντευξη","p":"Στο press centre οι ερωτήσεις ήταν στα αγγλικά και οι απαντήσεις βγήκαν αμήχανες.","o":[{"t":"Κάνε το απόσπασμα μέρος της καμπάνιας","cost":8,"fx":{"buzz":7,"stress":4},"out":"Το κοινό το βρήκε αυθεντικό."},{"t":"Εντατική προετοιμασία","cost":6,"fx":{"buzz":1,"stress":5},"out":"Οι επόμενες συνεντεύξεις ήταν σωστές και σύντομες."},{"t":"Μόνο στη γλώσσα του, με διερμηνέα","cost":0,"fx":{"mood":6,"trust":4,"buzz":-2},"out":"Μίλησε άνετα και με περισσότερη ουσία."}]},{"id":"mic","w":"city","t":"Τεχνικό πρόβλημα στην πρόβα","p":"Το μικρόφωνο έκοβε σε όλο το πρώτο κουπλέ.","o":[{"t":"Ζήτησε επίσημα δεύτερη πρόβα","cost":0,"fx":{"consistency":4,"stress":4},"out":"Εγκρίθηκε, νωρίς το πρωί.","risk":[0.35,{"stress":9,"mood":-4},"Το αίτημα απορρίφθηκε."]},{"t":"Φέρε δικό σου ηχολήπτη","cost":20,"fx":{"consistency":6},"out":"Έλεγξε όλη την αλυσίδα του ήχου και βρήκε το πρόβλημα."},{"t":"Συνέχισε κανονικά","cost":0,"fx":{"mood":5,"buzz":4,"consistency":-5},"out":"Ο καλλιτέχνης το αντιμετώπισε ψύχραιμα και οι παρόντες χειροκρότησαν."}]}],EUPR=[{"id":"dizzy","t":"Χάνει τον προσανατολισμό στις στροφές","k":"choreo","d":2,"c":16,"hit":{"choreo":-6,"stress":6}},{"id":"breath","t":"Τελειώνει η ανάσα πριν το ρεφρέν","k":"vocals","d":2,"c":14,"hit":{"vocals":-5}},{"id":"cue","t":"Κοιτάζει λάθος κάμερα","k":"camera","d":1,"c":10,"hit":{"camera":-7}},{"id":"floor","t":"Το δάπεδο γλιστράει","k":"consistency","d":1,"c":12,"hit":{"consistency":-7,"stress":5}},{"id":"heavy","t":"Το σκηνικό αργεί να στηθεί","k":"concept","d":1,"c":24,"hit":{"concept":-5,"effects":-4}},{"id":"shoes","t":"Τα παπούτσια δεν ταιριάζουν στη χορογραφία","k":"costume","d":1,"c":6,"hit":{"costume":-5,"choreo":-3}},{"id":"timing","t":"Το εφέ μπαίνει καθυστερημένα","k":"effects","d":2,"c":18,"hit":{"effects":-7}},{"id":"words","t":"Μπερδεύει το δεύτερο κουπλέ","k":"lyrics","d":1,"c":8,"hit":{"consistency":-5,"lyrics":-4,"stress":4}},{"id":"neigh","t":"Ένταση και κούραση στην ομάδα","k":"mood","d":1,"c":10,"hit":{"mood":-6,"stress":6}}],EUCITY=`gr|Αθήνα|στην Αθήνα
gr|Θεσσαλονίκη|στη Θεσσαλονίκη
gr|Πάτρα|στην Πάτρα
gr|Ηράκλειο|στο Ηράκλειο
cy|Λεμεσός|στη Λεμεσό
cy|Λευκωσία|στη Λευκωσία
al|Τίρανα|στα Τίρανα
al|Δυρράχιο|στο Δυρράχιο
ad|Ανδόρα λα Βέλια|στην Ανδόρα λα Βέλια
am|Ερεβάν|στο Ερεβάν
am|Γκιουμρί|στο Γκιουμρί
au|Σίδνεϊ|στο Σίδνεϊ
au|Μελβούρνη|στη Μελβούρνη
au|Περθ|στο Περθ
au|Μπρίσμπαν|στο Μπρίσμπαν
at|Βιέννη|στη Βιέννη
at|Γκρατς|στο Γκρατς
at|Ίνσμπρουκ|στο Ίνσμπρουκ
at|Λιντς|στο Λιντς
az|Μπακού|στο Μπακού
az|Γκάντζα|στην Γκάντζα
be|Αμβέρσα|στην Αμβέρσα
be|Βρυξέλλες|στις Βρυξέλλες
be|Χασέλτ|στο Χασέλτ
be|Γάνδη|στη Γάνδη
ba|Σεράγεβο|στο Σεράγεβο
ba|Μπάνια Λούκα|στην Μπάνια Λούκα
bg|Σόφια|στη Σόφια
bg|Μπουργκάς|στο Μπουργκάς
bg|Βάρνα|στη Βάρνα
bg|Φιλιππούπολη|στη Φιλιππούπολη
ca|Τορόντο|στο Τορόντο
ca|Μόντρεαλ|στο Μόντρεαλ
ca|Βανκούβερ|στο Βανκούβερ
ca|Κεμπέκ|στο Κεμπέκ
hr|Ζάγκρεμπ|στο Ζάγκρεμπ
hr|Σπλιτ|στο Σπλιτ
hr|Ζαντάρ|στο Ζαντάρ
cz|Πράγα|στην Πράγα
cz|Οστράβα|στην Οστράβα
cz|Μπρνο|στο Μπρνο
dk|Κοπεγχάγη|στην Κοπεγχάγη
dk|Χέρνινγκ|στο Χέρνινγκ
dk|Ώρχους|στο Ώρχους
ee|Ταλίν|στο Ταλίν
ee|Τάρτου|στο Τάρτου
fi|Ελσίνκι|στο Ελσίνκι
fi|Τάμπερε|στο Τάμπερε
fi|Τουρκού|στο Τουρκού
fr|Παρίσι|στο Παρίσι
fr|Λιλ|στη Λιλ
fr|Λυών|στη Λυών
fr|Νίκαια|στη Νίκαια
fr|Μασσαλία|στη Μασσαλία
ge|Τιφλίδα|στην Τιφλίδα
ge|Μπατούμι|στο Μπατούμι
de|Βερολίνο|στο Βερολίνο
de|Αμβούργο|στο Αμβούργο
de|Κολωνία|στην Κολωνία
de|Μόναχο|στο Μόναχο
de|Ντίσελντορφ|στο Ντίσελντορφ
de|Ανόβερο|στο Ανόβερο
hu|Βουδαπέστη|στη Βουδαπέστη
hu|Ντέμπρετσεν|στο Ντέμπρετσεν
is|Ρέικιαβικ|στο Ρέικιαβικ
is|Ακουρέιρι|στο Ακουρέιρι
ie|Δουβλίνο|στο Δουβλίνο
ie|Κορκ|στο Κορκ
ie|Λίμερικ|στο Λίμερικ
il|Τελ Αβίβ|στο Τελ Αβίβ
il|Χάιφα|στη Χάιφα
it|Μιλάνο|στο Μιλάνο
it|Τορίνο|στο Τορίνο
it|Ρώμη|στη Ρώμη
it|Μπολόνια|στην Μπολόνια
it|Μπάρι|στο Μπάρι
lv|Ρίγα|στη Ρίγα
lv|Λιεπάγια|στη Λιεπάγια
lt|Βίλνιους|στο Βίλνιους
lt|Κάουνας|στο Κάουνας
lt|Κλάιπεντα|στην Κλάιπεντα
lu|Λουξεμβούργο|στο Λουξεμβούργο
lu|Ες-συρ-Αλζέτ|στο Ες-συρ-Αλζέτ
mt|Βαλέτα|στη Βαλέτα
md|Κισινάου|στο Κισινάου
mc|Μόντε Κάρλο|στο Μόντε Κάρλο
me|Ποντγκόριτσα|στην Ποντγκόριτσα
me|Μπούντβα|στην Μπούντβα
ma|Καζαμπλάνκα|στην Καζαμπλάνκα
ma|Μαρακές|στο Μαρακές
ma|Ταγγέρη|στην Ταγγέρη
nl|Ρότερνταμ|στο Ρότερνταμ
nl|Άμστερνταμ|στο Άμστερνταμ
nl|Μάαστριχτ|στο Μάαστριχτ
nl|Άρνεμ|στο Άρνεμ
mk|Σκόπια|στα Σκόπια
mk|Οχρίδα|στην Οχρίδα
no|Όσλο|στο Όσλο
no|Στάβανγκερ|στο Στάβανγκερ
no|Τρόντχαϊμ|στο Τρόντχαϊμ
no|Μπέργκεν|στο Μπέργκεν
pl|Βαρσοβία|στη Βαρσοβία
pl|Κρακοβία|στην Κρακοβία
pl|Γκντανσκ|στο Γκντανσκ
pl|Λοτζ|στο Λοτζ
pl|Κατοβίτσε|στο Κατοβίτσε
pt|Λισαβόνα|στη Λισαβόνα
pt|Πόρτο|στο Πόρτο
pt|Μπράγκα|στην Μπράγκα
ro|Βουκουρέστι|στο Βουκουρέστι
ro|Κλουζ|στο Κλουζ
ro|Κωνστάντζα|στην Κωνστάντζα
sm|Σεραβάλε|στο Σεραβάλε
rs|Βελιγράδι|στο Βελιγράδι
rs|Νόβι Σαντ|στο Νόβι Σαντ
rs|Νις|στη Νις
sk|Μπρατισλάβα|στην Μπρατισλάβα
sk|Κόσιτσε|στο Κόσιτσε
si|Λιουμπλιάνα|στη Λιουμπλιάνα
si|Μάριμπορ|στο Μάριμπορ
es|Μαδρίτη|στη Μαδρίτη
es|Βαρκελώνη|στη Βαρκελώνη
es|Βαλένθια|στη Βαλένθια
es|Σεβίλλη|στη Σεβίλλη
es|Μπιλμπάο|στο Μπιλμπάο
se|Στοκχόλμη|στη Στοκχόλμη
se|Μάλμε|στο Μάλμε
se|Γκέτεμποργκ|στο Γκέτεμποργκ
se|Λίνσεπινγκ|στο Λίνσεπινγκ
ch|Ζυρίχη|στη Ζυρίχη
ch|Γενεύη|στη Γενεύη
ch|Βασιλεία|στη Βασιλεία
ch|Λωζάνη|στη Λωζάνη
tr|Κωνσταντινούπολη|στην Κωνσταντινούπολη
tr|Άγκυρα|στην Άγκυρα
tr|Σμύρνη|στη Σμύρνη
ua|Κίεβο|στο Κίεβο
ua|Λβιβ|στο Λβιβ
gb|Λονδίνο|στο Λονδίνο
gb|Λίβερπουλ|στο Λίβερπουλ
gb|Μάντσεστερ|στο Μάντσεστερ
gb|Γλασκώβη|στη Γλασκώβη
gb|Μπέρμιγχαμ|στο Μπέρμιγχαμ
gb|Κάρντιφ|στο Κάρντιφ
gr|Πειραιάς|στον Πειραιά`;
