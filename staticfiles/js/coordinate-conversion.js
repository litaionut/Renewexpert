// Coordinate Conversion App JavaScript
class CoordinateConverter {
    constructor() {
        this.initializeEventListeners();
        this.updateInputFields();
    }

    initializeEventListeners() {
        const inputTypeSelect = document.getElementById('inputType');
        const convertBtn = document.getElementById('convertBtn');
        
        inputTypeSelect.addEventListener('change', () => {
            this.updateInputFields();
        });
        
        convertBtn.addEventListener('click', () => {
            this.convertCoordinates();
        });
    }

    updateInputFields() {
        const inputType = document.getElementById('inputType').value;
        const coordinateInputs = document.getElementById('coordinateInputs');
        
        let html = '';
        
        switch(inputType) {
            case 'latlon':
                html = `
                    <div class="coord-input-group">
                        <div>
                            <label>Latitude (Decimal Degrees)</label>
                            <input type="number" id="latitude" step="any" placeholder="e.g., 40.7128">
                        </div>
                        <div>
                            <label>Longitude (Decimal Degrees)</label>
                            <input type="number" id="longitude" step="any" placeholder="e.g., -74.0060">
                        </div>
                    </div>
                `;
                break;
            case 'utm':
                html = `
                    <div class="coord-input-group">
                        <div>
                            <label>Easting (meters)</label>
                            <input type="number" id="easting" step="any" placeholder="e.g., 583960">
                        </div>
                        <div>
                            <label>Northing (meters)</label>
                            <input type="number" id="northing" step="any" placeholder="e.g., 4504690">
                        </div>
                    </div>
                    <div class="coord-input-group">
                        <div>
                            <label>Zone</label>
                            <input type="number" id="zone" placeholder="e.g., 18">
                        </div>
                        <div>
                            <label>Hemisphere</label>
                            <select id="hemisphere">
                                <option value="N">North</option>
                                <option value="S">South</option>
                            </select>
                        </div>
                    </div>
                `;
                break;
            case 'mgrs':
                html = `
                    <div class="coord-input-group">
                        <div>
                            <label>MGRS Grid Reference</label>
                            <input type="text" id="mgrs" placeholder="e.g., 18TWL8396044690">
                        </div>
                    </div>
                `;
                break;
            case 'stateplane':
                html = `
                    <div class="coord-input-group">
                        <div>
                            <label>X Coordinate (meters)</label>
                            <input type="number" id="spX" step="any" placeholder="e.g., 500000">
                        </div>
                        <div>
                            <label>Y Coordinate (meters)</label>
                            <input type="number" id="spY" step="any" placeholder="e.g., 4000000">
                        </div>
                    </div>
                    <div class="coord-input-group">
                        <div>
                            <label>State Plane Zone</label>
                            <select id="spZone">
                                <option value="NY_E">New York East</option>
                                <option value="NY_C">New York Central</option>
                                <option value="NY_W">New York West</option>
                                <option value="CA_I">California I</option>
                                <option value="CA_II">California II</option>
                                <option value="CA_III">California III</option>
                                <option value="TX_N">Texas North</option>
                                <option value="TX_C">Texas Central</option>
                                <option value="TX_S">Texas South</option>
                            </select>
                        </div>
                    </div>
                `;
                break;
        }
        
        coordinateInputs.innerHTML = html;
    }

    convertCoordinates() {
        const inputType = document.getElementById('inputType').value;
        let lat, lon;
        
        try {
            switch(inputType) {
                case 'latlon':
                    lat = parseFloat(document.getElementById('latitude').value);
                    lon = parseFloat(document.getElementById('longitude').value);
                    if (isNaN(lat) || isNaN(lon)) throw new Error('Invalid coordinates');
                    break;
                case 'utm':
                    const easting = parseFloat(document.getElementById('easting').value);
                    const northing = parseFloat(document.getElementById('northing').value);
                    const zone = parseInt(document.getElementById('zone').value);
                    const hemisphere = document.getElementById('hemisphere').value;
                    if (isNaN(easting) || isNaN(northing) || isNaN(zone)) throw new Error('Invalid UTM coordinates');
                    ({ lat, lon } = this.utmToLatLon(easting, northing, zone, hemisphere));
                    break;
                case 'mgrs':
                    const mgrs = document.getElementById('mgrs').value;
                    if (!mgrs) throw new Error('Invalid MGRS');
                    ({ lat, lon } = this.mgrsToLatLon(mgrs));
                    break;
                case 'stateplane':
                    const spX = parseFloat(document.getElementById('spX').value);
                    const spY = parseFloat(document.getElementById('spY').value);
                    const spZone = document.getElementById('spZone').value;
                    if (isNaN(spX) || isNaN(spY)) throw new Error('Invalid State Plane coordinates');
                    ({ lat, lon } = this.statePlaneToLatLon(spX, spY, spZone));
                    break;
            }
            
            this.displayResults(lat, lon);
            
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }

    utmToLatLon(easting, northing, zone, hemisphere) {
        // Simplified UTM to Lat/Lon conversion
        // This is a basic implementation - for production use, consider using a proper library like proj4js
        const k0 = 0.9996;
        const a = 6378137; // WGS84 semi-major axis
        const e2 = 0.00669438; // WGS84 first eccentricity squared
        
        const x = easting - 500000;
        const y = hemisphere === 'S' ? northing - 10000000 : northing;
        
        const m = y / k0;
        const mu = m / (a * (1 - e2/4 - 3*e2*e2/64 - 5*e2*e2*e2/256));
        
        const lat = mu + (3*e2/8 - 3*e2*e2/32 + 9*e2*e2*e2/1024) * Math.sin(2*mu) +
                   (15*e2*e2/256 - 45*e2*e2*e2/1024) * Math.sin(4*mu) +
                   (35*e2*e2*e2/3072) * Math.sin(6*mu);
        
        const lon = (zone - 1) * 6 - 180 + 3;
        
        return { lat: lat * 180 / Math.PI, lon: lon };
    }

    mgrsToLatLon(mgrs) {
        // Simplified MGRS to Lat/Lon conversion
        // This is a placeholder - for production use, consider using a proper library
        const zone = parseInt(mgrs.substring(0, 2));
        const band = mgrs.charAt(2);
        const square = mgrs.substring(3, 5);
        const easting = parseInt(mgrs.substring(5, 10));
        const northing = parseInt(mgrs.substring(10, 15));
        
        // Convert to UTM first, then to Lat/Lon
        return this.utmToLatLon(easting * 10, northing * 10, zone, band < 'N' ? 'S' : 'N');
    }

    statePlaneToLatLon(x, y, zone) {
        // Simplified State Plane to Lat/Lon conversion
        // This is a placeholder - for production use, consider using a proper library like proj4js
        const zoneParams = {
            'NY_E': { lat0: 40.5, lon0: -74.5, k0: 0.9999 },
            'NY_C': { lat0: 40.5, lon0: -76.5, k0: 0.9999 },
            'NY_W': { lat0: 40.5, lon0: -78.5, k0: 0.9999 },
            'CA_I': { lat0: 34.0, lon0: -118.0, k0: 0.9999 },
            'CA_II': { lat0: 36.0, lon0: -120.0, k0: 0.9999 },
            'CA_III': { lat0: 38.0, lon0: -122.0, k0: 0.9999 },
            'TX_N': { lat0: 31.0, lon0: -97.5, k0: 0.9999 },
            'TX_C': { lat0: 30.0, lon0: -99.0, k0: 0.9999 },
            'TX_S': { lat0: 28.0, lon0: -100.0, k0: 0.9999 }
        };
        
        const params = zoneParams[zone];
        if (!params) throw new Error('Unknown State Plane zone');
        
        // Simplified conversion - in reality this would involve complex projections
        const lat = params.lat0 + (y / 111000); // Rough conversion
        const lon = params.lon0 + (x / (111000 * Math.cos(lat * Math.PI / 180)));
        
        return { lat, lon };
    }

    latLonToUTM(lat, lon) {
        // Simplified Lat/Lon to UTM conversion
        const zone = Math.floor((lon + 180) / 6) + 1;
        const hemisphere = lat >= 0 ? 'N' : 'S';
        
        // This is a very simplified conversion
        const easting = ((lon - (zone - 1) * 6 + 3) * 111000) + 500000;
        const northing = lat * 111000;
        
        return { easting: Math.round(easting), northing: Math.round(northing), zone, hemisphere };
    }

    latLonToMGRS(lat, lon) {
        // Simplified Lat/Lon to MGRS conversion
        const utm = this.latLonToUTM(lat, lon);
        const mgrs = `${utm.zone.toString().padStart(2, '0')}${utm.hemisphere}WL${utm.easting.toString().padStart(5, '0')}${utm.northing.toString().padStart(5, '0')}`;
        return mgrs;
    }

    displayResults(lat, lon) {
        // Display Latitude/Longitude
        document.getElementById('latlonResult').textContent = 
            `${lat.toFixed(6)}°, ${lon.toFixed(6)}°`;
        
        // Convert to UTM
        const utm = this.latLonToUTM(lat, lon);
        document.getElementById('utmResult').textContent = 
            `Zone ${utm.zone}${utm.hemisphere}\nEasting: ${utm.easting}m\nNorthing: ${utm.northing}m`;
        
        // Convert to MGRS
        const mgrs = this.latLonToMGRS(lat, lon);
        document.getElementById('mgrsResult').textContent = mgrs;
        
        // Convert to State Plane (simplified)
        const spX = Math.round((lon + 74.5) * 111000);
        const spY = Math.round((lat - 40.5) * 111000);
        document.getElementById('stateplaneResult').textContent = 
            `X: ${spX}m\nY: ${spY}m\nZone: NY_E (example)`;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CoordinateConverter();
});
