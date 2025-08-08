// Database of authorized persons
const authorizedPersons = [
  { firstName: "Ihuoma ", lastName: "Iwundu ", arcNumber: "PFSA25001" },
  { firstName: "Emmanuel ", lastName: "Ezemba ", arcNumber: "PFSA25002" },
  { firstName: "Nwankwo ", lastName: "Chukwudike", arcNumber: "PFSA25003" },
  {
    firstName: "JUNIOR GABRIEL ",
    lastName: "CHUKWUEMEKA",
    arcNumber: "PFSA25004",
  },
  { firstName: "Nwaejiri ", lastName: "Queen ", arcNumber: "PFSA25005" },
  { firstName: "Divine ", lastName: "Ezennaya", arcNumber: "PFSA25006" },
  { firstName: "Toubolayefa ", lastName: "Tawari ", arcNumber: "PFSA25007" },
  { firstName: "OKONKWO ", lastName: "IFECHUKWU ", arcNumber: "PFSA25008" },
  { firstName: "Rejoice ", lastName: "Nwankwo ", arcNumber: "PFSA25009" },
  { firstName: "chiemena ", lastName: "idegwu ", arcNumber: "PFSA25010" },
  { firstName: "Aliga ", lastName: "Nnaemeka ", arcNumber: "PFSA25011" },
  { firstName: "OKAFOR", lastName: "EBUBE", arcNumber: "PFSA25012" },
  { firstName: "Rejoice ", lastName: "Elochukwu ", arcNumber: "PFSA25013" },
  { firstName: "Mmadu ", lastName: "Chukwuemeka ", arcNumber: "PFSA25014" },
  { firstName: "Ifeanyi ", lastName: "Uzogor ", arcNumber: "PFSA25015" },
  { firstName: "Chinenye", lastName: "Umunna", arcNumber: "PFSA25016" },
  { firstName: "Chukwudozie ", lastName: "Umeileka ", arcNumber: "PFSA25017" },
  { firstName: "Noah ", lastName: "Israel ", arcNumber: "PFSA25018" },
  { firstName: "Nwangele ", lastName: "Ekene ", arcNumber: "PFSA25019" },
  { firstName: "Nwanchor ", lastName: "Florence ", arcNumber: "PFSA25020" },
  { firstName: "Victor", lastName: "Onyenankeya ", arcNumber: "PFSA25021" },
  { firstName: "Nwabuisi ", lastName: "Mmesoma ", arcNumber: "PFSA25022" },
  { firstName: "Sochima ", lastName: "Ezennaya ", arcNumber: "PFSA25023" },
  { firstName: "Dumeme ", lastName: "Okeke ", arcNumber: "PFSA25024" },
  { firstName: "CHINEMEREM ", lastName: "OKPARA", arcNumber: "PFSA25025" },
  { firstName: "Chukwuma ", lastName: "Unachu ", arcNumber: "PFSA25026" },
  { firstName: "Okonkwo", lastName: "Michael", arcNumber: "PFSA25027" },
  { firstName: "Chidozie ", lastName: "Okechukwu ", arcNumber: "PFSA25028" },
  { firstName: "Obia", lastName: "Chidinma ", arcNumber: "PFSA25029" },
  { firstName: "Jane ", lastName: "Adomeh", arcNumber: "PFSA25030" },
  { firstName: "OZOH", lastName: "Chukwuemeka ", arcNumber: "PFSA25031" },
  { firstName: "Onyekachukwu ", lastName: "Great", arcNumber: "PFSA25032" },
  { firstName: "Anyigor ", lastName: "Chiedozie ", arcNumber: "PFSA25033" },
  { firstName: "Chibuikem", lastName: "Okoye", arcNumber: "PFSA25034" },
  { firstName: "Toritselaju ", lastName: "Amoshuka ", arcNumber: "PFSA25035" },
  { firstName: "Mada", lastName: "Yakubu ", arcNumber: "PFSA25036" },
  { firstName: "Isaiah ", lastName: "Chinedum ", arcNumber: "PFSA25037" },
  { firstName: "ABLE ", lastName: "BONIFACE ", arcNumber: "PFSA25038" },
  { firstName: "Blossom ", lastName: "Oveto ", arcNumber: "PFSA25039" },
  { firstName: "Jeremiah", lastName: "Dare", arcNumber: "PFSA25040" },
  { firstName: "Livingstone", lastName: "Daniel ", arcNumber: "PFSA25041" },
  { firstName: "VICTOR", lastName: "NNOROM", arcNumber: "PFSA25042" },
  { firstName: "Nwachukwu ", lastName: "Chiamaka ", arcNumber: "PFSA25043" },
  { firstName: "Okechukwu ", lastName: "Chinaza ", arcNumber: "PFSA25044" },
  { firstName: "Anaba", lastName: "Divine ", arcNumber: "PFSA25045" },
  { firstName: "Blessed ", lastName: "Okoroji ", arcNumber: "PFSA25046" },
  { firstName: " Anita", lastName: "Chamberlain", arcNumber: "PFSA25047" },
  { firstName: "Valentine ", lastName: "Ekechukwu ", arcNumber: "PFSA25048" },
  { firstName: "Victor ", lastName: "Akujobi ", arcNumber: "PFSA25049" },
  { firstName: "IFEANYICHUKWU ", lastName: "IBEDU ", arcNumber: "PFSA25050" },
  { firstName: "Esther ", lastName: "Omoluwa ", arcNumber: "PFSA25051" },
  { firstName: "Ezeugwu ", lastName: "Clement ", arcNumber: "PFSA25052" },
  { firstName: "David ", lastName: "Uchechukwu ", arcNumber: "PFSA25053" },
  { firstName: "Clarus ", lastName: "Edojawene ", arcNumber: "PFSA25054" },
  { firstName: "Ezechi ", lastName: "Chinonso ", arcNumber: "PFSA25055" },
  { firstName: "Azuokuwa ", lastName: "Nwokeocha ", arcNumber: "PFSA25056" },
  { firstName: "Ezra", lastName: "Odubo", arcNumber: "PFSA25057" },
  { firstName: "Stephanie ", lastName: "Oneli ", arcNumber: "PFSA25058" },
  { firstName: "Emmanuel ", lastName: "Mbakwe ", arcNumber: "PFSA25059" },
  { firstName: "Chukwudi ", lastName: "Saraphina ", arcNumber: "PFSA25060" },
  { firstName: "Areola", lastName: "Elizabeth ", arcNumber: "PFSA25061" },
  { firstName: "Uwaezuoke ", lastName: "Chimezie", arcNumber: "PFSA25062" },
  { firstName: "Ajah ", lastName: "Joseph ", arcNumber: "PFSA25063" },
  { firstName: "Divine ", lastName: "Bright ", arcNumber: "PFSA25064" },
  { firstName: "Rhema", lastName: "Appolos", arcNumber: "PFSA25065" },
  { firstName: "LOUIS ", lastName: "OMAGE ", arcNumber: "PFSA25066" },
  { firstName: "Eugene ", lastName: "Akioyamen ", arcNumber: "PFSA25067" },
  { firstName: "Chisom", lastName: "Okorie ", arcNumber: "PFSA25068" },
  { firstName: "Abasibianake ", lastName: "Horgan ", arcNumber: "PFSA25069" },
  { firstName: "Chisom", lastName: "Iroegbu ", arcNumber: "PFSA25070" },
  { firstName: "MaryBlessing ", lastName: "Kemdirim", arcNumber: "PFSA25071" },
  { firstName: "PROGRESS ", lastName: "CHIBUZOR ", arcNumber: "PFSA25072" },
  { firstName: "Chidera ", lastName: "Ajuluchukwu ", arcNumber: "PFSA25073" },
  { firstName: "Comfort ", lastName: "Lawani", arcNumber: "PFSA25074" },
  { firstName: "Ikechukwu ", lastName: "Areji", arcNumber: "PFSA25075" },
  { firstName: "Mesogboriwon ", lastName: "Adegoke ", arcNumber: "PFSA25076" },
  { firstName: "Clement ", lastName: "Uzoma ", arcNumber: "PFSA25077" },
  { firstName: "CHINEDU ", lastName: "CHIBUZOR ", arcNumber: "PFSA25078" },
  { firstName: "Godswill ", lastName: "Uzoechina", arcNumber: "PFSA25079" },
  { firstName: "Agbo ", lastName: "Kenechukwu", arcNumber: "PFSA25080" },
  { firstName: "Nwankwo ", lastName: "Divine ", arcNumber: "PFSA25081" },
  { firstName: "Chidimma ", lastName: "Ezenagu ", arcNumber: "PFSA25082" },
  { firstName: "OLUWAFEMI", lastName: "ODUKUNMOJU", arcNumber: "PFSA25083" },
  { firstName: "Ocheje", lastName: "Love", arcNumber: "PFSA25084" },
  { firstName: "Emmanuel ", lastName: "Okobi ", arcNumber: "PFSA25085" },
  { firstName: "Ifeoluwa ", lastName: "Bankole ", arcNumber: "PFSA25086" },
  { firstName: "Chukwu ", lastName: "Uyoyo ", arcNumber: "PFSA25087" },
  { firstName: "Chiagoziem ", lastName: "Nri-Ezedi ", arcNumber: "PFSA25088" },
  { firstName: "Abugu ", lastName: "Kosisochukwu ", arcNumber: "PFSA25089" },
  { firstName: "Afoku ", lastName: "Kosisochukwu", arcNumber: "PFSA25090" },
  { firstName: "Njoku ", lastName: "Chimnonyerem ", arcNumber: "PFSA25091" },
  { firstName: "Edara-Abasi ", lastName: "Akpan", arcNumber: "PFSA25092" },
  { firstName: "Divine-Favour ", lastName: "Maurice ", arcNumber: "PFSA25093" },
  { firstName: "Chika", lastName: "Nnama ", arcNumber: "PFSA25094" },
  { firstName: "Ugochukwu ", lastName: "Izuchi", arcNumber: "PFSA25095" },
  { firstName: "Prince ", lastName: "Obasi ", arcNumber: "PFSA25096" },
  { firstName: "Chikwendu", lastName: "Uchechukwu", arcNumber: "PFSA25097" },
  { firstName: "Marvellous ", lastName: "Otunuya ", arcNumber: "PFSA25098" },
  { firstName: "Winner ", lastName: "Christian ", arcNumber: "PFSA25099" },
  { firstName: "Kingsley", lastName: "Chukwu", arcNumber: "PFSA25100" },
  { firstName: "Nancy", lastName: "Ebonka ", arcNumber: "PFSA25101" },
  { firstName: "Oluchukwu ", lastName: "Nnamah ", arcNumber: "PFSA25102" },
  { firstName: "Ugwu", lastName: "Mabel", arcNumber: "PFSA25103" },
  { firstName: "Munachiso ", lastName: "Madukiro ", arcNumber: "PFSA25104" },
  { firstName: "Wisdom ", lastName: "James", arcNumber: "PFSA25105" },
  { firstName: "Onyinye", lastName: "Egeonu", arcNumber: "PFSA25106" },
  { firstName: "VICTOR", lastName: "LAWAL", arcNumber: "PFSA25107" },
  { firstName: "Emmanuel ", lastName: "Effiong ", arcNumber: "PFSA25108" },
  { firstName: "Victor ", lastName: "Momoh", arcNumber: "PFSA25109" },
  { firstName: "Ejieh ", lastName: "Chukuwuka ", arcNumber: "PFSA25110" },
  { firstName: "Goshen", lastName: "Bassey", arcNumber: "PFSA25111" },
  { firstName: "Collins ", lastName: "Atieme ", arcNumber: "PFSA25112" },
  { firstName: "Excellence", lastName: "Ajayi", arcNumber: "PFSA25113" },
  { firstName: "Obande ", lastName: "Cynthia ", arcNumber: "PFSA25114" },
  { firstName: "Emediong ", lastName: "Udoh", arcNumber: "PFSA25115" },
  { firstName: "ONYEMAECHI ", lastName: "GIFT ", arcNumber: "PFSA25116" },
  { firstName: "Onyekachi ", lastName: "Egwu", arcNumber: "PFSA25117" },
  { firstName: "Blessing", lastName: "Friday ", arcNumber: "PFSA25118" },
  { firstName: "Adachukwu ", lastName: "Nwele", arcNumber: "PFSA25119" },
  { firstName: "Inyeneobong ", lastName: "Marcus ", arcNumber: "PFSA25120" },
  { firstName: "Ndubuisi", lastName: "Chekwubechukwu", arcNumber: "PFSA25121" },
  { firstName: "Chioma ", lastName: "Maduka ", arcNumber: "PFSA25122" },
  { firstName: "Miracle", lastName: "Moses ", arcNumber: "PFSA25123" },
  { firstName: "OLU", lastName: "PAUL ", arcNumber: "PFSA25124" },
  { firstName: "ThankGod ", lastName: "Ezeobi ", arcNumber: "PFSA25125" },
  { firstName: "Emualosi ", lastName: "Obom ", arcNumber: "PFSA25126" },
  { firstName: "Oluebube ", lastName: "Okoro ", arcNumber: "PFSA25127" },
  { firstName: "Imo ", lastName: "Ekeruke", arcNumber: "PFSA25128" },
  { firstName: "Marvellous ", lastName: "Ejeh ", arcNumber: "PFSA25129" },
  { firstName: "Francis ", lastName: "Ogosi ", arcNumber: "PFSA25130" },
  { firstName: "Christabel ", lastName: "Tim", arcNumber: "PFSA25131" },
  { firstName: "Nwede", lastName: "Eke", arcNumber: "PFSA25132" },
  { firstName: "Micheal", lastName: "Archibong", arcNumber: "PFSA25133" },
  { firstName: "Glory ", lastName: "Ekene-Odibei ", arcNumber: "PFSA25134" },
  { firstName: "Gabriel", lastName: "Okon", arcNumber: "PFSA25135" },
  { firstName: "Stella", lastName: "James", arcNumber: "PFSA25136" },
  { firstName: "FAVOUR", lastName: "CHINEDU", arcNumber: "PFSA25137" },
  { firstName: "Edikan", lastName: "Eyo", arcNumber: "PFSA25138" },
  { firstName: "Chikamso ", lastName: "Ugwu", arcNumber: "PFSA25139" },
  { firstName: "Ayomide", lastName: "Sobanke ", arcNumber: "PFSA25140" },
  { firstName: "Chukwuka ", lastName: "Osuokwu ", arcNumber: "PFSA25141" },
  { firstName: "Sarah", lastName: "Okwuezolu", arcNumber: "PFSA25142" },
  { firstName: "INI-ISO", lastName: "CADET", arcNumber: "PFSA25143" },
  { firstName: "Sogbeye", lastName: "Harry", arcNumber: "PFSA25144" },
  { firstName: "Israel ", lastName: "Njoku ", arcNumber: "PFSA25145" },
  { firstName: "Marvis", lastName: "Othuke", arcNumber: "PFSA25146" },
  { firstName: "Favour ", lastName: "Sunday", arcNumber: "PFSA25147" },
  { firstName: "Enwongoabasi", lastName: "Udoh", arcNumber: "PFSA25148" },
  { firstName: "Wisdom ", lastName: "Chukwukere", arcNumber: "PFSA25149" },
  { firstName: "Eguavon ", lastName: "Joy-tobiloba ", arcNumber: "PFSA25150" },
  { firstName: "Glory", lastName: "Udoh", arcNumber: "PFSA25151" },
  { firstName: "Aibangbee ", lastName: "Favour", arcNumber: "PFSA25152" },
  {
    firstName: "Uchechukwu ",
    lastName: "Chukwuemeka ",
    arcNumber: "PFSA25153",
  },
  { firstName: "Banah ", lastName: "Nwigbo ", arcNumber: "PFSA25154" },
  { firstName: "Innocent ", lastName: "Marvellous ", arcNumber: "PFSA25155" },
  { firstName: "Ifeyinwa", lastName: "Amaechi", arcNumber: "PFSA25156" },
  { firstName: "COLLINS", lastName: "OSSAI", arcNumber: "PFSA25157" },
  { firstName: "Osarowate ", lastName: "Joseph", arcNumber: "PFSA25158" },
  { firstName: "Clever ", lastName: "Sunday ", arcNumber: "PFSA25159" },
  { firstName: "David ", lastName: "Attah", arcNumber: "PFSA25160" },
  { firstName: "Ebenezer", lastName: "Umahi", arcNumber: "PFSA25161" },
  { firstName: "Solomon", lastName: "Chinwendu", arcNumber: "PFSA25162" },
  { firstName: "Alexander ", lastName: "Bassey ", arcNumber: "PFSA25163" },
  { firstName: "Akwaubong ", lastName: "Ekpo", arcNumber: "PFSA25164" },
  { firstName: "Emmanuel ", lastName: "Ikechukwu", arcNumber: "PFSA25165" },
  { firstName: "Abasikponke ", lastName: "Akpan ", arcNumber: "PFSA25166" },
  { firstName: "Esther ", lastName: "Effiong ", arcNumber: "PFSA25167" },
  { firstName: "ONELE ", lastName: "MMADUABUCHI ", arcNumber: "PFSA25168" },
  { firstName: "Caroline ", lastName: "Bassey ", arcNumber: "PFSA25169" },
  { firstName: "Cherish", lastName: "Ogbija ", arcNumber: "PFSA25170" },
  { firstName: "Ebenezer", lastName: "Mowete", arcNumber: "PFSA25171" },
  { firstName: "Helen", lastName: "Otailku", arcNumber: "PFSA25172" },
  { firstName: "Favour", lastName: "Isaiah", arcNumber: "PFSA25173" },
  { firstName: "Wisdom", lastName: "Uboh", arcNumber: "PFSA25174" },
  { firstName: "Akwanwan", lastName: "Udo", arcNumber: "PFSA25175" },
  { firstName: "Victor ", lastName: "Sunday ", arcNumber: "PFSA25176" },
  { firstName: "Precious", lastName: "Nnaetuk", arcNumber: "PFSA25177" },
  { firstName: "Gift ", lastName: "Kememezi ", arcNumber: "PFSA25178" },
  { firstName: "Victor", lastName: "Anto", arcNumber: "PFSA25179" },
  { firstName: "CHUKWU", lastName: "AMARACHI ", arcNumber: "PFSA25180" },
  { firstName: "Chinaza ", lastName: "Adiole ", arcNumber: "PFSA25181" },
  { firstName: "Ndukeabasi ", lastName: "Udoaka ", arcNumber: "PFSA25182" },
  { firstName: "Godfrey ", lastName: "Eyo", arcNumber: "PFSA25183" },
  { firstName: "Precious", lastName: "Akpan", arcNumber: "PFSA25184" },
  { firstName: "Ofonono ", lastName: "Edet", arcNumber: "PFSA25185" },
  { firstName: "Ekanem ", lastName: "Sunday ", arcNumber: "PFSA25186" },
  { firstName: "Etieno", lastName: "Bassey", arcNumber: "PFSA25187" },
  { firstName: "Abasiofon ", lastName: "Ekanem ", arcNumber: "PFSA25188" },
  { firstName: "Eyari ", lastName: "Nja", arcNumber: "PFSA25189" },
  { firstName: "Blessed ", lastName: "Bassey ", arcNumber: "PFSA25190" },
  { firstName: "Uzor ", lastName: "Orji", arcNumber: "PFSA25191" },
  { firstName: "Abasifreke ", lastName: "Isaac ", arcNumber: "PFSA25192" },
  { firstName: "Nancy", lastName: "Udoekpo ", arcNumber: "PFSA25193" },
  { firstName: "Stephanie ", lastName: "Nwabueze ", arcNumber: "PFSA25194" },
  { firstName: "IkoAbasi ", lastName: "Uboh ", arcNumber: "PFSA25195" },
  { firstName: "Ubokobong ", lastName: "Ene", arcNumber: "PFSA25196" },
  { firstName: "Okon ", lastName: "Somto", arcNumber: "PFSA25197" },
  { firstName: "APONI ", lastName: "ABOH ", arcNumber: "PFSA25198" },
  { firstName: "OKECHUKWU", lastName: "JANE", arcNumber: "PFSA25199" },
  { firstName: "Babatunde", lastName: "Eboluwa", arcNumber: "PFSA25200" },
  { firstName: "Israel ", lastName: "Akpan ", arcNumber: "PFSA25201" },
  { firstName: "Emmanuel ", lastName: "Duru", arcNumber: "PFSA25202" },
  { firstName: "Godspower ", lastName: "Umana ", arcNumber: "PFSA25203" },
  { firstName: "Timothy ", lastName: "Raguel ", arcNumber: "PFSA25204" },
  { firstName: "Obidi ", lastName: "Victory", arcNumber: "PFSA25205" },
  { firstName: "Sunday", lastName: "Edu", arcNumber: "PFSA25206" },
  { firstName: "Chiemela ", lastName: "Abel ", arcNumber: "PFSA25207" },
  { firstName: "Onyedikachi ", lastName: "Blessing ", arcNumber: "PFSA25208" },
  { firstName: "Anyika", lastName: "Ebubechukwu ", arcNumber: "PFSA25209" },
  { firstName: "Lucky ", lastName: "Omoijate ", arcNumber: "PFSA25210" },
  { firstName: "Emmanuel ", lastName: "SUNDAY ", arcNumber: "PFSA25211" },
  { firstName: "Prince", lastName: "Alozie", arcNumber: "PFSA25212" },
  { firstName: "Etorobong ", lastName: "John ", arcNumber: "PFSA25213" },
  { firstName: "LEADER", lastName: "MEKWUNYE", arcNumber: "PFSA25214" },
  { firstName: "Chibuike", lastName: "Egbunike", arcNumber: "PFSA25215" },
  { firstName: "Victor ", lastName: "Jatto ", arcNumber: "PFSA25216" },
  { firstName: "Uwakmfon", lastName: "Okon", arcNumber: "PFSA25217" },
  { firstName: "Divine", lastName: "Igwe", arcNumber: "PFSA25218" },
  { firstName: "Hope", lastName: "Oduenyene", arcNumber: "PFSA25219" },
  { firstName: "Faith ", lastName: "Okon", arcNumber: "PFSA25220" },
  { firstName: "Peter", lastName: "Alu", arcNumber: "PFSA25221" },
  { firstName: "Victor", lastName: "Robson ", arcNumber: "PFSA25222" },
  { firstName: "Abasibiangake", lastName: "Udoh", arcNumber: "PFSA25223" },
  { firstName: "Amaechi ", lastName: "Chijindu", arcNumber: "PFSA25224" },
  { firstName: "Ekene", lastName: "Ibegbunam ", arcNumber: "PFSA25225" },
  { firstName: "Ekomobong ", lastName: "Okure ", arcNumber: "PFSA25226" },
  { firstName: "NsisongAbasi ", lastName: "Anana ", arcNumber: "PFSA25227" },
  { firstName: "Idongesit ", lastName: "Mark", arcNumber: "PFSA25228" },
  { firstName: "MOKUTMFON ", lastName: "OTON", arcNumber: "PFSA25229" },
  { firstName: "Solomon ", lastName: "Amaechi ", arcNumber: "PFSA25230" },
  { firstName: "Gospel ", lastName: "Okemiri ", arcNumber: "PFSA25231" },
  { firstName: "Chibuike", lastName: "Onwe", arcNumber: "PFSA25232" },
  { firstName: "Uwem ", lastName: "Alexander ", arcNumber: "PFSA25233" },
  { firstName: "Treasure ", lastName: "Agomuo ", arcNumber: "PFSA25234" },
  {
    firstName: "Baribor   ",
    lastName: "Nen-niibarini",
    arcNumber: "PFSA25235",
  },
  { firstName: "CHILOWE ", lastName: "EPELLE", arcNumber: "PFSA25236" },
  { firstName: "Chibuzo", lastName: "Okpara", arcNumber: "PFSA25237" },
  { firstName: "MIRACLE", lastName: "CHINEDU", arcNumber: "PFSA25238" },
  { firstName: "Peace ", lastName: "Aina", arcNumber: "PFSA25239" },
  { firstName: "Chinenye", lastName: "Okpala ", arcNumber: "PFSA25240" },
  { firstName: "Edidiong ", lastName: "Okon", arcNumber: "PFSA25241" },
  { firstName: "Ephraim ", lastName: "Udoh", arcNumber: "PFSA25242" },
  { firstName: "Prosper ", lastName: "Elumeze ", arcNumber: "PFSA25243" },
  { firstName: "Chibuike ", lastName: "Ohazuruike ", arcNumber: "PFSA25244" },
  { firstName: "Achuwanike", lastName: "Miracle", arcNumber: "PFSA25245" },
  { firstName: "Israel ", lastName: "Uzoma ", arcNumber: "PFSA25246" },
  { firstName: "Sotonye", lastName: "Membere ", arcNumber: "PFSA25247" },
  { firstName: "Onyeachilam ", lastName: "John-Paul", arcNumber: "PFSA25248" },
  { firstName: "Blessing ", lastName: "Onu", arcNumber: "PFSA25249" },
  { firstName: "Divine ", lastName: "Eluwah ", arcNumber: "PFSA25250" },
  { firstName: "ELIJAH ", lastName: "OGIJI ", arcNumber: "PFSA25251" },
  { firstName: "Ositadinma ", lastName: "Godwin ", arcNumber: "PFSA25252" },
  {
    firstName: "Kosisochukwu ",
    lastName: "Nwaonyeoma ",
    arcNumber: "PFSA25253",
  },
  { firstName: "Jessica", lastName: "Aleke", arcNumber: "PFSA25254" },
  { firstName: "Hannah ", lastName: "Ekanem", arcNumber: "PFSA25255" },
  { firstName: "Benjamin ", lastName: "Udoh", arcNumber: "PFSA25256" },
  { firstName: "CHIDERA ", lastName: "NDANYI ", arcNumber: "PFSA25257" },
  { firstName: "RACHEAL ", lastName: "KENNETH ", arcNumber: "PFSA25258" },
  { firstName: "Glory ", lastName: "Kenneth ", arcNumber: "PFSA25259" },
  { firstName: "Eze", lastName: "Oko", arcNumber: "PFSA25260" },
  { firstName: "Kehinde ", lastName: "Adesina", arcNumber: "PFSA25261" },
  { firstName: "Powei", lastName: "Priye-Thomas", arcNumber: "PFSA25262" },
  { firstName: "Charles ", lastName: "Nwawo", arcNumber: "PFSA25263" },
  { firstName: "Chinedu", lastName: "Obiorah", arcNumber: "PFSA25264" },
  { firstName: "Ubongabasi ", lastName: "Edet", arcNumber: "PFSA25265" },
  { firstName: "Aaron", lastName: "Victory ", arcNumber: "PFSA25266" },
  { firstName: "Sceptre ", lastName: "Akpan ", arcNumber: "PFSA25267" },
  {
    firstName: "Faithfulness ",
    lastName: "Uchechukwu ",
    arcNumber: "PFSA25268",
  },
  { firstName: "Owouko ", lastName: "Uko", arcNumber: "PFSA25269" },
  { firstName: "Chioma", lastName: "Ezeme ", arcNumber: "PFSA25270" },
  { firstName: "Iboroakam", lastName: "Ubonabasi", arcNumber: "PFSA25271" },
  { firstName: "Esther ", lastName: "Celestine ", arcNumber: "PFSA25272" },
  { firstName: "Christian ", lastName: "Ezeani ", arcNumber: "PFSA25273" },
  { firstName: "Victory ", lastName: "Obonga ", arcNumber: "PFSA25274" },
  { firstName: "Divinefavour ", lastName: "Okon", arcNumber: "PFSA25275" },
  { firstName: "Nnenna", lastName: "Eleanya", arcNumber: "PFSA25276" },
  { firstName: "Joshua ", lastName: "Okafor", arcNumber: "PFSA25277" },
  { firstName: "Bala", lastName: "David ", arcNumber: "PFSA25278" },
  { firstName: "Haruna", lastName: "Yakubu ", arcNumber: "PFSA25279" },
  { firstName: "Wisdom", lastName: "Sampson", arcNumber: "PFSA25280" },
  { firstName: "Emmanuel ", lastName: "Ezekiel ", arcNumber: "PFSA25281" },
  { firstName: "Joseph ", lastName: "Edet", arcNumber: "PFSA25282" },
  { firstName: "Joypraise ", lastName: "Agada", arcNumber: "PFSA25283" },
  { firstName: "Blessing ", lastName: "Etukudo ", arcNumber: "PFSA25284" },
  { firstName: "Nwando ", lastName: "Possible ", arcNumber: "PFSA25285" },
  { firstName: "Blessing ", lastName: "Alalade ", arcNumber: "PFSA25286" },
  { firstName: "Adesanya ", lastName: "Precious ", arcNumber: "PFSA25287" },
  { firstName: "Abasi-Ifreke", lastName: "Benson", arcNumber: "PFSA25288" },
  { firstName: "Amarachi ", lastName: "Ohajimkpo ", arcNumber: "PFSA25289" },
  { firstName: "VICTOR", lastName: "SAMPSON", arcNumber: "PFSA25290" },
  { firstName: "SUNDAY ", lastName: "ABBALY ", arcNumber: "PFSA25291" },
  { firstName: "NDUKE-OBONG", lastName: "JACOB", arcNumber: "PFSA25292" },
  { firstName: "Nneoma ", lastName: "Ogubuike ", arcNumber: "PFSA25293" },
  { firstName: "Miracle ", lastName: "Ohaja ", arcNumber: "PFSA25294" },
  { firstName: "Abasienyene ", lastName: "Peter", arcNumber: "PFSA25295" },
  { firstName: "Otobong ", lastName: "Enoh", arcNumber: "PFSA25296" },
  { firstName: "Aniebiet ", lastName: "Daniel ", arcNumber: "PFSA25297" },
  { firstName: "Success ", lastName: "Essien", arcNumber: "PFSA25298" },
  { firstName: "Caleb ", lastName: "Orikoku ", arcNumber: "PFSA25299" },
  { firstName: "Ntiense", lastName: "Friday", arcNumber: "PFSA25300" },
  { firstName: "BRIGHT ", lastName: "TOM", arcNumber: "PFSA25301" },
  { firstName: "Miriam ", lastName: "Edet ", arcNumber: "PFSA25302" },
  { firstName: "Joyce ", lastName: "Okere ", arcNumber: "PFSA25303" },
  { firstName: "Mfoniso ", lastName: "Udom", arcNumber: "PFSA25304" },
  { firstName: "Enwongo-abasi", lastName: "Akpan", arcNumber: "PFSA25305" },
  { firstName: "OGIEVA ", lastName: "GIFT ", arcNumber: "PFSA25306" },
  { firstName: "Lilian ", lastName: "Onyeachilam ", arcNumber: "PFSA25307" },
  { firstName: "Daniel", lastName: "Maduka", arcNumber: "PFSA25308" },
  { firstName: "Victor", lastName: "John", arcNumber: "PFSA25309" },
  { firstName: "Timothy", lastName: "Okoli", arcNumber: "PFSA25310" },
  { firstName: "Laughter ", lastName: "Adiele", arcNumber: "PFSA25311" },
  { firstName: "Patience ", lastName: "Pius", arcNumber: "PFSA25312" },
  { firstName: "Abraham ", lastName: "Daniel ", arcNumber: "PFSA25313" },
  { firstName: "Vivian ", lastName: "Asuquo ", arcNumber: "PFSA25314" },
  { firstName: "Praise ", lastName: "Daniel ", arcNumber: "PFSA25315" },
  { firstName: "Chidiebele ", lastName: "Okechukwu ", arcNumber: "PFSA25316" },
  { firstName: "Juliet ", lastName: "Okechukwu ", arcNumber: "PFSA25317" },
  { firstName: "Stephen", lastName: "Anyanwu", arcNumber: "PFSA25318" },
  { firstName: "Janet ", lastName: "Okechukwu ", arcNumber: "PFSA25319" },
  { firstName: "Nmesomachukwu ", lastName: "Chinedu", arcNumber: "PFSA25320" },
  { firstName: "Miracle", lastName: "Nwegbo", arcNumber: "PFSA25321" },
  { firstName: "Agu ", lastName: "Chidera ", arcNumber: "PFSA25322" },
  { firstName: "ILE-APEH ", lastName: "UREDO", arcNumber: "PFSA25323" },
  { firstName: "Joshua ", lastName: "Ugwuanyi ", arcNumber: "PFSA25324" },
  { firstName: "Mbetobong", lastName: "Etim", arcNumber: "PFSA25325" },
  { firstName: "Ifeanyichukwu ", lastName: "Adindu ", arcNumber: "PFSA25326" },
  { firstName: "Jane ", lastName: "Onyebuchi ", arcNumber: "PFSA25327" },
  { firstName: "Wisdom ", lastName: "Johnson ", arcNumber: "PFSA25328" },
  { firstName: "Ikankeabasi ", lastName: "Tom", arcNumber: "PFSA25329" },
  { firstName: "Jessica ", lastName: "Okonta ", arcNumber: "PFSA25330" },
  { firstName: "Udo ", lastName: "Daniel ", arcNumber: "PFSA25331" },
  { firstName: "Emediong ", lastName: "Andy ", arcNumber: "PFSA25332" },
  { firstName: "Oluebube ", lastName: "Okafor ", arcNumber: "PFSA25333" },
  { firstName: "Victor ", lastName: "Jude", arcNumber: "PFSA25334" },
  { firstName: "Akabai", lastName: "Ikatari ", arcNumber: "PFSA25335" },
  { firstName: "Udoh", lastName: "Boniface", arcNumber: "PFSA25336" },
  { firstName: "Amarachi ", lastName: "Okokwe ", arcNumber: "PFSA25337" },
  { firstName: "Samuel", lastName: "David", arcNumber: "PFSA25338" },
  { firstName: "Ogberahwe ", lastName: "Glory", arcNumber: "PFSA25339" },
  { firstName: "Obi", lastName: "Chukwutem ", arcNumber: "PFSA25340" },
  { firstName: "Eno-obong ", lastName: "Udoh", arcNumber: "PFSA25341" },
  { firstName: "Anosike ", lastName: "Ogochukwu ", arcNumber: "PFSA25342" },
  { firstName: "Faith ", lastName: "Okon", arcNumber: "PFSA25343" },
  { firstName: "Ekemini ", lastName: "Uko", arcNumber: "PFSA25344" },
  { firstName: "Ifiokobong ", lastName: "Ikonoh ", arcNumber: "PFSA25345" },
  { firstName: "Blessed ", lastName: "Ogueghide ", arcNumber: "PFSA25346" },
  { firstName: "Prosper", lastName: "Orji", arcNumber: "PFSA25347" },
  { firstName: "Jennifer ", lastName: "Ali", arcNumber: "PFSA25348" },
  { firstName: "Inimfon", lastName: "Aaron", arcNumber: "PFSA25349" },
  { firstName: "Chiamaka ", lastName: "Oghata ", arcNumber: "PFSA25350" },
  { firstName: "Chigbo ", lastName: "Ogochukwu ", arcNumber: "PFSA25351" },
  { firstName: "Abasi-ofon", lastName: "Nna", arcNumber: "PFSA25352" },
  { firstName: "Victor ", lastName: "Dike", arcNumber: "PFSA25353" },
  { firstName: "Joy", lastName: "Obed", arcNumber: "PFSA25354" },
  { firstName: "Agbo ", lastName: "Omenma ", arcNumber: "PFSA25355" },
  { firstName: "Trust ", lastName: "Agbonkonkon ", arcNumber: "PFSA25356" },
  { firstName: "Chukwudi ", lastName: "Promise ", arcNumber: "PFSA25357" },
  { firstName: "Marycynthia ", lastName: "Okoro", arcNumber: "PFSA25358" },
  { firstName: "BEAUTY ", lastName: "ANTHONY ", arcNumber: "PFSA25359" },
  { firstName: "Kingsley ", lastName: "Ebenyi ", arcNumber: "PFSA25360" },
  { firstName: "Temple", lastName: "Sunday", arcNumber: "PFSA25361" },
  { firstName: "Queen ", lastName: "William", arcNumber: "PFSA25362" },
  { firstName: "Chinyere ", lastName: "Odii", arcNumber: "PFSA25363" },
  { firstName: "Israel ", lastName: "Adamson ", arcNumber: "PFSA25364" },
  { firstName: "Victor", lastName: "Okechukwu", arcNumber: "PFSA25365" },
  { firstName: "Blossom ", lastName: "Essien ", arcNumber: "PFSA25366" },
  { firstName: "Favour ", lastName: "Iloene ", arcNumber: "PFSA25367" },
  { firstName: "Nwele", lastName: "onyedikachi", arcNumber: "PFSA25368" },
  { firstName: "Mercy ", lastName: "Hyacinth ", arcNumber: "PFSA25369" },
  { firstName: "Isioma", lastName: "David ", arcNumber: "PFSA25370" },
  { firstName: "Egiekhina ", lastName: "Okhai ", arcNumber: "PFSA25371" },
  { firstName: "Ekemutalu ", lastName: "Veronica ", arcNumber: "PFSA25372" },
  { firstName: "Victor ", lastName: "Nwaolise ", arcNumber: "PFSA25373" },
  { firstName: "Kooyon ", lastName: "Queen ", arcNumber: "PFSA25374" },
  { firstName: "Victory", lastName: "Sopuruchukwu", arcNumber: "PFSA25375" },
  { firstName: " Edidiong ", lastName: "Antia-obong ", arcNumber: "PFSA25376" },
  { firstName: "Eze", lastName: "Ebube", arcNumber: "PFSA25377" },
  { firstName: "Favour ", lastName: "Ugwumgbor ", arcNumber: "PFSA25378" },
  { firstName: "Emmanuel ", lastName: "Hassan ", arcNumber: "PFSA25379" },
  { firstName: "Emmanuel ", lastName: "Uchea", arcNumber: "PFSA25380" },
  { firstName: "Ubah", lastName: "Oluebube ", arcNumber: "PFSA25381" },
  { firstName: "Vincent", lastName: "Mark", arcNumber: "PFSA25382" },
  { firstName: "Ebube", lastName: "Markins", arcNumber: "PFSA25383" },
  { firstName: "Bitrus ", lastName: "Andrawus", arcNumber: "PFSA25384" },
  { firstName: "Godswill", lastName: "Udo", arcNumber: "PFSA25385" },
  { firstName: "Samuel ", lastName: "Adelaja ", arcNumber: "PFSA25386" },
  { firstName: "Victor ", lastName: "Chukwuka ", arcNumber: "PFSA25387" },
  { firstName: "Emmanuel ", lastName: "Fakan", arcNumber: "PFSA25388" },
  { firstName: "Kukaye ", lastName: "Success ", arcNumber: "PFSA25389" },
  { firstName: "Oluwapelumi", lastName: "Adeniran", arcNumber: "PFSA25390" },
  { firstName: "Dorcas", lastName: "Idemudia ", arcNumber: "PFSA25391" },
  { firstName: "David ", lastName: "Olurin ", arcNumber: "PFSA25392" },
  { firstName: "Mathias ", lastName: "Unimke ", arcNumber: "PFSA25393" },
  { firstName: "Chibuike ", lastName: "Nwatu ", arcNumber: "PFSA25394" },
  { firstName: "Johnpaul ", lastName: "Igwe ", arcNumber: "PFSA25395" },
  { firstName: "Omokaro", lastName: "Miracle", arcNumber: "PFSA25396" },
  { firstName: "Ogbonnaya ", lastName: "Onyekachi ", arcNumber: "PFSA25397" },
  { firstName: "Oti", lastName: "Chinemerem ", arcNumber: "PFSA25398" },
  { firstName: "Chukwu", lastName: "Ifeanyi ", arcNumber: "PFSA25399" },
  { firstName: "Aniekeme ", lastName: "Nathaniel ", arcNumber: "PFSA25400" },
  { firstName: "Hafeez", lastName: "Alasan", arcNumber: "PFSA25401" },
  {
    firstName: "Prince-Israel ",
    lastName: "Archibong ",
    arcNumber: "PFSA25402",
  },
  { firstName: "Utibeima ", lastName: "John ", arcNumber: "PFSA25403" },
  { firstName: "Roland ", lastName: "Effiong ", arcNumber: "PFSA25404" },
  { firstName: "BLESSING ", lastName: "ONWE", arcNumber: "PFSA25405" },
  { firstName: "Ebuka ", lastName: "Ugochukwu ", arcNumber: "PFSA25406" },
  { firstName: "MATILDA ", lastName: "NWUSULOR ", arcNumber: "PFSA25407" },
  { firstName: "Divine-Favour ", lastName: "Etuk", arcNumber: "PFSA25408" },
  { firstName: "Angela ", lastName: "Patrick", arcNumber: "PFSA25409" },
  { firstName: "Anderson ", lastName: "Igoru ", arcNumber: "PFSA25410" },
  { firstName: "Amen ", lastName: "Charles", arcNumber: "PFSA25411" },
  { firstName: "Amarachi ", lastName: "Don-Ogwudu ", arcNumber: "PFSA25412" },
  { firstName: "Okondu ", lastName: "Toochukwu ", arcNumber: "PFSA25413" },
  { firstName: "Stephen ", lastName: "Duru ", arcNumber: "PFSA25414" },
  { firstName: "Mabel ", lastName: "Ekunyi ", arcNumber: "PFSA25415" },
  { firstName: "Paul ", lastName: "Okosun ", arcNumber: "PFSA25416" },
  { firstName: "Philip", lastName: "Ezeonyebuchi ", arcNumber: "PFSA25417" },
  { firstName: "Igwilo", lastName: "Paul", arcNumber: "PFSA25418" },
  { firstName: "Destiny", lastName: "Ogbonnaya", arcNumber: "PFSA25419" },
  { firstName: "Favour I", lastName: "Ifeanyi ", arcNumber: "PFSA25420" },
  { firstName: "Asomteba", lastName: "Winner", arcNumber: "PFSA25421" },
  { firstName: "Solomon", lastName: "Udo", arcNumber: "PFSA25422" },
  { firstName: "Amarachukwu ", lastName: "Okafor ", arcNumber: "PFSA25423" },
  { firstName: "Emmanuel ", lastName: "Agbai ", arcNumber: "PFSA25424" },
  { firstName: "Chisom ", lastName: "Agugua", arcNumber: "PFSA25425" },
  { firstName: "UTUTU", lastName: "PERPETUAL ", arcNumber: "PFSA25426" },
  { firstName: "Emmanuel ", lastName: "Ekeh", arcNumber: "PFSA25427" },
  { firstName: "Makwuochukwu ", lastName: "Edeh ", arcNumber: "PFSA25428" },
  { firstName: "Victoria", lastName: "Nwele", arcNumber: "PFSA25429" },
  { firstName: "Ifiokobong ", lastName: "Udoidung", arcNumber: "PFSA25430" },
  { firstName: "Raphael ", lastName: "Ahiwe ", arcNumber: "PFSA25431" },
  { firstName: "Chideraa", lastName: "Onwe", arcNumber: "PFSA25432" },
  { firstName: "Chimnoya ", lastName: "Okpara", arcNumber: "PFSA25433" },
  { firstName: "Favour ", lastName: "Sunday ", arcNumber: "PFSA25434" },
  { firstName: "Abasiokop", lastName: "Udoinyang ", arcNumber: "PFSA25435" },
  { firstName: "Nwafor ", lastName: "Chidera", arcNumber: "PFSA25436" },
  { firstName: "Chisom", lastName: "Onuorah", arcNumber: "PFSA25437" },
  { firstName: "Chisom", lastName: "Ezeh", arcNumber: "PFSA25438" },
  { firstName: "Dorcas", lastName: "Ogbonna ", arcNumber: "PFSA25439" },
  { firstName: "Grace ", lastName: "Garba", arcNumber: "PFSA25440" },
  { firstName: "Chidike ", lastName: "SHADRACH ", arcNumber: "PFSA25441" },
  { firstName: "OLUEBUBE", lastName: "AMAIZU", arcNumber: "PFSA25442" },
  { firstName: "NWOGWUGWU", lastName: "GOODNESS", arcNumber: "PFSA25443" },
  { firstName: "Amarachi", lastName: "Egwu-Chima", arcNumber: "PFSA25444" },
  { firstName: "Sunday ", lastName: "Ekpenyong ", arcNumber: "PFSA25445" },
  { firstName: "Precious", lastName: "Ayuba", arcNumber: "PFSA25446" },
  { firstName: "Uwaoma ", lastName: "Ifeoma ", arcNumber: "PFSA25447" },
  { firstName: "Gift", lastName: "Moses", arcNumber: "PFSA25448" },
  { firstName: "Stanley ", lastName: "Jackson ", arcNumber: "PFSA25449" },
  { firstName: "Eke ", lastName: "Nnedinso ", arcNumber: "PFSA25450" },
  { firstName: "Ben ", lastName: "Imeh", arcNumber: "PFSA25451" },
  { firstName: "Elijah ", lastName: "Mmesoma ", arcNumber: "PFSA25452" },
  { firstName: "Emmanuella", lastName: "Onwe", arcNumber: "PFSA25453" },
  { firstName: "Christian ", lastName: "Ebubechukwu ", arcNumber: "PFSA25454" },
  { firstName: "ERIKAN ", lastName: "ALPHONSUS ", arcNumber: "PFSA25455" },
  { firstName: "Agbo ", lastName: "Chinago ", arcNumber: "PFSA25456" },
  { firstName: "Nsikan ", lastName: "Benjamin ", arcNumber: "PFSA25457" },
  { firstName: "Ukwueze", lastName: "Ginikachi", arcNumber: "PFSA25458" },
  { firstName: "Babalola ", lastName: "Enioluwa ", arcNumber: "PFSA25459" },
  { firstName: "Victor ", lastName: "Charlie ", arcNumber: "PFSA25460" },
  { firstName: "JOY", lastName: "OBODOIKE ", arcNumber: "PFSA25461" },
  { firstName: "DORIS", lastName: "EZENMA ", arcNumber: "PFSA25462" },
  { firstName: "Promise ", lastName: "Havillah ", arcNumber: "PFSA25463" },
  { firstName: "PROSPER ", lastName: "IBEJI ", arcNumber: "PFSA25464" },
  { firstName: "Ebenezer ", lastName: "Christopher ", arcNumber: "PFSA25465" },
  { firstName: "Augustus ", lastName: "Nwosiri ", arcNumber: "PFSA25466" },
  { firstName: "Kezia ", lastName: "Ayodele", arcNumber: "PFSA25467" },
  { firstName: "Excel", lastName: "Orove", arcNumber: "PFSA25468" },
  { firstName: "Chukwugozie", lastName: "Muoghallu", arcNumber: "PFSA25469" },
  { firstName: "Kingsley", lastName: "Ezuluike", arcNumber: "PFSA25470" },
  { firstName: "Comfort ", lastName: "Bassey", arcNumber: "PFSA25471" },
  { firstName: "Praise", lastName: "Osifo ", arcNumber: "PFSA25472" },
  { firstName: "Happiness", lastName: "Ichie", arcNumber: "PFSA25473" },
  { firstName: "Ogbebor", lastName: "Etinosa", arcNumber: "PFSA25474" },
  { firstName: "Victor ", lastName: "Mba", arcNumber: "PFSA25475" },
  { firstName: "Blessing ", lastName: "Johnson ", arcNumber: "PFSA25476" },
  { firstName: "Iruoma ", lastName: "Nwachineke", arcNumber: "PFSA25477" },
  { firstName: "Chukwuebuka ", lastName: "Aju", arcNumber: "PFSA25478" },
  { firstName: "Precious ", lastName: "Echofu", arcNumber: "PFSA25479" },
  { firstName: "Ozonweke ", lastName: "Somtochukwu ", arcNumber: "PFSA25480" },
  { firstName: "Dickson ", lastName: "Adorable ", arcNumber: "PFSA25481" },
  { firstName: "Amarachi ", lastName: "Anyim", arcNumber: "PFSA25482" },
  { firstName: "Clinton ", lastName: "Nwaigwe ", arcNumber: "PFSA25483" },
  { firstName: "Victor ", lastName: "Sunday", arcNumber: "PFSA25484" },
  { firstName: "Divine", lastName: "Emmanuel", arcNumber: "PFSA25485" },
  { firstName: "Ikpenyi ", lastName: "Alphonsus ", arcNumber: "PFSA25486" },
  { firstName: "Ataimabasi ", lastName: "Okon", arcNumber: "PFSA25487" },
  { firstName: "CALEB", lastName: "EDUGWU", arcNumber: "PFSA25488" },
  {
    firstName: "Ebiegberi-emi ",
    lastName: "Emiemokumo ",
    arcNumber: "PFSA25489",
  },
  { firstName: "Treasure", lastName: "Okoro ", arcNumber: "PFSA25490" },
  { firstName: "Godswill ", lastName: "Ugwu ", arcNumber: "PFSA25491" },
  { firstName: "Divine-grace ", lastName: "Afamefune", arcNumber: "PFSA25492" },
  { firstName: "Ugwu", lastName: "Oluebube ", arcNumber: "PFSA25493" },
  { firstName: "David", lastName: "Agada", arcNumber: "PFSA25494" },
  {
    firstName: "Somosme ",
    lastName: "Ayebanoa-Digitemie ",
    arcNumber: "PFSA25495",
  },
  { firstName: "Emmanuel ", lastName: "Ukeje ", arcNumber: "PFSA25496" },
  { firstName: "Noble ", lastName: "Ifeanyi ", arcNumber: "PFSA25497" },
  { firstName: "Amasowoman ", lastName: "Peterhope ", arcNumber: "PFSA25498" },
  { firstName: "Colleth ", lastName: "Ozioko ", arcNumber: "PFSA25499" },
  { firstName: "Mfrekeabasi", lastName: "Essien", arcNumber: "PFSA25500" },
  { firstName: "Elaigwu ", lastName: "Ogeche ", arcNumber: "PFSA25501" },
  { firstName: "Chibuzo ", lastName: "Nlewedum ", arcNumber: "PFSA25502" },
  { firstName: "Okoruwa ", lastName: "Ebemhen ", arcNumber: "PFSA25503" },
  { firstName: "Genevieve ", lastName: "Nwaneri ", arcNumber: "PFSA25504" },
  { firstName: "Onyinyechi ", lastName: "Ogbonna ", arcNumber: "PFSA25505" },
  { firstName: "PETER ", lastName: "OGBAJI ", arcNumber: "PFSA25506" },
  { firstName: "Joy", lastName: "Okoh ", arcNumber: "PFSA25507" },
  { firstName: "Chimeziri ", lastName: "Joan", arcNumber: "PFSA25508" },
  { firstName: "Onyenkachi ", lastName: "Kanu", arcNumber: "PFSA25509" },
  { firstName: "Favour", lastName: "Osazuwa", arcNumber: "PFSA25510" },
  { firstName: "Nwolisa-Azi ", lastName: "Shecaniah ", arcNumber: "PFSA25511" },
  { firstName: "Chidinma ", lastName: "Umeigbo ", arcNumber: "PFSA25512" },
  { firstName: "Jemimah ", lastName: "Iguisi", arcNumber: "PFSA25513" },
  { firstName: "Ifediegwu ", lastName: "Joan ", arcNumber: "PFSA25514" },
  { firstName: "Kufre ", lastName: "Archibong", arcNumber: "PFSA25515" },
  { firstName: "Chukwudi ", lastName: "Francis ", arcNumber: "PFSA25516" },
  { firstName: "Nnakenyi ", lastName: "Praise ", arcNumber: "PFSA25517" },
  { firstName: "Chioma ", lastName: "Chidiobi ", arcNumber: "PFSA25518" },
  { firstName: "Nwachi", lastName: "Precious", arcNumber: "PFSA25519" },
  { firstName: "JOY", lastName: "EFEGHAJE ", arcNumber: "PFSA25520" },
  { firstName: "Duke ", lastName: "Okechukwu ", arcNumber: "PFSA25521" },
  { firstName: "Chinazo ", lastName: "Ejezie ", arcNumber: "PFSA25522" },
  { firstName: "Joseph", lastName: "Umoh", arcNumber: "PFSA25523" },
  { firstName: "Faith ", lastName: "Mazi ", arcNumber: "PFSA25524" },
  { firstName: "Chiadikobi ", lastName: "Zimuzor ", arcNumber: "PFSA25525" },
  { firstName: "Anyanwu ", lastName: "Collins", arcNumber: "PFSA25526" },
  { firstName: "Akachukwu ", lastName: "Okafor", arcNumber: "PFSA25527" },
  { firstName: "David ", lastName: "Richard ", arcNumber: "PFSA25528" },
  { firstName: "Nnanna ", lastName: "Onyike", arcNumber: "PFSA25529" },
  { firstName: "Julius ", lastName: "Omede ", arcNumber: "PFSA25530" },
  { firstName: "Abiola ", lastName: "Shokeye ", arcNumber: "PFSA25531" },
  { firstName: "Wisdom", lastName: "Etim", arcNumber: "PFSA25532" },
  { firstName: "Miracle ", lastName: "Obioha", arcNumber: "PFSA25533" },
  { firstName: "OYIGA ", lastName: "VINCENT ", arcNumber: "PFSA25534" },
  { firstName: "David", lastName: "Obi", arcNumber: "PFSA25535" },
  { firstName: "GODSW hiILL", lastName: "OKO", arcNumber: "PFSA25536" },
  { firstName: "Jubachukwu ", lastName: "Blessing", arcNumber: "PFSA25537" },
  { firstName: "Bright ", lastName: "Amadi ", arcNumber: "PFSA25538" },
  { firstName: "Nwachukwu ", lastName: "Gospel ", arcNumber: "PFSA25539" },
  { firstName: "Chizaram ", lastName: "Atasie ", arcNumber: "PFSA25540" },
  { firstName: "OKONKWO ", lastName: "IFUNANYA", arcNumber: "PFSA25541" },
  { firstName: "Treasure ", lastName: "Arogo ", arcNumber: "PFSA25542" },
  { firstName: "Joy ", lastName: "Jonathan ", arcNumber: "PFSA25543" },
  { firstName: "Eziamaka ", lastName: "Godson", arcNumber: "PFSA25544" },
  { firstName: "Nwafor ", lastName: "Gabriel ", arcNumber: "PFSA25545" },
  { firstName: "Unwana ", lastName: "Sunday ", arcNumber: "PFSA25546" },
  { firstName: "GOODLUCK ", lastName: "ALFRED ", arcNumber: "PFSA25547" },
  { firstName: "SAMUEL", lastName: "Nwachukwu ", arcNumber: "PFSA25548" },
  { firstName: "Happiness ", lastName: "John ", arcNumber: "PFSA25549" },
  { firstName: "Precious", lastName: "Christopher", arcNumber: "PFSA25550" },
  { firstName: "Daniel ", lastName: "Oluoma ", arcNumber: "PFSA25551" },
  { firstName: "Temilola ", lastName: "Ayodele ", arcNumber: "PFSA25552" },
  { firstName: "Dabere", lastName: "Okoli", arcNumber: "PFSA25553" },
  { firstName: "Joy", lastName: "Agbo", arcNumber: "PFSA25554" },
  { firstName: "DIVINE", lastName: "OKO", arcNumber: "PFSA25555" },
  { firstName: "Esther ", lastName: "Bitrus ", arcNumber: "PFSA25556" },
  { firstName: "Chiemerie ", lastName: "Ugwu ", arcNumber: "PFSA25557" },
  { firstName: "CHINAZA", lastName: "NWUGWU", arcNumber: "PFSA25558" },
  { firstName: "IDONGESIT", lastName: "UDO", arcNumber: "PFSA25559" },
  { firstName: "Divine", lastName: "Anokwuru", arcNumber: "PFSA25560" },
  { firstName: "Francis ", lastName: "Amudiegwu ", arcNumber: "PFSA25561" },
  { firstName: "Emmanuella ", lastName: "Augustine ", arcNumber: "PFSA25562" },
  { firstName: "Ini-iso", lastName: "Essien", arcNumber: "PFSA25563" },
  { firstName: "Chinenye ", lastName: "Iloabuchi ", arcNumber: "PFSA25564" },
  { firstName: "ODOABUCHI ", lastName: "NKASIOBI ", arcNumber: "PFSA25565" },
  { firstName: "Ebakabasi ", lastName: "Ekpedoho ", arcNumber: "PFSA25566" },
  { firstName: "Chinaza ", lastName: "EZE ", arcNumber: "PFSA25567" },
  { firstName: "Omitade ", lastName: "Fidelix ", arcNumber: "PFSA25568" },
  { firstName: "Uwakmfon ", lastName: "Ekarika ", arcNumber: "PFSA25569" },
  { firstName: "MALACHY", lastName: "OZIOKO", arcNumber: "PFSA25570" },
  { firstName: "Blessing", lastName: "Udenson", arcNumber: "PFSA25571" },
  { firstName: "Chiagoziem ", lastName: "Chikwelu", arcNumber: "PFSA25572" },
  { firstName: "Uduak ", lastName: "Archibong ", arcNumber: "PFSA25573" },
  { firstName: "Princess ", lastName: "Enwereji ", arcNumber: "PFSA25574" },
  { firstName: "Michael ", lastName: "Ikpenyi ", arcNumber: "PFSA25575" },
  { firstName: "GRACE", lastName: "ORJI", arcNumber: "PFSA25576" },
  { firstName: "Rosemary ", lastName: "Edem", arcNumber: "PFSA25577" },
  {
    firstName: "Chinazaekpere ",
    lastName: "Mmaduabuchi ",
    arcNumber: "PFSA25578",
  },
  { firstName: "Benjamin ", lastName: "Iduma ", arcNumber: "PFSA25579" },
  { firstName: "Divinefavour ", lastName: "Ezurike ", arcNumber: "PFSA25580" },
  { firstName: "Eziaku ", lastName: "Enwereuzo ", arcNumber: "PFSA25581" },
  { firstName: "Ifeyemi ", lastName: "Ayomide ", arcNumber: "PFSA25582" },
  { firstName: "Uchechi ", lastName: "Anaele ", arcNumber: "PFSA25583" },
  { firstName: "Ebube ", lastName: "Eze", arcNumber: "PFSA25584" },
  { firstName: "Umoekoyo ", lastName: "Essang ", arcNumber: "PFSA25585" },
  { firstName: "Goodness", lastName: "Ifediaso", arcNumber: "PFSA25586" },
  { firstName: "Elijah ", lastName: "Sunday ", arcNumber: "PFSA25587" },
  { firstName: "Imobighe ", lastName: "Barnabas ", arcNumber: "PFSA25588" },
  { firstName: "Chinedu ", lastName: "Ezugworie", arcNumber: "PFSA25589" },
  { firstName: "PROSPER", lastName: "BARNABAS ", arcNumber: "PFSA25590" },
  { firstName: "Mercy ", lastName: "Edward ", arcNumber: "PFSA25591" },
  { firstName: "Rita", lastName: "Ibekwe ", arcNumber: "PFSA25592" },
  { firstName: "Kesiye", lastName: "Amos", arcNumber: "PFSA25593" },
  { firstName: "ADUBUOLA ", lastName: "FESTUS ", arcNumber: "PFSA25594" },
  { firstName: "Ohuoba", lastName: "Osinachi", arcNumber: "PFSA25595" },
  { firstName: "Benita", lastName: "Amadike", arcNumber: "PFSA25596" },
  { firstName: "Nsikan ", lastName: "Sunday ", arcNumber: "PFSA25597" },
  { firstName: "Favour", lastName: "Mmaduabuchi", arcNumber: "PFSA25598" },
  { firstName: "Prosper ", lastName: "Oko", arcNumber: "PFSA25599" },
  { firstName: "Anthony ", lastName: " Nwosu", arcNumber: "PFSA25600" },
  { firstName: "Kelechi ", lastName: "Lawrence ", arcNumber: "PFSA25601" },
  { firstName: "ISRAEL ", lastName: "OSAGUMWENRO ", arcNumber: "PFSA25602" },
  { firstName: "Oladele", lastName: "Odunayo ", arcNumber: "PFSA25603" },
  { firstName: "Divine ", lastName: "Wilson ", arcNumber: "PFSA25604" },
  { firstName: "Jessica", lastName: "Alum", arcNumber: "PFSA25605" },
  { firstName: "Sarah ", lastName: "Inengite ", arcNumber: "PFSA25606" },
  { firstName: "Kayode ", lastName: "Oluwoyo ", arcNumber: "PFSA25607" },
  { firstName: "MONDAY ", lastName: "ELEBE ", arcNumber: "PFSA25608" },
  { firstName: "Prosper", lastName: "Onofan", arcNumber: "PFSA25609" },
  { firstName: "Lemuel", lastName: "Idoniboye", arcNumber: "PFSA25610" },
  { firstName: "Chijioke ", lastName: "Chukwunwendu ", arcNumber: "PFSA25611" },
  { firstName: "Oserekpamen ", lastName: "Ogbidi", arcNumber: "PFSA25612" },
  { firstName: "David", lastName: "Etim", arcNumber: "PFSA25613" },
  { firstName: "Benita ", lastName: "ChukwuAjah ", arcNumber: "PFSA25614" },
  { firstName: "Christabel", lastName: "Memandi", arcNumber: "PFSA25615" },
  { firstName: "Victor", lastName: "Sanya", arcNumber: "PFSA25616" },
  { firstName: "Daniel ", lastName: "Etim", arcNumber: "PFSA25617" },
  { firstName: "Enoima ", lastName: "Rudolf", arcNumber: "PFSA25618" },
  { firstName: "OGBAJI ", lastName: "Umene ", arcNumber: "PFSA25619" },
  { firstName: "Ofon", lastName: "Jonah", arcNumber: "PFSA25620" },
  { firstName: "Joshua ", lastName: "Udom", arcNumber: "PFSA25621" },
  { firstName: "Marvellous ", lastName: "Okparanma ", arcNumber: "PFSA25622" },
  { firstName: "Joshua ", lastName: "Agboola ", arcNumber: "PFSA25623" },
  { firstName: "Onyekelu ", lastName: "Blessing ", arcNumber: "PFSA25624" },
  { firstName: "Ugbaja ", lastName: "Chinenye", arcNumber: "PFSA25625" },
  { firstName: "ELIJAH", lastName: "ANYANWU ", arcNumber: "PFSA25626" },
  { firstName: "Gift", lastName: "Edeh", arcNumber: "PFSA25627" },
  { firstName: "Harmony ", lastName: "Hillary ", arcNumber: "PFSA25628" },
  { firstName: "Abasifreke", lastName: "Jonah ", arcNumber: "PFSA25629" },
  { firstName: "Precious ", lastName: "Uchechukwu ", arcNumber: "PFSA25630" },
  { firstName: "Olaniyan ", lastName: "Adeola ", arcNumber: "PFSA25631" },
  { firstName: "Ifeoluwa ", lastName: "Lawrence ", arcNumber: "PFSA25632" },
  { firstName: "Okafor ", lastName: "Lilian ", arcNumber: "PFSA25633" },
  { firstName: "BENJAMIN ", lastName: "UDUGBESI ", arcNumber: "PFSA25634" },
  {
    firstName: "Chukwumeucheya ",
    lastName: "Emmanuel ",
    arcNumber: "PFSA25635",
  },
  { firstName: "Miracle ", lastName: "Alari ", arcNumber: "PFSA25636" },
  { firstName: "Alice", lastName: "Aja-Onu ", arcNumber: "PFSA25637" },
  { firstName: "Chidimma", lastName: "Udeh", arcNumber: "PFSA25638" },
  { firstName: "Ayorinde ", lastName: "Emmanuel", arcNumber: "PFSA25639" },
  { firstName: "Amarachi ", lastName: "Ogbonna", arcNumber: "PFSA25640" },
  {
    firstName: "Blessing ",
    lastName: "Agugua-Ernest ",
    arcNumber: "PFSA25641",
  },
  { firstName: " Obiefuna ", lastName: "Favour", arcNumber: "PFSA25642" },
  {
    firstName: "Michael ",
    lastName: "George-Shadrach ",
    arcNumber: "PFSA25643",
  },
  { firstName: "Ifeyemi ", lastName: "Favour ", arcNumber: "PFSA25644" },
  { firstName: "Oluchukwu", lastName: "Idoko", arcNumber: "PFSA25645" },
  { firstName: "Marvellous ", lastName: "Afolabi ", arcNumber: "PFSA25646" },
  { firstName: "Prosper", lastName: "Goodhope", arcNumber: "PFSA25647" },
  { firstName: "Oluwaseyi ", lastName: "Owolabi ", arcNumber: "PFSA25648" },
  { firstName: "Boluwatife", lastName: "Idowu ", arcNumber: "PFSA25649" },
  { firstName: "Ebubechukwu ", lastName: "Benedicta ", arcNumber: "PFSA25650" },
  { firstName: "Ebelechukwu ", lastName: "Nwabia", arcNumber: "PFSA25651" },
  { firstName: "Josiah", lastName: "Ndubueze", arcNumber: "PFSA25652" },
  { firstName: "Favour ", lastName: "Obobo ", arcNumber: "PFSA25653" },
  { firstName: "Otu", lastName: "Ufuoma ", arcNumber: "PFSA25654" },
  { firstName: "Sophia ", lastName: "Peter-Egbujuo ", arcNumber: "PFSA25655" },
  { firstName: "Joshua", lastName: "Mbamara ", arcNumber: "PFSA25656" },
  { firstName: "Inibehe ", lastName: "Thomas ", arcNumber: "PFSA25657" },
  { firstName: "Israel ", lastName: "Reuben ", arcNumber: "PFSA25658" },
  { firstName: "Dennis ", lastName: "Raymond ", arcNumber: "PFSA25659" },
  { firstName: "Ifeanyichukwu", lastName: "Emmanuel", arcNumber: "PFSA25660" },
  { firstName: "Mary", lastName: "Chukwudile ", arcNumber: "PFSA25661" },
  { firstName: "Goodness", lastName: "Okoro", arcNumber: "PFSA25662" },
  { firstName: "Emmanuel ", lastName: "Robert", arcNumber: "PFSA25663" },
  { firstName: "Prosper ", lastName: "Ide", arcNumber: "PFSA25664" },
  { firstName: "Chiagozie", lastName: "Mbah", arcNumber: "PFSA25665" },
  { firstName: "Peter ", lastName: "Ama", arcNumber: "PFSA25666" },
  { firstName: "Emmanuel", lastName: "Ugwuanyi", arcNumber: "PFSA25667" },
  { firstName: "Paul", lastName: "Damkor ", arcNumber: "PFSA25668" },
  { firstName: "Aniako", lastName: "Favour", arcNumber: "PFSA25669" },
  { firstName: "Isaac", lastName: "Isah", arcNumber: "PFSA25670" },
  { firstName: "Norah ", lastName: "Okonessien ", arcNumber: "PFSA25671" },
  { firstName: "Christiana ", lastName: "Nwokocha ", arcNumber: "PFSA25672" },
  { firstName: "Jekoyemi ", lastName: "Victoria ", arcNumber: "PFSA25673" },
  { firstName: "Owouko ", lastName: "Urua ", arcNumber: "PFSA25674" },
  { firstName: "Favour ", lastName: "Iroaba ", arcNumber: "PFSA25675" },
  { firstName: "Nnamah", lastName: "Achinuke", arcNumber: "PFSA25676" },
  { firstName: "Onah", lastName: "Ukamaka ", arcNumber: "PFSA25677" },
  { firstName: "Sunday", lastName: "Blessing", arcNumber: "PFSA25678" },
  { firstName: "Tamunotonye", lastName: "Jumbo", arcNumber: "PFSA25679" },
  { firstName: "Uchechukwu ", lastName: "Amos", arcNumber: "PFSA25680" },
  { firstName: "Precious", lastName: "Nduka", arcNumber: "PFSA25681" },
  { firstName: "Ayomide ", lastName: "Oke", arcNumber: "PFSA25682" },
  { firstName: "Blessed ", lastName: "Ehiwe", arcNumber: "PFSA25683" },
  { firstName: "Umukoro ", lastName: "Oghenechucko ", arcNumber: "PFSA25684" },
  { firstName: "Nkem", lastName: "Akonyiro ", arcNumber: "PFSA25685" },
  { firstName: "Sunday", lastName: "Michael", arcNumber: "PFSA25686" },
  {
    firstName: "Godsability",
    lastName: "Ererezimena ",
    arcNumber: "PFSA25687",
  },
  { firstName: "David", lastName: "Mfon", arcNumber: "PFSA25688" },
  { firstName: "Osaruonamen ", lastName: "Ogbeide ", arcNumber: "PFSA25689" },
  { firstName: "Victor ", lastName: "Ejemba ", arcNumber: "PFSA25690" },
  { firstName: "Onyinye ", lastName: "Osunkwo ", arcNumber: "PFSA25691" },
  { firstName: "Igwe", lastName: "Godspower ", arcNumber: "PFSA25692" },
  { firstName: "Oluwatobiloba ", lastName: "Ariyo ", arcNumber: "PFSA25693" },
  { firstName: "Blessing ", lastName: "Ede", arcNumber: "PFSA25694" },
  { firstName: "Ogechukwu ", lastName: "Nnaji ", arcNumber: "PFSA25695" },
  { firstName: "Daberechi", lastName: "Okoh", arcNumber: "PFSA25696" },
  { firstName: "Areo", lastName: "Tijesulogo ", arcNumber: "PFSA25697" },
  { firstName: "Emuh", lastName: "Ifeoluwa ", arcNumber: "PFSA25698" },
  { firstName: "Rejoice ", lastName: "James ", arcNumber: "PFSA25699" },
  { firstName: "IGHOIFEWO ", lastName: "EMAMUZO ", arcNumber: "PFSA25700" },
  { firstName: "Iruoghene ", lastName: "Enameguonor ", arcNumber: "PFSA25701" },
  { firstName: "Aniekan ", lastName: "Akpan ", arcNumber: "PFSA25702" },
  { firstName: "Umoh", lastName: "Elijah ", arcNumber: "PFSA25703" },
  { firstName: "Kamdilichukwu", lastName: "Solomon", arcNumber: "PFSA25704" },
  { firstName: "Folusho ", lastName: "Bamgboye ", arcNumber: "PFSA25705" },
  { firstName: "Esther ", lastName: "Afolabi ", arcNumber: "PFSA25706" },
  { firstName: "Unwanabasi ", lastName: "Affiah ", arcNumber: "PFSA25707" },
  { firstName: "ezeji", lastName: "godswill", arcNumber: "PFSA25708" },
  { firstName: "Seth", lastName: "Ntebono", arcNumber: "PFSA25709" },
  { firstName: "Emmanuel ", lastName: "Ogunlehin ", arcNumber: "PFSA25710" },
  { firstName: "Nnayere ", lastName: "Ogbonnaya ", arcNumber: "PFSA25711" },
  { firstName: "Michael", lastName: "Salihu", arcNumber: "PFSA25712" },
  { firstName: "AFOLABI ", lastName: "IYINOLUWA ", arcNumber: "PFSA25713" },
  { firstName: "Blossom ", lastName: "Isaiah ", arcNumber: "PFSA25714" },
  { firstName: "Peter ", lastName: "Okwuchi ", arcNumber: "PFSA25715" },
  { firstName: "Paul", lastName: "Bilewumo ", arcNumber: "PFSA25716" },
  { firstName: "Ayomide", lastName: "Adekunle", arcNumber: "PFSA25717" },
  { firstName: "Prosper", lastName: "Iroegbu", arcNumber: "PFSA25718" },
  { firstName: "Blessing", lastName: "Asuquo", arcNumber: "PFSA25719" },
  { firstName: "Joshua", lastName: "Ogah ", arcNumber: "PFSA25720" },
  { firstName: "Erasmus ", lastName: "Eromosele ", arcNumber: "PFSA25721" },
  { firstName: "IBEKWE ", lastName: "CHIEDOZIE ", arcNumber: "PFSA25722" },
  { firstName: "Obaike ", lastName: "Obaike ", arcNumber: "PFSA25723" },
  { firstName: "Clinton", lastName: "Omoyemwense ", arcNumber: "PFSA25724" },
  { firstName: "DivineFavour ", lastName: "Nwaneli ", arcNumber: "PFSA25725" },
  { firstName: "Prince ", lastName: "Patrick ", arcNumber: "PFSA25726" },
  { firstName: "Daniella ", lastName: "Usiade ", arcNumber: "PFSA25727" },
  { firstName: "Believe ", lastName: "Iwomi ", arcNumber: "PFSA25728" },
  { firstName: "DESTINY ", lastName: "AKPOTOBORE ", arcNumber: "PFSA25729" },
  { firstName: "Evidence ", lastName: "Chukwukere ", arcNumber: "PFSA25730" },
  { firstName: "Ebenezer ", lastName: "Atsaboghena ", arcNumber: "PFSA25731" },
  { firstName: "Winner", lastName: "Jeremiah ", arcNumber: "PFSA25732" },
  {
    firstName: "Chinemelum ",
    lastName: "Ifeanyichukwu ",
    arcNumber: "PFSA25733",
  },
  { firstName: "David ", lastName: "Ikuomola ", arcNumber: "PFSA25734" },
  { firstName: "Michael ", lastName: "Kalu ", arcNumber: "PFSA25735" },
  { firstName: "Oby", lastName: "Christina ", arcNumber: "PFSA25736" },
  { firstName: "OSAYUWARE", lastName: "AIRHIAVBERE", arcNumber: "PFSA25737" },
  { firstName: "Favour ", lastName: "Ekop ", arcNumber: "PFSA25738" },
  { firstName: "Unwana ", lastName: "John", arcNumber: "PFSA25739" },
  { firstName: "Obieze", lastName: "Chimmuanya ", arcNumber: "PFSA25740" },
  { firstName: "Edet ", lastName: "Prosper", arcNumber: "PFSA25741" },
  { firstName: "Enwonobong ", lastName: "Simonson", arcNumber: "PFSA25742" },
  { firstName: "Ifeanyichukwu ", lastName: "Pius", arcNumber: "PFSA25743" },
  { firstName: "EMMANUEL", lastName: "OVIAWE", arcNumber: "PFSA25744" },
  { firstName: "ENYENAM ", lastName: "IBANGA ", arcNumber: "PFSA25745" },
  { firstName: "Ajagbe", lastName: "Oluwafunmilola", arcNumber: "PFSA25746" },
  { firstName: "Freeborn ", lastName: "Joshua ", arcNumber: "PFSA25747" },
  { firstName: "Ewo", lastName: "Ihechimeredinma", arcNumber: "PFSA25748" },
  { firstName: "ODAH", lastName: "CHINENYE", arcNumber: "PFSA25749" },
  { firstName: "Rejoice ", lastName: "David ", arcNumber: "PFSA25750" },
  { firstName: "Onwukanjor ", lastName: "Ikenna ", arcNumber: "PFSA25751" },
];

// Function to validate the ARC number format and range
function isValidARCFormat(arcNumber) {
  // Remove any spaces and convert to uppercase
  arcNumber = arcNumber.trim();

  // Check if ARC matches the pattern PFSA25XXX
  const arcPattern = /^PFSA25(\d{3})$/;
  const match = arcNumber.match(arcPattern);

  if (!match) {
    return false;
  }

  // Extract the numeric part and check if it's in the valid range
  const numericPart = parseInt(match[1], 10);
  const fullNumber = 25000 + numericPart;

  // Check if the number is in range 25001 to 25751
  return fullNumber >= 25001 && fullNumber <= 25751;
}

// Function to normalize names for comparison
function normalizeName(name) {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

// Function to validate person credentials
function validatePerson(firstName, lastName, arcNumber) {
  // Normalize inputs
  const normalizedFirstName = normalizeName(firstName);
  const normalizedLastName = normalizeName(lastName);
  const normalizedARC = arcNumber.trim();

  // Check if person exists in authorized list
  return authorizedPersons.some(
    (person) =>
      normalizeName(person.firstName) === normalizedFirstName &&
      normalizeName(person.lastName) === normalizedLastName &&
      person.arcNumber === normalizedARC
  );
}

// Function to show messages with animation
function showMessage(text, isError = false) {
  const messageEl = document.getElementById("message");
  messageEl.textContent = text;
  messageEl.className = `message ${
    isError ? "error-message" : "success-message"
  } show`;

  // Hide message after 5 seconds
  setTimeout(() => {
    messageEl.classList.remove("show");
  }, 5000);
}

// Main validation function
function validateAccess() {
  const firstNameInput = document.getElementById("firstNameInput");
  const lastNameInput = document.getElementById("lastNameInput");
  const arcNumberInput = document.getElementById("arcNumberInput");

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const arcNumber = arcNumberInput.value.trim();

  // Check if all fields are filled
  if (!firstName) {
    showMessage("Please enter your first name.", true);
    firstNameInput.focus();
    return;
  }

  if (!lastName) {
    showMessage("Please enter your last name.", true);
    lastNameInput.focus();
    return;
  }

  if (!arcNumber) {
    showMessage("Please enter your ARC number.", true);
    arcNumberInput.focus();
    return;
  }

  // Validate ARC format first
  if (!isValidARCFormat(arcNumber)) {
    showMessage(
      "❌ Invalid ARC number format. Please check and try again.",
      true
    );
    arcNumberInput.value = "";
    arcNumberInput.focus();
    return;
  }

  // Validate person credentials
  if (validatePerson(firstName, lastName, arcNumber)) {
    // Credentials are valid - reveal content
    showMessage(`✅ Access granted! Welcome, ${firstName} ${lastName}.`, false);

    // Hide the form and show protected content
    setTimeout(() => {
      document.getElementById("accessForm").style.display = "none";
      document.getElementById("protectedContent").classList.add("revealed");
    }, 1000);
  } else {
    // Credentials don't match
    showMessage(
      "❌ Access denied. Your details do not match our records.",
      true
    );
    // Clear sensitive information
    arcNumberInput.value = "";
    firstNameInput.focus();
  }
}

// Function to reset and lock content again
function resetAccess() {
  document.getElementById("accessForm").style.display = "block";
  document.getElementById("protectedContent").classList.remove("revealed");
  document.getElementById("firstNameInput").value = "";
  document.getElementById("lastNameInput").value = "";
  document.getElementById("arcNumberInput").value = "";
  document.getElementById("message").classList.remove("show");
}

// Allow Enter key to submit from any input field
function handleKeyPress(e) {
  if (e.key === "Enter") {
    validateAccess();
  }
}

// Add event listeners for Enter key
document
  .getElementById("firstNameInput")
  .addEventListener("keypress", handleKeyPress);
document
  .getElementById("lastNameInput")
  .addEventListener("keypress", handleKeyPress);
document
  .getElementById("arcNumberInput")
  .addEventListener("keypress", handleKeyPress);

// Auto-format ARC input as user types
document
  .getElementById("arcNumberInput")
  .addEventListener("input", function (e) {
    let value = e.target.value.replace(/[^A-Z0-9]/g, "");

    // Limit to 9 characters max
    if (value.length > 9) {
      value = value.substring(0, 9);
    }

    e.target.value = value;
  });

// Auto-format name inputs (capitalize first letter of each word)
function formatNameInput(inputElement) {
  inputElement.addEventListener("input", function (e) {
    let value = e.target.value;

    // Allow only letters, spaces, hyphens, and apostrophes
    value = value.replace(/[^a-zA-Z\s\-']/g, "");

    // Capitalize first letter of each word
    value = value.replace(/\b\w/g, (char) => char.toUpperCase());

    e.target.value = value;
  });
}

formatNameInput(document.getElementById("firstNameInput"));
formatNameInput(document.getElementById("lastNameInput"));

// Demo function for testing - you can remove this in production
function setDemoCredentials() {
  const demoPerson = authorizedPersons[0]; // Use first person in array
  document.getElementById("firstNameInput").value = demoPerson.firstName;
  document.getElementById("lastNameInput").value = demoPerson.lastName;
  document.getElementById("arcNumberInput").value = demoPerson.arcNumber;
}

// Add demo button (remove in production)
window.addEventListener("load", function () {
  const demoBtn = document.createElement("button");
  demoBtn.textContent = "Try Demo Credentials";
  demoBtn.style.cssText =
    "background: #9b59b6; color: white; border: none; padding: 8px 15px; border-radius: 15px; cursor: pointer; margin: 10px; font-size: 12px;";
  demoBtn.onclick = setDemoCredentials;
  document.querySelector(".access-form").appendChild(demoBtn);
});

// Add event listener to reveal button
const revealBtn = document.getElementById("unlockBtn");
if (revealBtn) {
  // Check if the element exists before adding event listener
  revealBtn.addEventListener("click", function () {
    validateAccess();
  });
}
