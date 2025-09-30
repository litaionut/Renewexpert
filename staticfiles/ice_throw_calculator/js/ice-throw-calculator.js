// Ice Throw Calculator JavaScript
class IceThrowCalculator {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const calculateBtn = document.getElementById('calculateBtn');
        calculateBtn.addEventListener('click', () => {
            this.calculateIceThrow();
        });
    }

    calculateIceThrow() {
        try {
            // Get input values
            const rotorDiameter = parseFloat(document.getElementById('rotorDiameter').value);
            const hubHeight = parseFloat(document.getElementById('hubHeight').value);
            const windSpeed = parseFloat(document.getElementById('windSpeed').value);
            const tipSpeedRatio = parseFloat(document.getElementById('tipSpeedRatio').value);
            const iceThickness = parseFloat(document.getElementById('iceThickness').value);
            const iceDensity = parseFloat(document.getElementById('iceDensity').value);

            // Validate inputs
            if (isNaN(rotorDiameter) || isNaN(hubHeight) || isNaN(windSpeed) || 
                isNaN(tipSpeedRatio) || isNaN(iceThickness) || isNaN(iceDensity)) {
                throw new Error('Please fill in all required fields with valid numbers');
            }

            if (rotorDiameter <= 0 || hubHeight <= 0 || windSpeed <= 0 || 
                tipSpeedRatio <= 0 || iceThickness <= 0 || iceDensity <= 0) {
                throw new Error('All values must be greater than zero');
            }

            // Calculate blade tip speed
            const tipSpeed = this.calculateTipSpeed(windSpeed, tipSpeedRatio);

            // Calculate ice mass
            const iceMass = this.calculateIceMass(rotorDiameter, iceThickness, iceDensity);

            // Calculate maximum throw distance
            const maxDistance = this.calculateThrowDistance(tipSpeed);

            // Calculate safety zone radius
            const safetyZone = this.calculateSafetyZone(maxDistance);

            // Display results
            this.displayResults(tipSpeed, iceMass, maxDistance, safetyZone);

            // Update safety recommendations
            this.updateSafetyRecommendations(maxDistance, iceMass);

        } catch (error) {
            alert('Error: ' + error.message);
        }
    }

    calculateTipSpeed(windSpeed, tipSpeedRatio) {
        // Tip speed = wind speed × tip speed ratio
        return windSpeed * tipSpeedRatio;
    }

    calculateIceMass(rotorDiameter, iceThickness, iceDensity) {
        // Assume ice forms on a portion of the blade surface
        // Using simplified model: ice mass = area × thickness × density
        const bladeArea = Math.PI * Math.pow(rotorDiameter / 2, 2);
        const iceVolume = bladeArea * (iceThickness / 1000); // Convert mm to m
        return iceVolume * iceDensity;
    }

    calculateThrowDistance(tipSpeed) {
        // Ice throw distance calculation based on projectile motion
        // Using the formula: d = (v² × sin(2θ)) / g
        // For maximum distance, θ = 45°, so sin(2×45°) = sin(90°) = 1
        const g = 9.81; // gravitational acceleration (m/s²)
        const releaseAngle = 45; // degrees
        const angleRadians = (releaseAngle * Math.PI) / 180;
        
        const throwDistance = (Math.pow(tipSpeed, 2) * Math.sin(2 * angleRadians)) / g;
        
        // Add some additional factors for safety margin
        const safetyFactor = 1.2; // 20% safety margin
        
        return throwDistance * safetyFactor;
    }

    calculateSafetyZone(maxDistance) {
        // Safety zone should be larger than maximum throw distance
        // Add additional buffer for safety
        const safetyBuffer = 50; // meters
        return maxDistance + safetyBuffer;
    }

    displayResults(tipSpeed, iceMass, maxDistance, safetyZone) {
        // Display blade tip speed
        document.getElementById('tipSpeed').textContent = tipSpeed.toFixed(1);

        // Display ice mass
        document.getElementById('iceMass').textContent = iceMass.toFixed(1);

        // Display maximum throw distance
        document.getElementById('maxDistance').textContent = maxDistance.toFixed(1);

        // Display safety zone radius
        document.getElementById('safetyZone').textContent = safetyZone.toFixed(1);
    }

    updateSafetyRecommendations(maxDistance, iceMass) {
        const recommendations = document.getElementById('safetyRecommendations');
        let html = '';

        // Basic recommendations
        html += '<p>• Maintain minimum safety distance from turbine</p>';
        html += '<p>• Consider ice detection systems</p>';
        html += '<p>• Implement de-icing measures during winter</p>';

        // Distance-specific recommendations
        if (maxDistance > 200) {
            html += '<p>• <strong>High Risk:</strong> Consider turbine shutdown during ice conditions</p>';
        } else if (maxDistance > 100) {
            html += '<p>• <strong>Medium Risk:</strong> Implement enhanced monitoring</p>';
        } else {
            html += '<p>• <strong>Low Risk:</strong> Standard safety protocols sufficient</p>';
        }

        // Mass-specific recommendations
        if (iceMass > 100) {
            html += '<p>• <strong>Heavy Ice:</strong> Consider blade heating systems</p>';
        }

        // Wind speed considerations
        const windSpeed = parseFloat(document.getElementById('windSpeed').value);
        if (windSpeed > 15) {
            html += '<p>• <strong>High Wind:</strong> Ice throw risk increases significantly</p>';
        }

        recommendations.innerHTML = html;
    }

    // Additional utility methods
    calculateBladeArea(rotorDiameter) {
        return Math.PI * Math.pow(rotorDiameter / 2, 2);
    }

    calculateRotorSpeed(windSpeed, tipSpeedRatio, rotorDiameter) {
        const tipSpeed = this.calculateTipSpeed(windSpeed, tipSpeedRatio);
        const circumference = Math.PI * rotorDiameter;
        return tipSpeed / circumference; // revolutions per second
    }

    // Method to estimate ice accumulation rate (simplified)
    estimateIceAccumulation(temperature, humidity, windSpeed) {
        // Simplified ice accumulation model
        // This would typically require more complex meteorological data
        if (temperature < 0 && humidity > 80) {
            return 0.5; // mm/hour
        }
        return 0;
    }
}

// Initialize the calculator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new IceThrowCalculator();
});
