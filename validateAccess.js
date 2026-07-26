// Database of authorized persons
const authorizedPersons = [
  { firstName: "Ndufuechi", lastName: "Chimezirim", arcNumber: "PFSA26001" },
  { firstName: "Thankgod", lastName: "Esom", arcNumber: "PFSA26002" },
  { firstName: "Omaka", lastName: "Nwefihe", arcNumber: "PFSA26003" },
  { firstName: "Iwuchukwu", lastName: "Nmesoma", arcNumber: "PFSA26004" },
  { firstName: "Godwin", lastName: "Nnaoma", arcNumber: "PFSA26005" },
  { firstName: "Gift", lastName: "Ikogwe", arcNumber: "PFSA26006" },
  { firstName: "REJOICE", lastName: "OBADIKE", arcNumber: "PFSA26007" },
  { firstName: "David mark", lastName: "Okafor", arcNumber: "PFSA26008" },
  { firstName: "Koro", lastName: "Elohor", arcNumber: "PFSA26009" },
  { firstName: "Gospel", lastName: "Ikechukwu", arcNumber: "PFSA26010" },
  { firstName: "Prince", lastName: "Martins", arcNumber: "PFSA26011" },
  { firstName: "Ugochukwu", lastName: "Eze", arcNumber: "PFSA26012" },
  { firstName: "Christopher", lastName: "Zachariah", arcNumber: "PFSA26013" },
  { firstName: "Onoh", lastName: "Angel", arcNumber: "PFSA26014" },
  { firstName: "MADUABUCHI", lastName: "NWAZUPHU", arcNumber: "PFSA26015" },
  { firstName: "Eguonor Oghene", lastName: "Felix", arcNumber: "PFSA26016" },
  { firstName: "Prince", lastName: "Onyebuchi", arcNumber: "PFSA26017" },
  { firstName: "Tochukwu", lastName: "Ejiasa", arcNumber: "PFSA26018" },
  { firstName: "Sunday", lastName: "Kalu", arcNumber: "PFSA26019" },
  { firstName: "Abite", lastName: "Favour", arcNumber: "PFSA26020" },
  { firstName: "WINIFRED", lastName: "WILFRED", arcNumber: "PFSA26021" },
  { firstName: "Patrick", lastName: "Owogoga", arcNumber: "PFSA26022" },
  { firstName: "Okechukwu", lastName: "Darlington", arcNumber: "PFSA26023" },
  { firstName: "Udo", lastName: "Agwu", arcNumber: "PFSA26024" },
  { firstName: "Nweda", lastName: "Israel", arcNumber: "PFSA26025" },
  { firstName: "Onuoha", lastName: "Deborah", arcNumber: "PFSA26026" },
  { firstName: "Chukwuebuka", lastName: "Egwuonwu", arcNumber: "PFSA26027" },
  { firstName: "Iwunze", lastName: "Ngozi", arcNumber: "PFSA26028" },
  { firstName: "Benjamin", lastName: "Okwoli", arcNumber: "PFSA26029" },
  { firstName: "Nweke", lastName: "Osita", arcNumber: "PFSA26030" },
  { firstName: "Nwachukwu", lastName: "Chiemela", arcNumber: "PFSA26031" },
  { firstName: "Ugwu", lastName: "Evans", arcNumber: "PFSA26032" },
  { firstName: "Ogbu", lastName: "Wisdom", arcNumber: "PFSA26033" },
  { firstName: "Levi", lastName: "Delight", arcNumber: "PFSA26034" },
  { firstName: "Chikezie", lastName: "Tochi", arcNumber: "PFSA26035" },
  { firstName: "Angel", lastName: "UDENKWO", arcNumber: "PFSA26036" },
  { firstName: "Chidera", lastName: "Udenkwo", arcNumber: "PFSA26037" },
  { firstName: "GOODNESS", lastName: "CHIMAGILAM", arcNumber: "PFSA26038" },
  { firstName: "Ijioma", lastName: "Micha", arcNumber: "PFSA26039" },
  { firstName: "Christabel", lastName: "Onianwa", arcNumber: "PFSA26040" },
  { firstName: "Okorie", lastName: "Divine", arcNumber: "PFSA26041" },
  { firstName: "Nwankwo", lastName: "Adanna", arcNumber: "PFSA26042" },
  { firstName: "Prosper", lastName: "Oko", arcNumber: "PFSA26043" },
  { firstName: "Victor", lastName: "IGWE", arcNumber: "PFSA26044" },
  { firstName: "BelieveGod", lastName: "Amalachukwu", arcNumber: "PFSA26045" },
  { firstName: "Osita", lastName: "Sunny", arcNumber: "PFSA26046" },
  { firstName: "Divine", lastName: "Mbah", arcNumber: "PFSA26047" },
  { firstName: "Chinkem", lastName: "Eze", arcNumber: "PFSA26048" },
  { firstName: "Eze", lastName: "Odinakachukwu", arcNumber: "PFSA26049" },
  { firstName: "JOSHUA", lastName: "COLLINS", arcNumber: "PFSA26050" },
  { firstName: "Okwuma", lastName: "Blossom", arcNumber: "PFSA26051" },
  { firstName: "Ani", lastName: "Kosisochukwu", arcNumber: "PFSA26052" },
  { firstName: "Nnake", lastName: "Wiston", arcNumber: "PFSA26053" },
  { firstName: "Jacob", lastName: "Joseph", arcNumber: "PFSA26054" },
  { firstName: "Ifeanyichukwu", lastName: "Chibueze", arcNumber: "PFSA26055" },
  { firstName: "Reuben", lastName: "Marvelous", arcNumber: "PFSA26056" },
  { firstName: "Chibuike", lastName: "Onwe", arcNumber: "PFSA26057" },
  { firstName: "Chimkamma", lastName: "Uche", arcNumber: "PFSA26058" },
  { firstName: "Emmanuel", lastName: "Nneke", arcNumber: "PFSA26059" },
  { firstName: "Ene", lastName: "Ogbu", arcNumber: "PFSA26060" },
  { firstName: "Sylvia", lastName: "ALOZIE", arcNumber: "PFSA26061" },
  { firstName: "Prosper", lastName: "Hosea-Odimba", arcNumber: "PFSA26062" },
  { firstName: "Samuel", lastName: "Albert", arcNumber: "PFSA26063" },
  { firstName: "Emediong", lastName: "Chris", arcNumber: "PFSA26064" },
  { firstName: "Precious", lastName: "Thompson", arcNumber: "PFSA26065" },
  { firstName: "Precious", lastName: "Nyong", arcNumber: "PFSA26066" },
  { firstName: "Victoria", lastName: "Victor", arcNumber: "PFSA26067" },
  { firstName: "Adeniyi", lastName: "Judith", arcNumber: "PFSA26068" },
  { firstName: "Nte", lastName: "Nworie", arcNumber: "PFSA26069" },
  { firstName: "Emem-obong", lastName: "Udofia", arcNumber: "PFSA26070" },
  { firstName: "Ekanam", lastName: "Moses", arcNumber: "PFSA26071" },
  { firstName: "Etoroabasi", lastName: "NYA", arcNumber: "PFSA26072" },
  { firstName: "Esther", lastName: "Bassey", arcNumber: "PFSA26073" },
  { firstName: "Ifeanyi", lastName: "Christopher", arcNumber: "PFSA26074" },
  { firstName: "Innocent", lastName: "Ekeh", arcNumber: "PFSA26075" },
  { firstName: "Precious", lastName: "Akpan", arcNumber: "PFSA26076" },
  { firstName: "Obinna", lastName: "Chinecherem", arcNumber: "PFSA26077" },
  { firstName: "Uboho", lastName: "Paul", arcNumber: "PFSA26078" },
  { firstName: "UWAKMFON", lastName: "SAMUEL", arcNumber: "PFSA26079" },
  { firstName: "Covenant", lastName: "Essien", arcNumber: "PFSA26080" },
  { firstName: "Rita", lastName: "Okon", arcNumber: "PFSA26081" },
  { firstName: "Metimfonobong", lastName: "Akpan", arcNumber: "PFSA26082" },
  { firstName: "Jeremiah", lastName: "Umoke", arcNumber: "PFSA26083" },
  { firstName: "Arthur-Anthony", lastName: "Onwugbufor", arcNumber: "PFSA26084" },
  { firstName: "Anthonia", lastName: "Etok", arcNumber: "PFSA26085" },
  { firstName: "Divinemiracle", lastName: "Chinedum", arcNumber: "PFSA26086" },
  { firstName: "Godspower", lastName: "Umana", arcNumber: "PFSA26087" },
  { firstName: "Chinecherem", lastName: "Ogbonnaya", arcNumber: "PFSA26088" },
  { firstName: "Lemuel", lastName: "Bassey", arcNumber: "PFSA26089" },
  { firstName: "Spencer", lastName: "Chimaobi", arcNumber: "PFSA26090" },
  { firstName: "Ayibawomoemi", lastName: "Innocent", arcNumber: "PFSA26091" },
  { firstName: "Olabisi", lastName: "Idowu", arcNumber: "PFSA26092" },
  { firstName: "OGOSI", lastName: "IFEANYI", arcNumber: "PFSA26093" },
  { firstName: "Idarammi", lastName: "Obong", arcNumber: "PFSA26094" },
  { firstName: "Oritsematosan", lastName: "Eremoje", arcNumber: "PFSA26095" },
  { firstName: "Emmanuel", lastName: "Osadolor", arcNumber: "PFSA26096" },
  { firstName: "Oluwatofunmi", lastName: "Liasu", arcNumber: "PFSA26097" },
  { firstName: "Iniubong", lastName: "Sendan", arcNumber: "PFSA26098" },
  { firstName: "Favour", lastName: "Ike", arcNumber: "PFSA26099" },
  { firstName: "Silas", lastName: "Kalu", arcNumber: "PFSA26100" },
  { firstName: "Oyadonghan", lastName: "Believe", arcNumber: "PFSA26101" },
  { firstName: "Ogu", lastName: "Cherechi", arcNumber: "PFSA26102" },
  { firstName: "Chinakasimobi", lastName: "Nze", arcNumber: "PFSA26103" },
  { firstName: "Solomon", lastName: "Adejimi", arcNumber: "PFSA26104" },
  { firstName: "Samuel", lastName: "Adewoye", arcNumber: "PFSA26105" },
  { firstName: "Jeremiah", lastName: "Okereke", arcNumber: "PFSA26106" },
  { firstName: "Achebo", lastName: "Ojobamido", arcNumber: "PFSA26107" },
  { firstName: "Joshua", lastName: "Joshua", arcNumber: "PFSA26108" },
  { firstName: "Blessing", lastName: "John", arcNumber: "PFSA26109" },
  { firstName: "Oladipo, Tolulope Tobiloba", lastName: "Oladipo", arcNumber: "PFSA26110" },
  { firstName: "Juliana", lastName: "Bassey", arcNumber: "PFSA26111" },
  { firstName: "CHRISTIAN", lastName: "ONELE", arcNumber: "PFSA26112" },
  { firstName: "Favour", lastName: "Obaseki", arcNumber: "PFSA26113" },
  { firstName: "Favour", lastName: "Asuquo", arcNumber: "PFSA26114" },
  { firstName: "Osabiya", lastName: "Oluwakemisola", arcNumber: "PFSA26115" },
  { firstName: "Ezenwa", lastName: "Maobughichi", arcNumber: "PFSA26116" },
  { firstName: "Ikama", lastName: "Itooyio Ebenezer", arcNumber: "PFSA26117" },
  { firstName: "Chukwuemelie", lastName: "Ezeolu", arcNumber: "PFSA26118" },
  { firstName: "Richard", lastName: "Ejikeme", arcNumber: "PFSA26119" },
  { firstName: "Ruth", lastName: "Tommy", arcNumber: "PFSA26120" },
  { firstName: "NNAMUCHI", lastName: "DESTINY", arcNumber: "PFSA26121" },
  { firstName: "Dennis", lastName: "Raymond", arcNumber: "PFSA26122" },
  { firstName: "Chimbuchi", lastName: "Damian", arcNumber: "PFSA26123" },
  { firstName: "Okolie", lastName: "Nsochukwu", arcNumber: "PFSA26124" },
  { firstName: "Nwankwo", lastName: "Chinagorom", arcNumber: "PFSA26125" },
  { firstName: "Agu", lastName: "Divine", arcNumber: "PFSA26126" },
  { firstName: "Oyare", lastName: "Godwin", arcNumber: "PFSA26127" },
  { firstName: "Olamide", lastName: "Feyijinmi", arcNumber: "PFSA26128" },
  { firstName: "Prisca", lastName: "Agwu", arcNumber: "PFSA26129" },
  { firstName: "Osieta", lastName: "Enoch", arcNumber: "PFSA26130" },
  { firstName: "Oluebube", lastName: "Moses", arcNumber: "PFSA26131" },
  { firstName: "Covenant", lastName: "Uwah", arcNumber: "PFSA26132" },
  { firstName: "Anietie", lastName: "Denny", arcNumber: "PFSA26133" },
  { firstName: "Comfort", lastName: "Okon", arcNumber: "PFSA26134" },
  { firstName: "Utibeima", lastName: "Obo", arcNumber: "PFSA26135" },
  { firstName: "Emmanuel", lastName: "Ikon", arcNumber: "PFSA26136" },
  { firstName: "Nnawuihe", lastName: "Emmanuela", arcNumber: "PFSA26137" },
  { firstName: "Chinedu", lastName: "Obianuju", arcNumber: "PFSA26138" },
  { firstName: "Abasifreke", lastName: "Akpan", arcNumber: "PFSA26139" },
  { firstName: "Darlene", lastName: "Nwogu", arcNumber: "PFSA26140" },
  { firstName: "Glory", lastName: "Udoh", arcNumber: "PFSA26141" },
  { firstName: "Aigbe", lastName: "Olivia", arcNumber: "PFSA26142" },
  { firstName: "Elodimuo", lastName: "Precious", arcNumber: "PFSA26143" },
  { firstName: "Nnamani", lastName: "Chimudindu", arcNumber: "PFSA26144" },
  { firstName: "Oluwapelumi", lastName: "Ajewole", arcNumber: "PFSA26145" },
  { firstName: "Emmanuel", lastName: "Obot", arcNumber: "PFSA26146" },
  { firstName: "Anurika", lastName: "Abugu", arcNumber: "PFSA26147" },
  { firstName: "Ifeyinwa", lastName: "Amaechi", arcNumber: "PFSA26148" },
  { firstName: "Janet", lastName: "Okechukwu", arcNumber: "PFSA26149" },
  { firstName: "Happiness", lastName: "Asukwo", arcNumber: "PFSA26150" },
  { firstName: "Victor", lastName: "Aduche", arcNumber: "PFSA26151" },
  { firstName: "Emmanuel", lastName: "Bolarinwa", arcNumber: "PFSA26152" },
  { firstName: "Clarus", lastName: "Edojawene", arcNumber: "PFSA26153" },
  { firstName: "Juliet Onyinye", lastName: "Okechukwu", arcNumber: "PFSA26154" },
  { firstName: "Paul", lastName: "Ebube", arcNumber: "PFSA26155" },
  { firstName: "Anoh", lastName: "Chika", arcNumber: "PFSA26156" },
  { firstName: "Otobong", lastName: "Ukoyo", arcNumber: "PFSA26157" },
  { firstName: "Onoja", lastName: "Victoria", arcNumber: "PFSA26158" },
  { firstName: "Obeta", lastName: "Williams", arcNumber: "PFSA26159" },
  { firstName: "Abigail", lastName: "Eyo", arcNumber: "PFSA26160" },
  { firstName: "Akpakwui", lastName: "Isaac", arcNumber: "PFSA26161" },
  { firstName: "Israel", lastName: "Abraham", arcNumber: "PFSA26162" },
  { firstName: "Precious", lastName: "Ojobo", arcNumber: "PFSA26163" },
  { firstName: "Terseer", lastName: "Gideon", arcNumber: "PFSA26164" },
  { firstName: "Ohimor", lastName: "Jessica", arcNumber: "PFSA26165" },
  { firstName: "Ogbonna", lastName: "Chiemerie", arcNumber: "PFSA26166" },
  { firstName: "Excellency", lastName: "Ekebo", arcNumber: "PFSA26167" },
  { firstName: "Bright", lastName: "Ebere", arcNumber: "PFSA26168" },
  { firstName: "Achua", lastName: "Favour", arcNumber: "PFSA26169" },
  { firstName: "PAUL", lastName: "OBI", arcNumber: "PFSA26170" },
  { firstName: "Glory", lastName: "Hector Williams", arcNumber: "PFSA26171" },
  { firstName: "CHRIS", lastName: "GODWIN", arcNumber: "PFSA26172" },
  { firstName: "Blessed", lastName: "Okoro", arcNumber: "PFSA26173" },
  { firstName: "Abasibiangake", lastName: "Akpan", arcNumber: "PFSA26174" },
  { firstName: "Alice", lastName: "Michael", arcNumber: "PFSA26175" },
  { firstName: "Agbo", lastName: "Chinaza", arcNumber: "PFSA26176" },
  { firstName: "Okafor", lastName: "Nmesomachukwu", arcNumber: "PFSA26177" },
  { firstName: "JOSEPH", lastName: "IKECHI", arcNumber: "PFSA26178" },
  { firstName: "Ofoke", lastName: "Ezike", arcNumber: "PFSA26179" },
  { firstName: "Mcjohn", lastName: "Effiong", arcNumber: "PFSA26180" },
  { firstName: "Mercy", lastName: "Achi", arcNumber: "PFSA26181" },
  { firstName: "Sandra", lastName: "IKechukwu", arcNumber: "PFSA26182" },
  { firstName: "Ebube", lastName: "Chukwuka", arcNumber: "PFSA26183" },
  { firstName: "Emmanuel", lastName: "Joseph", arcNumber: "PFSA26184" },
  { firstName: "Emmanuel", lastName: "Ogunfemi", arcNumber: "PFSA26185" },
  { firstName: "Peace", lastName: "Otabor", arcNumber: "PFSA26186" },
  { firstName: "Ufuoma", lastName: "Ken-erhimu", arcNumber: "PFSA26187" },
  { firstName: "Somtochukwu", lastName: "Nnamani", arcNumber: "PFSA26188" },
  { firstName: "Blessing", lastName: "Emmanuel", arcNumber: "PFSA26189" },
  { firstName: "Testimony", lastName: "Nikita", arcNumber: "PFSA26190" },
  { firstName: "Monye", lastName: "Ogorchukwu", arcNumber: "PFSA26191" },
  { firstName: "Goldengift", lastName: "Enoh", arcNumber: "PFSA26192" },
  { firstName: "Theophilus", lastName: "Aloye", arcNumber: "PFSA26193" },
  { firstName: "Precious", lastName: "Ojobo", arcNumber: "PFSA26194" },
  { firstName: "Prosper", lastName: "Asukwo", arcNumber: "PFSA26195" },
  { firstName: "Victoria", lastName: "Akpoijokumor", arcNumber: "PFSA26196" },
  { firstName: "Havilah", lastName: "Eugene", arcNumber: "PFSA26197" },
  { firstName: "Nnenna", lastName: "Agwu", arcNumber: "PFSA26198" },
  { firstName: "Precious", lastName: "Ekeh", arcNumber: "PFSA26199" },
  { firstName: "Mmesoma", lastName: "Onwurah", arcNumber: "PFSA26200" },
  { firstName: "Blessing", lastName: "Ozoemena", arcNumber: "PFSA26201" },
  { firstName: "Justina", lastName: "Akomaye", arcNumber: "PFSA26202" },
  { firstName: "Ernest", lastName: "Anthony", arcNumber: "PFSA26203" },
  { firstName: "Favour", lastName: "Sunday", arcNumber: "PFSA26204" },
  { firstName: "Thomasine", lastName: "Ogayi", arcNumber: "PFSA26205" },
  { firstName: "Emmanuel", lastName: "Essien", arcNumber: "PFSA26206" },
  { firstName: "Esther", lastName: "Francis", arcNumber: "PFSA26207" },
  { firstName: "Ifeanyi", lastName: "Afiocha", arcNumber: "PFSA26208" },
  { firstName: "Chukwu", lastName: "Chinedu", arcNumber: "PFSA26209" },
  { firstName: "ERIOLUWA", lastName: "ADEYEMI", arcNumber: "PFSA26210" },
  { firstName: "Izuegbulam", lastName: "Blessing", arcNumber: "PFSA26211" },
  { firstName: "Oluwademilade", lastName: "Dada", arcNumber: "PFSA26212" },
  { firstName: "Christian", lastName: "Daniel", arcNumber: "PFSA26213" },
  { firstName: "Aman", lastName: "Awajima", arcNumber: "PFSA26214" },
  { firstName: "John Paul", lastName: "Onyeachilam", arcNumber: "PFSA26215" },
  { firstName: "Benjamin", lastName: "Okoro", arcNumber: "PFSA26216" },
  { firstName: "Ekene", lastName: "Nwabenu", arcNumber: "PFSA26217" },
  { firstName: "Chinecherem", lastName: "Perpetua", arcNumber: "PFSA26218" },
  { firstName: "Japhet", lastName: "Wisdom", arcNumber: "PFSA26219" },
  { firstName: "ITUMA", lastName: "OGBA", arcNumber: "PFSA26220" },
  { firstName: "KUFRE", lastName: "SUNDAY", arcNumber: "PFSA26221" },
  { firstName: "Jeremiah", lastName: "Onyebuchi", arcNumber: "PFSA26222" },
  { firstName: "Jombo", lastName: "Ugonnaya", arcNumber: "PFSA26223" },
  { firstName: "Winner", lastName: "Chinedu", arcNumber: "PFSA26224" },
  { firstName: "Ikechukwu", lastName: "Okpara-Duruebube", arcNumber: "PFSA26225" },
  { firstName: "Augustine", lastName: "Ibegbu", arcNumber: "PFSA26226" },
  { firstName: "Brightstar", lastName: "Jackson", arcNumber: "PFSA26227" },
  { firstName: "Immaculata", lastName: "Eyo", arcNumber: "PFSA26228" },
  { firstName: "Michael", lastName: "Chukwuezeoke", arcNumber: "PFSA26229" },
  { firstName: "Ubongabasi", lastName: "Edet", arcNumber: "PFSA26230" },
  { firstName: "Eberechukwu", lastName: "Obiadinma", arcNumber: "PFSA26231" },
  { firstName: "Inemesit", lastName: "Victor", arcNumber: "PFSA26232" },
  { firstName: "Nelly", lastName: "Onuwaje", arcNumber: "PFSA26233" },
  { firstName: "Abasiodiong", lastName: "Charles", arcNumber: "PFSA26234" },
  { firstName: "Chinaza", lastName: "Anyanwu", arcNumber: "PFSA26235" },
  { firstName: "Udoh", lastName: "Emem", arcNumber: "PFSA26236" },
  { firstName: "Idika", lastName: "Orienma", arcNumber: "PFSA26237" },
  { firstName: "PROSPER", lastName: "ORJI", arcNumber: "PFSA26238" },
  { firstName: "Joseph", lastName: "Shaibu", arcNumber: "PFSA26239" },
  { firstName: "Wisdom", lastName: "Ugorji", arcNumber: "PFSA26240" },
  { firstName: "OBI", lastName: "EMMANUEL", arcNumber: "PFSA26241" },
  { firstName: "Ugochukwu", lastName: "Onyenkwere", arcNumber: "PFSA26242" },
  { firstName: "ABODUNRIN", lastName: "Grace", arcNumber: "PFSA26243" },
  { firstName: "Uzoamaka", lastName: "Chioma", arcNumber: "PFSA26244" },
  { firstName: "Precious", lastName: "Nwadobe", arcNumber: "PFSA26245" },
  { firstName: "Miracle", lastName: "Duru", arcNumber: "PFSA26246" },
  { firstName: "Princewill", lastName: "Akpan", arcNumber: "PFSA26247" },
  { firstName: "Precious", lastName: "Okebunachi", arcNumber: "PFSA26248" },
];

// Function to validate the ARC number format and range
function isValidARCFormat(arcNumber) {
  // Remove surrounding spaces and accept either lowercase or uppercase input
  arcNumber = arcNumber.trim().toUpperCase();

  // Check if ARC matches the pattern PFSA26XXX
  const arcPattern = /^PFSA26(\d{3})$/;
  const match = arcNumber.match(arcPattern);

  if (!match) {
    return false;
  }

  // Extract the numeric part and check if it's in the valid range
  const numericPart = parseInt(match[1], 10);
  const fullNumber = 26000 + numericPart;

  // Check if the number is in range 26001 to 26248
  return fullNumber >= 26001 && fullNumber <= 26248;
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
  const normalizedARC = arcNumber.trim().toUpperCase();

  // Check if person exists in authorized list
  return authorizedPersons.some(
    (person) =>
      normalizeName(person.firstName) === normalizedFirstName &&
      normalizeName(person.lastName) === normalizedLastName &&
      person.arcNumber.trim().toUpperCase() === normalizedARC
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
    // Convert lowercase input before removing invalid characters
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");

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

// Add event listener to reveal button
const revealBtn = document.getElementById("unlockBtn");
if (revealBtn) {
  // Check if the element exists before adding event listener
  revealBtn.addEventListener("click", function () {
    validateAccess();
  });
}
