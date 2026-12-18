// APPROXIMATE data for teaching. Polygons are rough [lon,lat] areas, NOT exact borders. Verify against curriculum/atlases before exam use.
const ENT=[
{id:'saka',en:'Saka tribes',kk:'Сақ тайпалары',s:-700,e:-200,type:'tribe',c:'#B49A7C',ev:'archaeology + Greek/Persian sources',p:[[50,45],[55,52],[75,52],[80,45],[75,38],[65,38],[55,40]]},
{id:'wusun',en:'Wusun',kk:'Үйсіндер',s:-160,e:400,type:'tribe',c:'#8a7a63',ev:'Chinese sources (Han) + archaeology',p:[[75,46],[82,46],[85,42],[78,41],[74,43]]},
{id:'kangju',en:'Kangju',kk:'Қаңлылар',s:-160,e:400,type:'tribe',c:'#a08c70',ev:'Chinese sources + archaeology',p:[[60,44],[70,46],[72,40],[66,38],[60,40]]},
{id:'wtk',en:'Western Turkic Khaganate',kk:'Батыс Түрік қағанаты',s:603,e:659,type:'state',c:'#7d8b99',ev:'Chinese & Turkic sources; extent approximate',p:[[50,50],[80,50],[90,42],[75,35],[62,36],[52,42]]},
{id:'mongol',en:'Mongol Empire (c. peak)',kk:'Монғол империясы (шарықтау)',s:1206,e:1368,type:'state',c:'#c9b79c',ev:'Many sources; borders vary by decade; successor khanates after 1260s',p:[[20,45],[40,60],[100,60],[135,50],[125,25],[100,22],[70,30],[45,32],[30,40]]},
{id:'gh',en:'Golden Horde (Ulus of Jochi)',kk:'Алтын Орда',s:1240,e:1502,type:'state',c:'#B49A7C',ev:'Russian, Arabic, Persian sources; frontiers fluid',p:[[25,48],[40,55],[60,55],[75,52],[70,42],[55,42],[48,42],[40,45],[30,45]]},
{id:'dz',en:'Dzungar Khanate',kk:'Жоңғар хандығы',s:1635,e:1758,type:'state',c:'#6f6f6f',ev:'Qing, Russian and Kazakh sources; extent varied',p:[[78,50],[95,50],[95,40],[78,38]]},
{id:'kz',en:'Kazakh Khanate',kk:'Қазақ хандығы',s:1465,e:1847,type:'state',c:'#8c6d46',ev:'Traditional founding date 1465 (Kerei & Janibek); later fragmented into zhuzes',p:[[50,52],[60,55],[75,55],[80,50],[80,43],[70,41],[62,43],[55,44],[50,46]]}];
const KHANS=[
{id:'kerei',en:'Kerei & Janibek',kk:'Керей және Жәнібек',d:'c. 1465',note:'Traditionally credited with founding the Kazakh Khanate; exact dates uncertain.'},
{id:'kasym',en:'Kasym Khan',kk:'Қасым хан',d:'1511–1518',note:'Expanded the Khanate; associated with the code "Qasqa Zhol" (tradition; text not preserved in full).'},
{id:'haq',en:'Haqnazar Khan',kk:'Haқназар хан',d:'1538–1580',note:'Reunified much of the Khanate after fragmentation (approximate dates).'},
{id:'esim',en:'Esim Khan',kk:'Есім хан',d:'c. 1598–1628',note:'Ruled in Turkestan; dates approximate.'},
{id:'tauke',en:'Tauke Khan',kk:'Тәуке хан',d:'c. 1680–1718',note:'Associated with "Jeti Jargy" legal code (tradition/scholarly debate on its form).'},
{id:'abylai',en:'Abylai Khan',kk:'Абылай хан',d:'1771–1781',note:'Prominent leader from the 1740s; officially khan from 1771.'}];
const Q=[
{en:'When is the Kazakh Khanate traditionally said to have been founded?',kk:'Қазақ хандығы дәстүр бойынша қай жылы құрылды?',o:['1465','1206','1502','1847'],a:0,x:'Traditional date 1465 (Kerei and Janibek).',g:8},
{en:'Which state succeeded the Western Turkic Khaganate period before the Golden Horde era?',kk:'Алтын Орда дәуіріне дейін қай кезең болды?',o:['Mongol Empire came after','Kazakh Khanate came before','Dzungar Khanate came before','Soviet period came before'],a:0,x:'Order: Turkic khaganates → Mongol Empire (1206) → Golden Horde.',g:7},
{en:'Which Kazakh ruler is linked with the "Jeti Jargy" code?',kk:'«Жеті жарғы» кімнің есімімен байланысты?',o:['Tauke Khan','Kasym Khan','Abylai Khan','Esim Khan'],a:0,x:'Tauke Khan (c. 1680–1718).',g:8},
{en:'The Golden Horde existed roughly until…',kk:'Алтын Орда шамамен қашанға дейін өмір сүрді?',o:['1502','1206','1750','1465'],a:0,x:'Its remnants ended c. 1502.',g:8},
{en:'Which tribes lived in the Ili/Zhetysu area in antiquity?',kk:'Ежелгі Жетісуда кімдер өмір сүрді?',o:['Wusun','Golden Horde','Dzungars (1700s)','Karakhanids only'],a:0,x:'Wusun (from c. 2nd c. BCE, per Chinese sources).',g:6},
{en:'Which came first: Saka tribes or Mongol Empire?',kk:'Қайсысы бұрын: сақтар немесе Монғол империясы?',o:['Saka tribes','Mongol Empire','Same time','Unknown'],a:0,x:'Saka: first millennium BCE; Mongol Empire: 1206.',g:6}];
