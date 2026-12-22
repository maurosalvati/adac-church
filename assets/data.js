/* ADAC Church · dados do site
   Tudo aqui é DADO DE EXEMPLO até a igreja enviar os dados reais.
   Para trocar: substitua as listas abaixo (células, líderes, ministérios, serviços, eventos, posts). */
(function(){
const A=window.ADAC=window.ADAC||{};
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

/* ---------- bairros e células ---------- */
const coast=x=>470-.36*x+20*Math.sin(x/72)+8*Math.sin(x/23);
const B=["Porto Novo","Perequê-Mirim","Golfinhos","Morro do Algodão","Pontal Santa Marina","Jardim Primavera","Barranco Alto","Travessão","Casa Branca","Ipiranga","Jaraguazinho","Rio do Ouro","Indaiá","Centro","Sumaré","Jardim Britânia","Martim de Sá","Prainha","Poiares","Tinga","Jetuba","Massaguaçu","Cocanha","Tabatinga"];
const bairros=B.map((n,i)=>{const x=50+i*(900/23);const deep=[3,7,10,11].includes(i)?150:40+rnd()*70;return{n,x,y:coast(x)-deep}});
const NAMES=["Shalom","Betel","Emanuel","Maranata","Sião","Hebrom","Canaã","Elim","Moriá","Peniel","Ebenézer","Jordão","Ágape","Getsêmani","Filadélfia","Belém","Galileia","Siloé","Esperança","Graça","Renovo","Aliança","Refúgio","Fonte","Rocha","Videira","Semear","Colheita","Luz","Caminho"];
const FN=["Ana","Marcos","Juliana","Rafael","Patrícia","Lucas","Camila","Thiago","Fernanda","Bruno","Aline","Diego","Priscila","Mateus","Larissa","Gustavo","Débora","Felipe","Raquel","André","Sabrina","Rodrigo","Tatiane","Eduardo","Bianca","Vinícius","Letícia","Samuel","Natália","Caio"];
const LN=["Silva","Santos","Oliveira","Souza","Lima","Pereira","Costa","Almeida","Ferreira","Ribeiro","Carvalho","Gomes","Martins","Rocha","Barbosa","Moreira"];
const PK=["jovens","casais","adultos","mulheres","homens","adol","fam"];
const W=[4,6,6,9,5,10,8,6,7,9,8,6,16,18,14,8,12,9,8,9,8,14,6,8];const WS=W.reduce((a,b)=>a+b);
const TOTAL=246;
const cells=[];
bairros.forEach((b,bi)=>{const k=Math.round(W[bi]/WS*TOTAL);for(let j=0;j<k&&cells.length<TOTAL;j++){let x,y,t=0;do{x=b.x+(rnd()-.5)*64;y=b.y+(rnd()-.5)*64;t++}while(y>coast(x)-10&&t<20);
 const a=Math.floor(rnd()*FN.length);
 cells.push({id:cells.length,name:NAMES[Math.floor(rnd()*NAMES.length)],b:b.n,bi,x,y,d:Math.floor(rnd()*5),h:["19h30","20h"][Math.floor(rnd()*2)],p:PK[Math.floor(rnd()*PK.length)],l1:FN[a],l2:FN[(a+1+Math.floor(rnd()*18))%FN.length]})}});
while(cells.length<TOTAL){const c={...cells[cells.length%40]};c.id=cells.length;c.x+=6;cells.push(c)}
cells.forEach(c=>c.code="C"+String(c.id+1).padStart(3,"0"));

/* ---------- liderança (exemplo, exceto o Pastor Presidente) ---------- */
const nm=()=>FN[Math.floor(rnd()*FN.length)]+" "+LN[Math.floor(rnd()*LN.length)];
const pastors=[
 {n:"Ronaldo Natalino",r:"pres"},
 {n:"Naira Brito Gomez",r:"pastora"},
 {n:"Gilmar Pedrozo",r:"pastor"},
 {n:"Marcos Barbosa",r:"pastor"},
 {n:"Giselle",r:"pastora"}];
const REGIONS=["norte","centro","sul"];
const regOf=bi=>bi<8?"sul":bi<16?"centro":"norte";
const coords=[];for(let i=0;i<9;i++)coords.push({n:nm(),reg:REGIONS[i%3],area:["jovens","casais","adultos","mulheres","homens","adol","fam","jovens","adultos"][i]});
const sups=[];for(let i=0;i<27;i++){const bi=Math.floor(i*24/27);sups.push({n:nm(),b:B[bi],reg:regOf(bi),coord:coords[Math.floor(i/3)].n})}

/* ---------- ministérios ---------- */
const ministries=["idearte","louvor","influence","midia","freedom","danca","decoracao","limpeza","store"].map((k,i)=>({k,lead:nm(),i}));

/* ---------- Rede Servir ---------- */
const SVC=[["casa","eletricista"],["casa","encanador"],["casa","pintor"],["casa","marceneiro"],["casa","diarista"],["beleza","cabeleireira"],["beleza","manicure"],["beleza","barbeiro"],["comida","confeitaria"],["comida","salgados"],["comida","marmitas"],["aulas","ingles"],["aulas","violao"],["aulas","reforco"],["saude","nutricionista"],["saude","fisioterapeuta"],["saude","psicologa"],["tec","informatica"],["tec","design"],["tec","sites"],["transp","fretes"],["transp","motorista"],["eventos","fotografia"],["eventos","decoracao"],["prof","contabilidade"],["prof","advocacia"],["prof","corretor"],["eventos","som"],["casa","jardinagem"],["beleza","maquiagem"]];
const services=SVC.map((s,i)=>{const c=cells[Math.floor(rnd()*TOTAL)];return{id:i,n:FN[Math.floor(rnd()*FN.length)]+" "+LN[Math.floor(rnd()*LN.length)][0]+".",cat:s[0],job:s[1],b:c.b,cell:c.name,since:2008+Math.floor(rnd()*18)}});

/* ---------- agenda: eventos (exemplo) ---------- */
const events=[
 {d:"2026-12-05",h:"19h30",k:"casais",t:"enc"},
 {d:"2026-12-06",h:"18h50",k:"culto",t:"ceia"},
 {d:"2026-12-12",h:"09h",k:"lideres",t:"trein"},
 {d:"2026-12-20",h:"18h50",k:"culto",t:"cantata"},
 {d:"2026-12-24",h:"20h",k:"culto",t:"natal"},
 {d:"2026-12-31",h:"22h",k:"culto",t:"virada"},
 {d:"2027-01-16",h:"19h",k:"jovens",t:"conf",end:"2027-01-17"},
 {d:"2027-01-24",h:"09h",k:"culto",t:"batismo"},
 {d:"2027-02-06",h:"08h",k:"social",t:"acao"}];
const week=[{day:6,h:"09h",t:"oracao"},{day:6,h:"18h50",t:"culto"},{day:2,h:"19h30",t:"lideres"},{days:[0,1,3,4,5],h:"19h30 · 20h",t:"celulas"}];

/* ---------- blog (exemplo) ---------- */
const posts=[
 {slug:"o-que-acontece-numa-noite-de-celula",cat:"vida",d:"2026-11-26",m:6,feat:1,href:"artigo.html"},
 {slug:"tres-anos-de-portas-abertas-no-indaia",cat:"historias",d:"2026-11-19",m:4},
 {slug:"como-convidar-alguem-sem-constranger",cat:"vida",d:"2026-11-12",m:5},
 {slug:"a-semana-de-oracao-em-numeros",cat:"igreja",d:"2026-11-05",m:3},
 {slug:"rede-servir-o-primeiro-mes",cat:"igreja",d:"2026-10-29",m:4},
 {slug:"estudo-atos-2-42",cat:"estudos",d:"2026-10-22",m:8},
 {slug:"de-visitante-a-lider",cat:"historias",d:"2026-10-15",m:7}];

A.data={B,bairros,cells,PK,pastors,coords,sups,regOf,REGIONS,ministries,services,events,week,posts,TOTAL};

/* ---------- textos dos dados, por idioma ---------- */
A.L={
pt:{days:["Seg","Ter","Qui","Sex","Sáb"],daysL:["Segunda","Terça","Quinta","Sexta","Sábado"],wk:["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"],all:"Todos os dias",allp:"Todos os públicos",allb:"Todos os bairros",
 pubs:{jovens:"Jovens",casais:"Casais",adultos:"Adultos",mulheres:"Mulheres",homens:"Homens",adol:"Adolescentes",fam:"Famílias"},
 n:n=>n+(n===1?" célula":" células"),join:"Quero participar",lead:"Líderes",and:" e ",empty:"Nenhuma célula com esses filtros. Tente outro bairro ou dia.",more:n=>"Ver todas as "+n,
 roles:{pres:"Pastor Presidente",pastor:"Pastor",pastora:"Pastora"},regs:{norte:"Região Norte",centro:"Região Centro",sul:"Região Sul"},
 coord:"Coordenador(a)",sup:"Supervisor(a)",of:"de",cellsOf:n=>n+" células",
 min:{idearte:["IDEARTE","Artes visuais a serviço da igreja: ilustração, design e arte para cultos, eventos e redes."],louvor:["Louvor","Conduz a igreja em adoração nos cultos e eventos. Músicos, vocal e técnica."],influence:["INFLUENCE","Eventos de evangelismo que levam a igreja para fora das quatro paredes e alcançam a cidade."],midia:["Mídia","Todo o audiovisual dentro da igreja: som, projeção, transmissão, fotografia e vídeo."],freedom:["FREEDOM","Gravações e teatro: vídeos e peças que contam a mensagem de um jeito criativo."],danca:["Dança","Dança a serviço da adoração nos cultos e eventos especiais."],decoracao:["Decoração","Prepara os ambientes dos cultos e eventos para receber cada pessoa com cuidado."],limpeza:["Limpeza","Mantém a casa limpa e pronta para receber a igreja e quem chega pela primeira vez."],store:["ADAC Store","A loja da igreja, com os produtos da ADAC."]},
 leads:"Liderança",when:"Quando serve",serve:"Quero servir",
 cats:{casa:"Casa e reformas",beleza:"Beleza",comida:"Alimentação",aulas:"Aulas",saude:"Saúde",tec:"Tecnologia",transp:"Transporte",eventos:"Eventos",prof:"Profissionais"},allc:"Tudo",
 jobs:{eletricista:"Eletricista",encanador:"Encanador",pintor:"Pintura",marceneiro:"Marcenaria",diarista:"Diarista",cabeleireira:"Cabeleireira",manicure:"Manicure",barbeiro:"Barbeiro",confeitaria:"Bolos e doces",salgados:"Salgados para festa",marmitas:"Marmitas",ingles:"Aulas de inglês",violao:"Aulas de violão",reforco:"Reforço escolar",nutricionista:"Nutricionista",fisioterapeuta:"Fisioterapia",psicologa:"Psicologia",informatica:"Conserto de computador",design:"Design gráfico",sites:"Sites e sistemas",fretes:"Fretes e mudanças",motorista:"Motorista",fotografia:"Fotografia",decoracao:"Decoração de festas",contabilidade:"Contabilidade",advocacia:"Advocacia",corretor:"Imóveis",som:"Som e iluminação",jardinagem:"Jardinagem",maquiagem:"Maquiagem"},
 cellL:"Célula",member:y=>"Na ADAC desde "+y,contact:"Pedir contato",nores:"Ninguém com esse serviço ainda. Que tal ser o primeiro?",
 ev:{enc:["Encontro de Casais","Uma noite para investir no casamento, com jantar e palavra."],ceia:["Culto de Santa Ceia","Primeiro domingo do mês, a igreja reunida à mesa do Senhor."],trein:["Treinamento de Líderes","Para líderes, supervisores e quem está se preparando para liderar."],cantata:["Cantata de Natal","Louvor, artes e a história do nascimento de Jesus. Traga a família."],natal:["Culto de Natal","Celebração de Natal com toda a igreja."],virada:["Culto da Virada","Entramos em 2027 em oração e adoração."],conf:["Conferência de Jovens","Dois dias de culto, ministração e comunhão para jovens."],batismo:["Batismo","Celebração de quem decidiu seguir Jesus. Inscrições pela sua célula."],acao:["Ação Social","Distribuição de alimentos e atendimento em bairros da cidade."]},
 evk:{casais:"Casais",culto:"Culto",lideres:"Liderança",jovens:"Jovens",social:"Ação social"},
 wt:{oracao:"Oração",culto:"Culto de celebração",lideres:"Culto de Líderes",celulas:"Células nas casas"},wdays:"Seg, Ter, Qui, Sex e Sáb",
 pc:{vida:"Vida em célula",historias:"Histórias",igreja:"Igreja",estudos:"Estudos"},
 pt:{"o-que-acontece-numa-noite-de-celula":["O que acontece numa noite de célula","Da campainha à oração final: um passo a passo para quem nunca foi."],"tres-anos-de-portas-abertas-no-indaia":["Três anos de portas abertas no Indaiá","A célula que começou com quatro pessoas e hoje já se multiplicou duas vezes."],"como-convidar-alguem-sem-constranger":["Como convidar alguém sem constranger","Cinco ideias simples para fazer o convite parecer o que ele é: um gesto de amizade."],"a-semana-de-oracao-em-numeros":["A semana de oração em números","Sete noites, dezenas de células e muitos pedidos respondidos."],"rede-servir-o-primeiro-mes":["Rede Servir: o primeiro mês","O que aprendemos quando os irmãos começaram a contratar uns aos outros."],"estudo-atos-2-42":["Estudo: Atos 2:42","Perseveravam na doutrina, na comunhão, no partir do pão e nas orações."],"de-visitante-a-lider":["De visitante a líder","A história de quem chegou sem conhecer ninguém e hoje abre a própria casa."]},
 min_read:m=>m+" min de leitura",read:"Ler artigo",
 sample:"Dados de exemplo",demo:"Demonstração: o envio ainda não está ligado, mas é aqui que a mensagem chegará à equipe."},
es:{days:["Lun","Mar","Jue","Vie","Sáb"],daysL:["Lunes","Martes","Jueves","Viernes","Sábado"],wk:["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"],all:"Todos los días",allp:"Todos los públicos",allb:"Todos los barrios",
 pubs:{jovens:"Jóvenes",casais:"Parejas",adultos:"Adultos",mulheres:"Mujeres",homens:"Hombres",adol:"Adolescentes",fam:"Familias"},
 n:n=>n+(n===1?" célula":" células"),join:"Quiero participar",lead:"Líderes",and:" y ",empty:"Ninguna célula con esos filtros. Prueba otro barrio o día.",more:n=>"Ver las "+n,
 roles:{pres:"Pastor Presidente",pastor:"Pastor",pastora:"Pastora"},regs:{norte:"Región Norte",centro:"Región Centro",sul:"Región Sur"},
 coord:"Coordinador(a)",sup:"Supervisor(a)",of:"de",cellsOf:n=>n+" células",
 min:{idearte:["IDEARTE","Artes visuales al servicio de la iglesia: ilustración, diseño y arte para cultos, eventos y redes."],louvor:["Alabanza","Guía a la iglesia en adoración en los cultos y eventos. Músicos, voces y técnica."],influence:["INFLUENCE","Eventos de evangelismo que llevan a la iglesia fuera de las cuatro paredes y alcanzan la ciudad."],midia:["Medios","Todo el audiovisual dentro de la iglesia: sonido, proyección, transmisión, fotografía y video."],freedom:["FREEDOM","Grabaciones y teatro: videos y obras que cuentan el mensaje de forma creativa."],danca:["Danza","Danza al servicio de la adoración en los cultos y eventos especiales."],decoracao:["Decoración","Prepara los ambientes de los cultos y eventos para recibir a cada persona con cuidado."],limpeza:["Limpieza","Mantiene la casa limpia y lista para recibir a la iglesia y a quien llega por primera vez."],store:["ADAC Store","La tienda de la iglesia, con los productos de ADAC."]},
 leads:"Liderazgo",when:"Cuándo sirve",serve:"Quiero servir",
 cats:{casa:"Hogar y reformas",beleza:"Belleza",comida:"Comida",aulas:"Clases",saude:"Salud",tec:"Tecnología",transp:"Transporte",eventos:"Eventos",prof:"Profesionales"},allc:"Todo",
 jobs:{eletricista:"Electricista",encanador:"Plomero",pintor:"Pintura",marceneiro:"Carpintería",diarista:"Limpieza",cabeleireira:"Peluquería",manicure:"Manicura",barbeiro:"Barbero",confeitaria:"Tortas y dulces",salgados:"Bocaditos para fiestas",marmitas:"Viandas",ingles:"Clases de inglés",violao:"Clases de guitarra",reforco:"Apoyo escolar",nutricionista:"Nutricionista",fisioterapeuta:"Fisioterapia",psicologa:"Psicología",informatica:"Reparación de computadoras",design:"Diseño gráfico",sites:"Sitios y sistemas",fretes:"Fletes y mudanzas",motorista:"Chofer",fotografia:"Fotografía",decoracao:"Decoración de fiestas",contabilidade:"Contabilidad",advocacia:"Abogacía",corretor:"Inmobiliaria",som:"Sonido e iluminación",jardinagem:"Jardinería",maquiagem:"Maquillaje"},
 cellL:"Célula",member:y=>"En ADAC desde "+y,contact:"Pedir contacto",nores:"Nadie con ese servicio todavía. ¿Y si eres el primero?",
 ev:{enc:["Encuentro de Parejas","Una noche para invertir en el matrimonio, con cena y palabra."],ceia:["Culto de Santa Cena","Primer domingo del mes, la iglesia reunida a la mesa del Señor."],trein:["Capacitación de Líderes","Para líderes, supervisores y quienes se preparan para liderar."],cantata:["Cantata de Navidad","Alabanza, artes y la historia del nacimiento de Jesús. Trae a tu familia."],natal:["Culto de Navidad","Celebración de Navidad con toda la iglesia."],virada:["Culto de Fin de Año","Entramos en 2027 en oración y adoración."],conf:["Conferencia de Jóvenes","Dos días de culto, ministración y comunión para jóvenes."],batismo:["Bautismo","Celebración de quienes decidieron seguir a Jesús. Inscripciones por tu célula."],acao:["Acción Social","Distribución de alimentos y atención en barrios de la ciudad."]},
 evk:{casais:"Parejas",culto:"Culto",lideres:"Liderazgo",jovens:"Jóvenes",social:"Acción social"},
 wt:{oracao:"Oración",culto:"Culto de celebración",lideres:"Culto de Líderes",celulas:"Células en las casas"},wdays:"Lun, Mar, Jue, Vie y Sáb",
 pc:{vida:"Vida en célula",historias:"Historias",igreja:"Iglesia",estudos:"Estudios"},
 pt:{"o-que-acontece-numa-noite-de-celula":["Qué pasa en una noche de célula","Del timbre a la oración final: paso a paso para quien nunca fue."],"tres-anos-de-portas-abertas-no-indaia":["Tres años de puertas abiertas en Indaiá","La célula que empezó con cuatro personas y ya se multiplicó dos veces."],"como-convidar-alguem-sem-constranger":["Cómo invitar a alguien sin incomodar","Cinco ideas simples para que la invitación sea lo que es: un gesto de amistad."],"a-semana-de-oracao-em-numeros":["La semana de oración en números","Siete noches, decenas de células y muchos pedidos respondidos."],"rede-servir-o-primeiro-mes":["Red Servir: el primer mes","Lo que aprendimos cuando los hermanos empezaron a contratarse entre sí."],"estudo-atos-2-42":["Estudio: Hechos 2:42","Perseveraban en la doctrina, la comunión, el partimiento del pan y las oraciones."],"de-visitante-a-lider":["De visita a líder","La historia de quien llegó sin conocer a nadie y hoy abre su propia casa."]},
 min_read:m=>m+" min de lectura",read:"Leer artículo",
 sample:"Datos de ejemplo",demo:"Demostración: el envío todavía no está conectado, pero aquí es donde el mensaje llegará al equipo."},
en:{days:["Mon","Tue","Thu","Fri","Sat"],daysL:["Monday","Tuesday","Thursday","Friday","Saturday"],wk:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],all:"Any day",allp:"Any group",allb:"All neighbourhoods",
 pubs:{jovens:"Young adults",casais:"Couples",adultos:"Adults",mulheres:"Women",homens:"Men",adol:"Teens",fam:"Families"},
 n:n=>n+(n===1?" cell group":" cell groups"),join:"I want to join",lead:"Leaders",and:" and ",empty:"No cell groups match. Try another neighbourhood or day.",more:n=>"See all "+n,
 roles:{pres:"Senior Pastor",pastor:"Pastor",pastora:"Pastor"},regs:{norte:"North Region",centro:"Central Region",sul:"South Region"},
 coord:"Coordinator",sup:"Supervisor",of:"of",cellsOf:n=>n+" cell groups",
 min:{idearte:["IDEARTE","Visual arts serving the church: illustration, design and artwork for services, events and social media."],louvor:["Worship","Leads the church in worship at services and events. Musicians, vocals and tech."],influence:["INFLUENCE","Evangelism events that take the church beyond its four walls and reach the city."],midia:["Media","All the audiovisual work inside the church: sound, projection, streaming, photography and video."],freedom:["FREEDOM","Recording and drama: videos and plays that tell the message creatively."],danca:["Dance","Dance serving worship at services and special events."],decoracao:["Decoration","Prepares the spaces for services and events so everyone is welcomed with care."],limpeza:["Cleaning","Keeps the house clean and ready for the church and for first-time visitors."],store:["ADAC Store","The church shop, with ADAC merchandise."]},
 leads:"Led by",when:"When it serves",serve:"I want to serve",
 cats:{casa:"Home and repairs",beleza:"Beauty",comida:"Food",aulas:"Lessons",saude:"Health",tec:"Tech",transp:"Transport",eventos:"Events",prof:"Professionals"},allc:"All",
 jobs:{eletricista:"Electrician",encanador:"Plumber",pintor:"Painting",marceneiro:"Carpentry",diarista:"Cleaning",cabeleireira:"Hairdresser",manicure:"Nails",barbeiro:"Barber",confeitaria:"Cakes and sweets",salgados:"Party snacks",marmitas:"Meal boxes",ingles:"English lessons",violao:"Guitar lessons",reforco:"Tutoring",nutricionista:"Nutritionist",fisioterapeuta:"Physiotherapy",psicologa:"Psychology",informatica:"Computer repair",design:"Graphic design",sites:"Websites and apps",fretes:"Moving",motorista:"Driver",fotografia:"Photography",decoracao:"Party decoration",contabilidade:"Accounting",advocacia:"Law",corretor:"Real estate",som:"Sound and lighting",jardinagem:"Gardening",maquiagem:"Make-up"},
 cellL:"Cell group",member:y=>"At ADAC since "+y,contact:"Request contact",nores:"Nobody offers this yet. Why not be the first?",
 ev:{enc:["Couples' Night","An evening to invest in your marriage, with dinner and a message."],ceia:["Communion Service","First Sunday of the month, the church gathered at the Lord's table."],trein:["Leaders' Training","For leaders, supervisors and anyone preparing to lead."],cantata:["Christmas Cantata","Worship, arts and the story of Jesus' birth. Bring the family."],natal:["Christmas Service","Christmas celebration with the whole church."],virada:["New Year's Eve Service","We step into 2027 in prayer and worship."],conf:["Youth Conference","Two days of worship, teaching and fellowship for young adults."],batismo:["Baptism","Celebrating those who decided to follow Jesus. Sign up through your cell group."],acao:["Outreach Day","Food distribution and care in neighbourhoods across the city."]},
 evk:{casais:"Couples",culto:"Service",lideres:"Leadership",jovens:"Youth",social:"Outreach"},
 wt:{oracao:"Prayer",culto:"Celebration service",lideres:"Leaders' service",celulas:"Cell groups in homes"},wdays:"Mon, Tue, Thu, Fri, Sat",
 pc:{vida:"Cell group life",historias:"Stories",igreja:"Church",estudos:"Studies"},
 pt:{"o-que-acontece-numa-noite-de-celula":["What happens at a cell group night","From the doorbell to the closing prayer: a walkthrough for first-timers."],"tres-anos-de-portas-abertas-no-indaia":["Three years of open doors in Indaiá","The group that started with four people and has already multiplied twice."],"como-convidar-alguem-sem-constranger":["How to invite someone without awkwardness","Five simple ideas to make an invitation what it is: an act of friendship."],"a-semana-de-oracao-em-numeros":["Prayer week in numbers","Seven nights, dozens of groups and many answered prayers."],"rede-servir-o-primeiro-mes":["Serve Network: the first month","What we learned when members started hiring one another."],"estudo-atos-2-42":["Study: Acts 2:42","They devoted themselves to the teaching, fellowship, breaking of bread and prayer."],"de-visitante-a-lider":["From visitor to leader","The story of someone who arrived knowing nobody and now opens their own home."]},
 min_read:m=>m+" min read",read:"Read article",
 sample:"Sample data",demo:"Demo: sending isn't connected yet, but this is where the message will reach the team."}};
})();
