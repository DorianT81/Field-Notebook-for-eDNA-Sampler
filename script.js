// ------------------- INITIALISATION -------------------
const dataDiv = document.getElementById('set-data-div');
const pumpDiv = document.getElementById('set-pump-div');
const contactDiv = document.getElementById('contact-div');

// Hide everything except main-div while loading
dataDiv.style.display = 'none';
pumpDiv.style.display = 'none';
contactDiv.style.display = 'none';

// ------------------- MAIN BUTTONS -------------------
document.getElementById('show-data').addEventListener('click', () => {
  if (dataDiv.style.display === 'flex') {
    dataDiv.style.display = 'none';
  } else {
    dataDiv.style.display = 'flex';
    pumpDiv.style.display = 'none';
    contactDiv.style.display = 'none';
  }
});

document.getElementById('show-pump').addEventListener('click', () => {
  if (pumpDiv.style.display === 'flex') {
    pumpDiv.style.display = 'none';
  } else {
    pumpDiv.style.display = 'flex';
    dataDiv.style.display = 'none';
    contactDiv.style.display = 'none';
  }
});

document.getElementById('contact').addEventListener('click', () => {
  if (contactDiv.style.display === 'flex') {
    contactDiv.style.display = 'none';
  } else {
    contactDiv.style.display = 'flex';
    dataDiv.style.display = 'none';
    pumpDiv.style.display = 'none';
  }
});

// When we click on done on "setup" or "notebook" section with undisplay these sections
document.querySelector('.data-done').addEventListener('click', () => {
  dataDiv.style.display = 'none';
});

document.querySelector('.pump-done').addEventListener('click', () => {
  pumpDiv.style.display = 'none';
});


// Separator of the parts of the notebook
function createSeparator() {
  const separator = document.createElement('hr');
  separator.style.width = '300px';
  separator.style.margin = '20px auto';
  separator.style.border = 'none';
  separator.style.borderTop = '1px solid #ccc';
  return separator;
}


// ------------------- BUTTON "Take photos of surroundings" -------------------
let photoNames = [];

const photoBtn = Array.from(document.querySelectorAll('#set-data-div button'))
  .find(btn => btn.textContent === 'Take photos of surroundings');

// Container for the buttons and files display 
const photoMenu = document.createElement('div');
photoMenu.classList.add('photo-menu-container');
photoMenu.id = 'photoMenu';
photoMenu.style.display = 'none';
photoMenu.style.flexDirection = 'column';
photoMenu.style.gap = '10px';
photoMenu.style.marginTop = '10px';
photoMenu.style.border = '1px solid #ccc';
photoMenu.style.padding = '10px';
photoMenu.style.borderRadius = '8px';
photoMenu.style.backgroundColor = 'white';

// Buttons
const takePhotoBtn = document.createElement('button');
takePhotoBtn.textContent = 'Take a picture';
takePhotoBtn.style.padding = '10px 20px';
takePhotoBtn.style.border = 'none';
takePhotoBtn.style.borderRadius = '5px';
takePhotoBtn.style.backgroundColor = '#0078d7';
takePhotoBtn.style.color = 'white';
takePhotoBtn.style.cursor = 'pointer';

const selectPhotoBtn = document.createElement('button');
selectPhotoBtn.textContent = 'Select from gallery';
selectPhotoBtn.style.padding = '10px 20px';
selectPhotoBtn.style.border = 'none';
selectPhotoBtn.style.borderRadius = '5px';
selectPhotoBtn.style.backgroundColor = '#0078d7';
selectPhotoBtn.style.color = 'white';
selectPhotoBtn.style.cursor = 'pointer';

// Div to display files
const galleryFilesList = document.createElement('div');
galleryFilesList.style.display = 'flex';
galleryFilesList.style.flexDirection = 'column';
galleryFilesList.style.gap = '5px';
galleryFilesList.style.marginTop = '5px';
galleryFilesList.style.textAlign = 'center';

// Button "Delete all"
const clearPhotosBtn = document.createElement('button');
clearPhotosBtn.textContent = 'Delete all';
clearPhotosBtn.style.padding = '5px 10px';
clearPhotosBtn.style.border = 'none';
clearPhotosBtn.style.borderRadius = '5px';
clearPhotosBtn.style.backgroundColor = '#d9534f';
clearPhotosBtn.style.color = 'white';
clearPhotosBtn.style.cursor = 'pointer';
clearPhotosBtn.style.marginTop = '5px';
clearPhotosBtn.addEventListener('mouseover', () => clearPhotosBtn.style.backgroundColor = '#c9302c');
clearPhotosBtn.addEventListener('mouseout', () => clearPhotosBtn.style.backgroundColor = '#d9534f');

// Add button at the end of the list
galleryFilesList.appendChild(clearPhotosBtn);

photoMenu.appendChild(takePhotoBtn);
photoMenu.appendChild(selectPhotoBtn);
photoMenu.appendChild(galleryFilesList);

// Hidden inputs
const cameraInput = document.createElement('input');
cameraInput.type = 'file';
cameraInput.accept = 'image/*';
cameraInput.capture = 'environment';
cameraInput.multiple = true;
cameraInput.style.display = 'none';

const galleryInput = document.createElement('input');
galleryInput.type = 'file';
galleryInput.accept = 'image/*';
galleryInput.multiple = true;
galleryInput.style.display = 'none';

// Insert elements
photoBtn.insertAdjacentElement('afterend', photoMenu);
photoBtn.insertAdjacentElement('afterend', cameraInput);
photoBtn.insertAdjacentElement('afterend', galleryInput);

// Toggle photo menu
photoBtn.addEventListener('click', () => {
  photoMenu.style.display = photoMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Open inputs
takePhotoBtn.addEventListener('click', () => cameraInput.click());
selectPhotoBtn.addEventListener('click', () => galleryInput.click());

// Display files
function displayFiles(files) {
  for (let i = 0; i < files.length; i++) {
    const fileName = document.createElement('p');
    fileName.textContent = files[i].name;
    galleryFilesList.insertBefore(fileName, clearPhotosBtn);
    photoNames.push(files[i].name);
  }
}

galleryInput.addEventListener('change', (e) => displayFiles(e.target.files));
cameraInput.addEventListener('change', (e) => displayFiles(e.target.files));

// Clear files
clearPhotosBtn.addEventListener('click', () => {
  const children = Array.from(galleryFilesList.children);
  children.forEach(child => {
    if (child !== clearPhotosBtn) child.remove();
  });
  photoNames = [];
});





// START PREPARATIONS
const preparationsBtn = document.getElementById('start-preparations');
preparationsBtn.style.marginBottom = '12px';

preparationsBtn.insertAdjacentElement('afterend', createSeparator());


// ------------------- TIME GESTION -------------------
let currentDateTime = null;

const timeMainBtn = document.getElementById('time-main');
const timeOptions = document.getElementById('time-options');
const getTimeBtn = document.getElementById('get-time');
const enterManualBtn = document.getElementById('enter-manually');
const manualContainer = document.getElementById('manual-container');
const manualInput = document.getElementById('manual-input');
const manualSubmit = document.getElementById('manual-submit');
const timeDisplay = document.getElementById('time-display');

// --- Display and undisplay main menu ---
timeMainBtn.addEventListener('click', () => {
  timeOptions.style.display = timeOptions.style.display === 'flex' ? 'none' : 'flex';
  manualContainer.style.display = 'none';
});


// --- Button "Get time" ---
timeMainBtn.addEventListener('click', () => {

   const previousSeparator = document.querySelector('.separator');
  if (previousSeparator) previousSeparator.remove();

  const isHidden = getComputedStyle(timeOptions).display === 'none';

  const separator = createSeparator();
  separator.classList.add('separator');

  timeDisplay.insertAdjacentElement('afterend', separator);


  const now = new Date();
  currentDateTime = now;
  timeDisplay.textContent = `Date and time: ${now.toLocaleString()}`;
  manualContainer.style.display = 'none';
});

// --- Button "Enter manually" ---
enterManualBtn.addEventListener('click', () => {
  manualContainer.style.display = manualContainer.style.display === 'flex' ? 'none' : 'flex';
});

// --- Manual confirmation ---
manualSubmit.addEventListener('click', () => {
  if (manualInput.value) {
    const selectedDate = new Date(manualInput.value);
    currentDateTime = selectedDate;
    timeDisplay.textContent = `Date and time: ${selectedDate.toLocaleString()}`;
    manualContainer.style.display = 'none';
  }
});





// ------------------- WEATHER -------------------
let userLat = null;
let userLon = null;

const getWeatherBtn = document.getElementById('get-weather');
const fullWeatherDisplay = document.createElement('div');
fullWeatherDisplay.style.display = 'none';
fullWeatherDisplay.style.flexDirection = 'column';
fullWeatherDisplay.style.width = '280px';
fullWeatherDisplay.style.gap = '5px';
fullWeatherDisplay.style.marginTop = '10px';
fullWeatherDisplay.style.padding = '10px';
fullWeatherDisplay.style.border = '1px solid #ccc';
fullWeatherDisplay.style.borderRadius = '8px';
fullWeatherDisplay.style.backgroundColor = 'white';

getWeatherBtn.insertAdjacentElement('afterend', fullWeatherDisplay);
fullWeatherDisplay.insertAdjacentElement('afterend', createSeparator());

const apiKey = "0c446176b674fdb1de629f0581575c8d";

async function fetchWeather(lat, lon) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=en`
    );
    const data = await response.json();
    console.log(data);
    
    fullWeatherDisplay.innerHTML = `
      <p><strong>City:</strong> ${data.name}</p>
      <p><strong>Weather:</strong> ${data.weather[0].main} (${data.weather[0].description})</p>
      <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
      <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    `;
  } catch (err) {
    alert("Error fetching weather!");
  }
}

getWeatherBtn.addEventListener('click', () => {
  if (userLat !== null && userLon !== null) {
    fetchWeather(userLat, userLon);
    fullWeatherDisplay.style.display = 'flex';
  }
  else alert("Please get your geolocation first!");
});

// ------------------- GEOLOCALISATION -------------------
const geolocBtn = document.getElementById('geoloc-btn');

const geolocContainer = document.getElementById('geoloc-container');

geolocContainer.style.border = '1px solid #ccc';
geolocContainer.style.borderRadius = '8px';
geolocContainer.style.backgroundColor = 'white';
geolocContainer.style.padding = '10px';
geolocContainer.style.marginTop = '10px';
geolocContainer.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';


const locationDisplay = document.getElementById('location-display');
const validBtn = document.getElementById('valid-location');
const manualBtnGeo = document.getElementById('manual-location');



const manualForm = document.createElement('div');
manualForm.style.display = 'none';
manualForm.style.flexDirection = 'column';
manualForm.style.gap = '5px';
manualForm.style.marginTop = '10px';
manualForm.style.textAlign = 'center';
manualForm.style.border = '1px solid #ccc';
manualForm.style.padding = '10px';
manualForm.style.borderRadius = '8px';
manualForm.style.backgroundColor = 'white';

const latInput = document.createElement('input');
latInput.type = 'number';
latInput.placeholder = 'Latitude';
latInput.step = 'any';

const lonInput = document.createElement('input');
lonInput.type = 'number';
lonInput.placeholder = 'Longitude';
lonInput.step = 'any';

const submitBtn = document.createElement('button');
submitBtn.textContent = 'Confirm';

const hideBtn = document.createElement('button');
hideBtn.textContent = 'Close';

manualForm.appendChild(latInput);
manualForm.appendChild(lonInput);
manualForm.appendChild(submitBtn);
manualForm.appendChild(hideBtn);
geolocContainer.appendChild(manualForm);

geolocBtn.addEventListener('click', () => {
  if (geolocContainer.style.display === 'flex') {
    geolocContainer.style.display = 'none';
  } else {
    geolocContainer.style.display = 'flex';
    locationDisplay.textContent = 'Retrieving location...';

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          userLat = position.coords.latitude;
          userLon = position.coords.longitude;
          locationDisplay.innerHTML = `Latitude: ${userLat.toFixed(5)}<br>Longitude: ${userLon.toFixed(5)}`;
        },
        () => {
          locationDisplay.textContent = 'Error: unable to retrieve location';
        }
      );
    } else {
      locationDisplay.textContent = 'Geolocation not supported by this browser.';
    }
  }
});

validBtn.addEventListener('click', () => {
  geolocContainer.style.display = 'none';
});

manualBtnGeo.addEventListener('click', () => {
  manualForm.style.display = manualForm.style.display === 'flex' ? 'none' : 'flex';
});

submitBtn.addEventListener('click', () => {
  const lat = latInput.value;
  const lon = lonInput.value;
  if (lat && lon) {
    userLat = parseFloat(lat);
    userLon = parseFloat(lon);
    locationDisplay.innerHTML = `Latitude: ${userLat}<br>Longitude: ${userLon}`;
    manualForm.style.display = 'none';
  } else {
    alert('Please fill both latitude and longitude!');
  }
});

hideBtn.addEventListener('click', () => {
  manualForm.style.display = 'none';
});


// ------------------- SAMPLING -------------------
const numberInput = document.getElementById('number-sampling-input');
const confirmBtn = document.getElementById('confirm');
const doneBtn = document.querySelector('#set-data-div .data-done');

const samplingContainer = document.createElement('div');
samplingContainer.id = 'sampling-container';
samplingContainer.style.display = 'flex';
samplingContainer.style.flexDirection = 'column';
samplingContainer.style.gap = '10px';
samplingContainer.style.marginTop = '10px';
doneBtn.parentNode.insertBefore(samplingContainer, doneBtn);

const hideSamplingBtn = document.createElement('button');
hideSamplingBtn.textContent = 'Hide all samplings';
hideSamplingBtn.style.display = 'none';
hideSamplingBtn.style.marginTop = '10px';
hideSamplingBtn.style.width = '300px';
doneBtn.parentNode.insertBefore(hideSamplingBtn, doneBtn);

function createSeparator() {
  const sep = document.createElement('hr');
  sep.id = 'separator';
  sep.style.width = '300px';
  sep.style.margin = '10px 0';
  sep.style.border = '1px solid #ccc';
  return sep;
}
const separator = createSeparator();
confirmBtn.insertAdjacentElement('afterend', separator);

function updateSeparatorPosition() {
  if (samplingContainer.children.length === 0) {
    confirmBtn.insertAdjacentElement('afterend', separator);
  } else {
    hideSamplingBtn.insertAdjacentElement('afterend', separator);
  }
}

confirmBtn.addEventListener('click', () => {
  const n = parseInt(numberInput.value);
  samplingContainer.innerHTML = '';

  if (isNaN(n) || n <= 0) {
    alert("Enter a correct number of samplings!");
    updateSeparatorPosition();
    return;
  }

  for (let i = 1; i <= n; i++) {
    const line = document.createElement('div');
    line.className = "line";
    line.style.display = 'flex';
    line.style.justifyContent = 'space-between';
    line.style.alignItems = 'center';
    line.style.width = '100%';
    line.style.maxWidth = '300px';
    line.style.padding = '5px 10px';
    line.style.border = '1px solid #ccc';
    line.style.borderRadius = '5px';
    line.style.backgroundColor = '#f9f9f9';

    const text = document.createElement('span');
    text.textContent = `ID: ${i}`;
    text.style.fontWeight = 'bold';
    text.style.fontSize = '14px';

    const textInput = document.createElement('input');
    textInput.type = 'text';
    textInput.placeholder = 'Enter value';
    textInput.style.padding = '5px 10px';
    textInput.style.width = '120px';
    textInput.style.border = '1px solid #ccc';
    textInput.style.borderRadius = '5px';

    line.appendChild(text);
    line.appendChild(textInput);
    samplingContainer.appendChild(line);
  }

  hideSamplingBtn.style.display = 'block';
  updateSeparatorPosition();
});

hideSamplingBtn.addEventListener('click', () => {
  samplingContainer.innerHTML = '';
  hideSamplingBtn.style.display = 'none';
  updateSeparatorPosition();
});



// ------------------- GBIF -------------------

function makePolygonFromPoint(lat, lon, delta = 0.005) {
  const coords = [
    [lon - delta, lat - delta],
    [lon + delta, lat - delta],
    [lon + delta, lat + delta],
    [lon - delta, lat + delta],
    [lon - delta, lat - delta] 
  ];
  return `POLYGON((${coords.map(c => c.join(" ")).join(",")}))`;
}
 async function getOccurrencesPolygon() {
    const polygon = makePolygonFromPoint(userLat, userLon, 0.005);
    const url = `https://api.gbif.org/v1/occurrence/search?geometry=${encodeURIComponent(polygon)}&country=NO&year=2022&limit=50`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("HTTP error " + resp.status);
    const data = await resp.json();
    return { results: data.results, url };
  }

  document.getElementById("gbif-btn").addEventListener("click", async () => {
    const output = document.getElementById("gbif-output");
    const queryText = document.getElementById("query-text");
    output.width = "300px";
    output.textContent = "Chargement...";
    queryText.textContent = "";

    try {
      const { results, url } = await getOccurrencesPolygon();

      queryText.style.maxWidth = "300px";

      if (results.length === 0) {
        output.textContent = "No occurence found.";
        return;
      }

      output.textContent = results.map(r =>
        `${r.scientificName || "Name unknown"} | ${r.decimalLatitude}, ${r.decimalLongitude} | ${r.eventDate || "date unknown"}`
      ).join("\n");
    } catch (err) {
      output.textContent = "Error : " + err.message;
    }

    document.getElementById("hide-species").style.display = "inline-block";
  });

  
document.getElementById("hide-species").addEventListener("click", () => {
  document.getElementById("gbif-output").textContent = "";
  document.getElementById("query-text").textContent = "";
  document.getElementById("hide-species").style.display = "none";
});


// SPECIES AND HUMAN OBSERVATIONS
const species = document.getElementById('species');

species.insertAdjacentElement('afterend', createSeparator());



// ------------------- CONTACT -------------------
document.getElementById('contact-submit').addEventListener('click', () => {
  const username = document.getElementById('contact-name').value;
  const usermail = document.getElementById('contact-email').value;
  const usermessage = document.getElementById('contact-message').value;

  console.log('Name:', username);
  console.log('Email:', usermail);
  console.log('Message:', usermessage);

  document.getElementById('contact-name').value = '';
  document.getElementById('contact-email').value = '';
  document.getElementById('contact-message').value = '';
});

// ------------------- BLUETOOTH -------------------



// SAVE JSON FILE
function getFormData() {
  return {
    lat: userLat,
    long: userLon,
    photos: photoNames,
    numberOfSampling: document.getElementById('number-sampling-input').value,
    date: currentDateTime ? currentDateTime.toString().split(' (')[0] : null,
    weather: NaN,
    human: document.getElementById('human').value,
    species: document.getElementById('species').value,
    gbifData: document.getElementById('gbif-output').textContent
};
}

function saveAsJSON(data, filename = 'data.json') {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}

document.getElementById('save-btn').addEventListener('click', () => {
  const data = getFormData();
  saveAsJSON(data);   
});
