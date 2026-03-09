// NYC Subway line stations (simplified but realistic)
const LINES = {
  '1': ['Van Cortlandt Park–242nd St','238th St','231st St','Marble Hill–225th St','215th St','207th St','Dyckman St','191st St','181st St','168th St','157th St','145th St','137th St–City College','125th St','116th St–Columbia University','Cathedral Pkwy','103rd St','96th St','86th St','79th St','72nd St','66th St–Lincoln Center','50th St','Times Sq–42nd St','34th St–Penn Station','28th St','23rd St','18th St','14th St','Christopher St','Houston St','Canal St','Franklin St','Chambers St','Cortlandt St','Rector St','South Ferry'],
  '2': ['Wakefield–241st St','Nereid Ave','233rd St','225th St','219th St','Gun Hill Rd','Burke Ave','Allerton Ave','Pelham Pkwy','Bronx Park East','Freeman St','Simpson St','Intervale Ave','Prospect Ave','Jackson Ave','3rd Ave–149th St','149th St–Grand Concourse','135th St','125th St','116th St','110th St','Central Park North','72nd St','66th St','Times Sq–42nd St','34th St–Penn Station','14th St','Chambers St','Fulton St','Wall St','Clark St','Borough Hall','Nevins St','Atlantic Ave','Bergen St','Grand Army Plaza','Eastern Pkwy','Sterling St','Winthrop St','Church Ave','Beverly Rd','Cortelyou Rd','Newkirk Ave','Avenue H','Avenue J','Avenue M','Kings Hwy','Avenue U','Neck Rd','Sheepshead Bay','Brighton Beach','Flatbush Ave–Brooklyn College'],
  'A': ['Inwood–207th St','Dyckman St','190th St','181st St','175th St','168th St','163rd St–Amsterdam Ave','145th St','125th St','59th St–Columbus Circle','50th St','42nd St–Port Authority','34th St–Penn Station','23rd St','14th St','W 4th St–Washington Sq','Spring St','Canal St','Chambers St','Fulton St','High St','Jay St–MetroTech','Clinton–Washington Aves','Lafayette Ave','Nostrand Ave','Kingston–Throop Aves','Ralph Ave','Utica Ave','Rockaway Ave','Broadway Jct','Van Siclen Ave','Shepherd Ave','Euclid Ave','Grant Ave','80th St','88th St','Aqueduct–North Conduit Ave','Aqueduct Racetrack','Howard Beach–JFK Airport','Broad Channel','Beach 67th St','Beach 60th St','Beach 44th St','Beach 36th St','Beach 25th St','Far Rockaway–Mott Ave'],
  'C': ['168th St','163rd St–Amsterdam Ave','145th St','125th St','116th St','110th St','103rd St','96th St','86th St','81st St','72nd St','59th St–Columbus Circle','50th St','42nd St–Port Authority','34th St–Penn Station','23rd St','14th St','W 4th St–Washington Sq','Spring St','Canal St','Chambers St','Fulton St','High St','Jay St–MetroTech','Clinton–Washington Aves','Lafayette Ave','Nostrand Ave','Kingston–Throop Aves','Ralph Ave','Utica Ave','Rockaway Ave','Broadway Jct'],
  'F': ['Jamaica–179th St','169th St','Parsons Blvd','Sutphin Blvd','Briarwood','Kew Gardens–Union Tpke','75th Ave','Forest Hills–71st Ave','67th Ave','63rd Dr–Rego Center','Woodhaven Blvd','63rd St','Roosevelt Ave','Jackson Hts–Roosevelt Ave','65th St','Northern Blvd','46th St','Steinway St','36th St','Queens Plaza','21st St–Queensbridge','Lexington Ave–63rd St','57th St','47–50th Sts–Rockefeller Ctr','42nd St–Bryant Park','34th St–Herald Sq','23rd St','14th St','W 4th St–Washington Sq','Broadway–Lafayette St','2nd Ave','Delancey St','East Broadway','York St','Jay St–MetroTech','Bergen St','Carroll St','Smith–9th Sts','4th Ave–9th St','7th Ave','15th St–Prospect Park','Fort Hamilton Pkwy','Church Ave','Ditmas Ave','18th Ave','Avenue I','Bay Pkwy','Avenue N','Avenue P','Kings Hwy','Avenue U','Avenue X','Neptune Ave','W 8th St–NY Aquarium','Coney Island–Stillwell Ave'],
  'L': ['8th Ave','6th Ave','14th St–Union Sq','3rd Ave','1st Ave','Bedford Ave','Lorimer St','Graham Ave','Grand St','Montrose Ave','Morgan Ave','Jefferson St','DeKalb Ave','Myrtle–Wyckoff Aves','Halsey St','Wilson Ave','Bushwick Ave–Aberdeen St','Broadway Jct','Atlantic Ave','Sutter Ave','Livonia Ave','New Lots Ave','E 105th St','Canarsie–Rockaway Pkwy'],
  'N': ['Astoria–Ditmars Blvd','Astoria–Hoyt Ave','30th Ave','Broadway','36th Ave','39th Ave','Queensboro Plaza','Queens Plaza','Lexington Ave–59th St','57th St–7th Ave','49th St','Times Sq–42nd St','34th St–Herald Sq','28th St','23rd St','14th St–Union Sq','8th St–NYU','Prince St','Canal St','City Hall','Cortlandt St','Rector St','Whitehall St','Court St','Jay St–MetroTech','Union St','4th Ave–9th St','36th St','45th St','53rd St','59th St','Bay Ridge Ave','77th St','86th St','Bay Ridge–95th St'],
  'G': ['Court Sq','21st St','Queensboro Plaza','Nassau Ave','Greenpoint Ave','Nassau Ave','Bedford–Nostrand Aves','Classon Ave','Clinton–Washington Aves','Fulton St','Bergen St','Smith–9th Sts','4th Ave–9th St','7th Ave','15th St–Prospect Park','Fort Hamilton Pkwy','Church Ave'],
  'J': ['Jamaica Center–Parsons/Archer','Sutphin Blvd–Archer Ave','Jamaica–Van Wyck','75th St–Elderts Lane','85th St–Forest Pkwy','Woodhaven Blvd','102nd St','104th St','111th St','121st St','Norwood Ave','Cypress Hills','Crescent St','Shepherd Ave','Van Siclen Ave','Cleveland St','Chauncey St','Halsey St','Gates Ave','Kosciuszko St','Myrtle Ave','Flushing Ave','Lorimer St','Hewes St','Marcy Ave','Delancey St–Essex St','Bowery','Canal St','Chambers St','Fulton St','Broad St'],
  'Q': ['Astoria–Ditmars Blvd','Astoria–Hoyt Ave','30th Ave','Broadway','36th Ave','39th Ave','Queensboro Plaza','Queens Plaza','Lexington Ave–59th St','57th St–7th Ave','49th St','Times Sq–42nd St','34th St–Herald Sq','28th St','23rd St','14th St–Union Sq','Canal St','DeKalb Ave','Atlantic Ave–Barclays Ctr','7th Ave','Prospect Park','Parkside Ave','Church Ave','Beverley Rd','Cortelyou Rd','Newkirk Ave','Avenue H','Avenue J','Avenue M','Kings Hwy','Avenue U','Neck Rd','Sheepshead Bay','Brighton Beach','Ocean Pkwy','Coney Island–Stillwell Ave'],
  '4': ['Woodlawn','Mosholu Pkwy','Kingsbridge Rd','Fordham Rd','183rd St','Burnside Ave','176th St','Mt Eden Ave','170th St','167th St','161st St–Yankee Stadium','149th St–Grand Concourse','138th St–Grand Concourse','125th St','86th St','77th St','68th St–Hunter College','59th St','51st St','Grand Central–42nd St','33rd St','28th St','23rd St','14th St–Union Sq','Brooklyn Bridge–City Hall','Fulton St','Wall St','Bowling Green','Borough Hall','Nevins St','Atlantic Ave–Barclays Ctr','Bergen St','Franklin Ave','Crown Hts–Utica Ave','Sutter Ave','Saratoga Ave','Junius St','Pennsylvania Ave','Van Siclen Ave','New Lots Ave'],
  '6': ['Pelham Bay Park','Buhre Ave','Middletown Rd','Westchester Sq','Zerega Ave','Castle Hill Ave','Parkchester','St Lawrence Ave','Morrison Ave','Elder Ave','Whitlock Ave','Hunts Point Ave','Longwood Ave','E 149th St','Brook Ave','3rd Ave–138th St','125th St','116th St','110th St','103rd St','96th St','86th St','77th St','68th St–Hunter College','59th St','51st St','Grand Central–42nd St','33rd St','28th St','23rd St','14th St–Union Sq','Astor Pl','Bleecker St','Spring St','Canal St','Brooklyn Bridge–City Hall'],
  '7': ['Flushing–Main St','Mets–Willets Pt','111th St','103rd St–Corona Plaza','Junction Blvd','90th St–Elmhurst Ave','82nd St–Jackson Hts','74th St–Broadway','69th St','61st St–Woodside','52nd St','46th St','40th St','33rd St–Rawson St','Queensboro Plaza','Court Sq','Hunters Point Ave','Vernon Blvd–Jackson Ave','Grand Central–42nd St','5th Ave','Times Sq–42nd St','34th St–Hudson Yards'],
  'B': ['Bedford Park Blvd','Kingsbridge Rd','Fordham Rd','183rd St','Tremont Ave','174th–175th Sts','170th St','167th St','161st St–Yankee Stadium','149th St–Grand Concourse','145th St','135th St','125th St','116th St','110th St','Cathedral Pkwy','103rd St','96th St','86th St','81st St','72nd St','59th St–Columbus Circle','47–50th Sts–Rockefeller Ctr','42nd St–Bryant Park','34th St–Herald Sq','23rd St','14th St','W 4th St–Washington Sq','Broadway–Lafayette St','Grand St','DeKalb Ave','Atlantic Ave–Barclays Ctr','7th Ave','15th St–Prospect Park','Prospect Park','Parkside Ave','Church Ave','Beverly Rd','Cortelyou Rd','Newkirk Ave','Avenue H','Avenue J','Avenue M','Kings Hwy','Avenue U','Brighton Beach','Ocean Pkwy','Coney Island–Stillwell Ave'],
  'D': ['Norwood–205th St','Mosholu Pkwy','Bedford Park Blvd','Kingsbridge Rd','Fordham Rd','182nd–183rd Sts','Tremont Ave','174th–175th Sts','170th St','167th St','161st St–Yankee Stadium','149th St–Grand Concourse','145th St','125th St','59th St–Columbus Circle','47–50th Sts–Rockefeller Ctr','42nd St–Bryant Park','34th St–Herald Sq','23rd St','14th St','W 4th St–Washington Sq','Broadway–Lafayette St','Grand St','DeKalb Ave','Atlantic Ave–Barclays Ctr','7th Ave','15th St–Prospect Park','Prospect Park','Parkside Ave','Church Ave','Newkirk Ave','Avenue H','Avenue J','Avenue M','Kings Hwy','Avenue U','Kings Hwy','Bay Pkwy','20th Ave','18th Ave','79th St','71st St','62nd St','55th St','Bay Ridge–95th St'],
  'E': ['Jamaica Center–Parsons/Archer','Sutphin Blvd–Archer Ave','Jamaica–Van Wyck','Kew Gardens–Union Tpke','Forest Hills–71st Ave','67th Ave','63rd Dr–Rego Center','Woodhaven Blvd','63rd St','Roosevelt Ave','Jackson Hts–Roosevelt Ave','65th St','Northern Blvd','46th St','Steinway St','36th St','Queens Plaza','23rd St–Ely Ave','Lexington Ave–53rd St','51st St','Grand Central–42nd St','33rd St','28th St','23rd St','14th St','W 4th St–Washington Sq','Spring St','Canal St','Chambers St','Fulton St','World Trade Center'],
  'M': ['Forest Hills–71st Ave','67th Ave','63rd Dr–Rego Center','Woodhaven Blvd','63rd St','Roosevelt Ave','Jackson Hts–Roosevelt Ave','65th St','Northern Blvd','46th St','Steinway St','36th St','Queens Plaza','Lexington Ave–53rd St','5th Ave–53rd St','47–50th Sts–Rockefeller Ctr','42nd St–Bryant Park','34th St–Herald Sq','28th St','23rd St','14th St–Union Sq','Broadway–Lafayette St','Spring St','Essex St','Hewes St','Marcy Ave','Myrtle Ave–Broadway','Central Ave','Forest Ave','Fresh Pond Rd','Middle Village–Metropolitan Ave'],
  'R': ['Forest Hills–71st Ave','67th Ave','63rd Dr–Rego Center','Woodhaven Blvd','63rd St','Roosevelt Ave','Jackson Hts–Roosevelt Ave','65th St','Northern Blvd','46th St','Steinway St','36th St','Queens Plaza','Lexington Ave–59th St','57th St','49th St','Times Sq–42nd St','34th St–Herald Sq','28th St','23rd St','14th St–Union Sq','8th St–NYU','Prince St','Canal St','City Hall','Cortlandt St','Rector St','Whitehall St','Court St','Jay St–MetroTech','Union St','4th Ave–9th St','9th St','Prospect Ave','25th St','36th St','45th St','53rd St','59th St','Bay Ridge Ave','77th St','86th St','Bay Ridge–95th St'],
  '3': ['Harlem–148th St','145th St','135th St','125th St','116th St','110th St','96th St','72nd St','Times Sq–42nd St','34th St–Penn Station','14th St','Chambers St','Fulton St','Wall St','Clark St','Borough Hall','Hoyt St','Nevins St','Atlantic Ave–Barclays Ctr','Bergen St','Grand Army Plaza','Eastern Pkwy–Brooklyn Museum','Crown Hts–Utica Ave','Sutter Ave','Saratoga Ave','Junius St','Pennsylvania Ave','Van Siclen Ave','New Lots Ave','Livonia Ave','Rockaway Ave','East New York'],
  '5': ['Eastchester–Dyre Ave','Baychester Ave','Gun Hill Rd','Pelham Pkwy','Morris Park','Bronx Park East','E 180th St','174th St','Freeman St','Simpson St','Intervale Ave','Prospect Ave','Jackson Ave','3rd Ave–149th St','149th St–Grand Concourse','125th St','86th St','77th St','68th St–Hunter College','59th St','51st St','Grand Central–42nd St','Fulton St','Wall St','Bowling Green','Borough Hall','Nevins St','Atlantic Ave–Barclays Ctr','Franklin Ave','Botanic Garden','Crown Hts–Utica Ave','Sutter Ave','Sterling St','Winthrop St','Church Ave','Beverly Rd','Flatbush Ave–Brooklyn College'],
  'S': ['Times Sq–42nd St','Grand Central–42nd St'],
  'W': ['Astoria–Ditmars Blvd','Astoria–Hoyt Ave','30th Ave','Broadway','36th Ave','39th Ave','Queensboro Plaza','Queens Plaza','Lexington Ave–59th St','57th St–7th Ave','49th St','Times Sq–42nd St','34th St–Herald Sq','28th St','23rd St','14th St–Union Sq','8th St–NYU','Prince St','Canal St','City Hall','Cortlandt St','Rector St','Whitehall St'],
  'Z': ['Jamaica Center–Parsons/Archer','Sutphin Blvd–Archer Ave','Jamaica–Van Wyck','75th St–Elderts Lane','85th St–Forest Pkwy','Woodhaven Blvd','102nd St','111th St','121st St','Norwood Ave','Cypress Hills','Crescent St','Shepherd Ave','Van Siclen Ave','Cleveland St','Chauncey St','Halsey St','Gates Ave','Kosciuszko St','Myrtle Ave','Flushing Ave','Lorimer St','Hewes St','Marcy Ave','Delancey St–Essex St','Bowery','Canal St','Chambers St','Fulton St','Broad St'],
};

const CLAIMED_BY_OTHERS = new Set(['Times Sq–42nd St','Grand Central–42nd St','42nd St–Bryant Park','34th St–Herald Sq','Union Sq','14th St–Union Sq','Atlantic Ave–Barclays Ctr','Jay St–MetroTech','Fulton St','Canal St','59th St–Columbus Circle','Borough Hall','Chambers St','W 4th St–Washington Sq']);

let selectedLine = null;
let googleMap = null;
let googleMapsLoadingPromise = null;

// Set your Google Maps API key here
const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

document.querySelectorAll('.line-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.line-pill').forEach(p => p.classList.remove('selected'));
    pill.classList.add('selected');
    selectedLine = pill.dataset.line;
    loadStations(selectedLine);
    document.getElementById('start-field').style.display = 'block';
    document.getElementById('end-field').style.display = 'block';
    document.getElementById('route-preview').classList.remove('visible');
    document.getElementById('log-btn').classList.remove('visible');
    document.getElementById('start-select').value = '';
    document.getElementById('end-select').value = '';
  });
});

function loadStations(line) {
  const stations = LINES[line] || [];
  ['start-select', 'end-select'].forEach(id => {
    const sel = document.getElementById(id);
    sel.innerHTML = '<option value="">Select station</option>';
    stations.forEach((s, i) => {
      sel.innerHTML += `<option value="${i}">${s}</option>`;
    });
  });
}

function updatePreview() {
  const startIdx = parseInt(document.getElementById('start-select').value, 10);
  const endIdx = parseInt(document.getElementById('end-select').value, 10);
  if (isNaN(startIdx) || isNaN(endIdx) || startIdx === endIdx || !selectedLine) return;

  const stations = LINES[selectedLine];
  const from = Math.min(startIdx, endIdx);
  const to = Math.max(startIdx, endIdx);
  const route = stations.slice(from, to + 1);

  const list = document.getElementById('stations-list');
  list.innerHTML = '';
  route.forEach((s, i) => {
    const isClaimed = CLAIMED_BY_OTHERS.has(s);
    const dotClass = i === 0 ? 'start' : i === route.length - 1 ? 'end' : '';
    list.innerHTML += `
      <div class="station-stop">
        <div class="stop-dot ${dotClass}"></div>
        <span class="stop-name ${i > 0 && i < route.length - 1 ? 'dim' : ''}">${s}</span>
        ${isClaimed ? '<span class="claim-tag">Taking!</span>' : ''}
      </div>`;
  });

  document.getElementById('preview-pts').textContent = `+${route.length} PTS`;
  document.getElementById('route-preview').classList.add('visible');
  document.getElementById('log-btn').classList.add('visible');
}

document.getElementById('start-select').addEventListener('change', updatePreview);
document.getElementById('end-select').addEventListener('change', updatePreview);

document.getElementById('log-btn').addEventListener('click', () => {
  const startIdx = parseInt(document.getElementById('start-select').value, 10);
  const endIdx = parseInt(document.getElementById('end-select').value, 10);
  const stations = LINES[selectedLine];
  const from = Math.min(startIdx, endIdx);
  const to = Math.max(startIdx, endIdx);
  const route = stations.slice(from, to + 1);
  const pts = route.length;
  const startName = stations[startIdx];
  const endName = stations[endIdx];

  document.getElementById('success-pts').textContent = `+${pts}`;
  document.getElementById('success-stations').innerHTML = `<strong>${startName}</strong> → <strong>${endName}</strong><br>${pts} stations claimed`;
  document.getElementById('success-overlay').classList.add('show');

  const current = parseInt(document.getElementById('total-pts').textContent.replace(/,/g, ''), 10);
  document.getElementById('total-pts').textContent = (current + pts).toLocaleString();

  const curStations = parseInt(document.getElementById('stations-claimed').textContent, 10);
  document.getElementById('stations-claimed').textContent = curStations + pts;

  const tripsEl = document.getElementById('recent-trips');
  const lineClass = `l-${selectedLine}`;
  const timeStr = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const newRow = document.createElement('div');
  newRow.className = 'trip-row';
  newRow.style.animationDelay = '0s';
  newRow.innerHTML = `
    <div class="trip-line-dot ${lineClass}">${selectedLine}</div>
    <div class="trip-info">
      <div class="trip-route">${startName} → ${endName}</div>
      <div class="trip-meta">${pts} stations · Today ${timeStr}</div>
    </div>
    <div class="trip-pts">+${pts}</div>`;
  tripsEl.insertBefore(newRow, tripsEl.firstChild);

  document.querySelectorAll('.line-pill').forEach(p => p.classList.remove('selected'));
  document.getElementById('start-field').style.display = 'none';
  document.getElementById('end-field').style.display = 'none';
  document.getElementById('route-preview').classList.remove('visible');
  document.getElementById('log-btn').classList.remove('visible');
  selectedLine = null;
});

function dismiss() {
  document.getElementById('success-overlay').classList.remove('show');
}

window.dismiss = dismiss;

// Theme: light / dark (persisted in localStorage)
const THEME_KEY = 'trnst-theme';

function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
}

document.documentElement.setAttribute('data-theme', getTheme());

document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

// Nav: tab switching (log / map / future)
const screens = {
  log: document.getElementById('screen-log'),
  map: document.getElementById('screen-map'),
};

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    if (!el) return;
    el.style.display = key === name ? '' : 'none';
  });
}

document.querySelectorAll('.nav-item[data-tab]').forEach((item) => {
  const tab = item.getAttribute('data-tab');
  if (!tab) return;
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((i) => i.classList.remove('active'));
    item.classList.add('active');
    if (tab === 'log' || tab === 'map') {
      showScreen(tab);
      if (tab === 'map') {
        ensureGoogleMap();
      }
    }
  });
});

// Google Maps loading & init
function loadGoogleMaps() {
  if (googleMapsLoadingPromise) return googleMapsLoadingPromise;

  googleMapsLoadingPromise = new Promise((resolve, reject) => {
    if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY.startsWith('YOUR_GOOGLE_MAPS_API_KEY_HERE')) {
      reject(new Error('Add your Google Maps API key in script.js'));
      return;
    }

    if (window.google && window.google.maps) {
      resolve();
      return;
    }

    const existing = document.querySelector('script[data-trnst-gmaps]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', reject);
      return;
    }

    window.__trnstInitGMaps = () => {
      resolve();
    };

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&callback=__trnstInitGMaps`;
    script.async = true;
    script.defer = true;
    script.dataset.trnstGmaps = '1';
    script.onerror = () => reject(new Error('Failed to load Google Maps'));
    document.head.appendChild(script);
  });

  return googleMapsLoadingPromise;
}

async function ensureGoogleMap() {
  const container = document.getElementById('gmaps');
  if (!container || googleMap) return;

  try {
    await loadGoogleMaps();
  } catch (err) {
    container.textContent = err.message;
    container.style.display = 'flex';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.fontSize = '13px';
    container.style.color = 'var(--muted)';
    return;
  }

  googleMap = new google.maps.Map(container, {
    center: { lat: 40.7128, lng: -74.006 }, // NYC
    zoom: 11,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
  });
}
