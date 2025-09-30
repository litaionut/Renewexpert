// Wind Farm Energy Estimation JavaScript
class WindFarmEnergyEstimator {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const calculateBtn = document.getElementById('calculateBtn');
        calculateBtn.addEventListener('click', () => {
            this.calculateEnergyProduction();
        });
    }

    calculateEnergyProduction() {
        try {
            // Get input values
            const numTurbines = parseInt(document.getElementById('numTurbines').value);
            const turbineCapacity = parseFloat(document.getElementById('turbineCapacity').value);
            const rotorDiameter = parseFloat(document.getElementById('rotorDiameter').value);
            const hubHeight = parseFloat(document.getElementById('hubHeight').value);
            const averageWindSpeed = parseFloat(document.getElementById('averageWindSpeed').value);
            const windShearExponent = parseFloat(document.getElementById('windShearExponent').value);
            const availability = parseFloat(document.getElementById('availability').value);
            const wakeLoss = parseFloat(document.getElementById('wakeLoss').value);

            // Validate inputs
            if (isNaN(numTurbines) || isNaN(turbineCapacity) || isNaN(rotorDiameter) || 
                isNaN(hubHeight) || isNaN(averageWindSpeed) || isNaN(windShearExponent) || 
                isNaN(availability) || isNaN(wakeLoss)) {
                throw new Error('Please fill in all required fields with valid numbers');
            }

            if (numTurbines <= 0 || turbineCapacity <= 0 || rotorDiameter <= 0 || 
                hubHeight <= 0 || averageWindSpeed <= 0) {
                throw new Error('All values must be greater than zero');
            }

            if (availability < 0 || availability > 100 || wakeLoss < 0 || wakeLoss > 100) {
                throw new Error('Availability and wake loss must be between 0 and 100%');
            }

            // Calculate results
            const totalCapacity = numTurbines * turbineCapacity;
            const annualEnergy = this.calculateAnnualEnergy(numTurbines, turbineCapacity, rotorDiameter, 
                                                           hubHeight, averageWindSpeed, windShearExponent, 
                                                           availability, wakeLoss);
            const capacityFactor = this.calculateCapacityFactor(annualEnergy, totalCapacity);
            const specificYield = this.calculateSpecificYield(annualEnergy, rotorDiameter, numTurbines);

            // Display results
            this.displayResults(totalCapacity, annualEnergy, capacityFactor, specificYield);

            // Update detailed analysis
            this.updateDetailedAnalysis(annualEnergy, capacityFactor, averageWindSpeed, wakeLoss, availability);

        } catch (error) {
            alert('Error: ' + error.message);
        }
    }

    calculateAnnualEnergy(numTurbines, turbineCapacity, rotorDiameter, hubHeight, 
                         averageWindSpeed, windShearExponent, availability, wakeLoss) {
        // Calculate wind speed at hub height
        const referenceHeight = 10; // Standard reference height
        const hubWindSpeed = averageWindSpeed * Math.pow(hubHeight / referenceHeight, windShearExponent);

        // Calculate power curve approximation
        const cutInSpeed = 3.0; // m/s
        const ratedSpeed = 12.0; // m/s
        const cutOutSpeed = 25.0; // m/s

        let annualEnergyPerTurbine = 0;

        // Simplified power curve calculation
        if (hubWindSpeed >= cutInSpeed && hubWindSpeed <= cutOutSpeed) {
            let powerOutput;
            
            if (hubWindSpeed <= ratedSpeed) {
                // Below rated speed - cubic relationship
                powerOutput = turbineCapacity * Math.pow(hubWindSpeed / ratedSpeed, 3);
            } else {
                // At or above rated speed
                powerOutput = turbineCapacity;
            }

            // Convert to annual energy (8760 hours)
            annualEnergyPerTurbine = powerOutput * 8760; // MWh/year
        }

        // Apply availability and wake losses
        const availabilityFactor = availability / 100;
        const wakeFactor = (100 - wakeLoss) / 100;
        
        const totalAnnualEnergy = annualEnergyPerTurbine * numTurbines * availabilityFactor * wakeFactor;
        
        return totalAnnualEnergy / 1000; // Convert to GWh/year
    }

    calculateCapacityFactor(annualEnergy, totalCapacity) {
        // Capacity factor = Annual Energy / (Capacity × Hours in Year)
        const hoursInYear = 8760;
        const maxPossibleEnergy = totalCapacity * hoursInYear / 1000; // GWh/year
        return (annualEnergy / maxPossibleEnergy) * 100;
    }

    calculateSpecificYield(annualEnergy, rotorDiameter, numTurbines) {
        // Specific yield = Annual Energy / Total Swept Area
        const sweptAreaPerTurbine = Math.PI * Math.pow(rotorDiameter / 2, 2); // m²
        const totalSweptArea = sweptAreaPerTurbine * numTurbines; // m²
        const annualEnergyMWh = annualEnergy * 1000; // Convert GWh to MWh
        
        return (annualEnergyMWh * 1000) / totalSweptArea; // kWh/m²/year
    }

    displayResults(totalCapacity, annualEnergy, capacityFactor, specificYield) {
        // Display total capacity
        document.getElementById('totalCapacity').textContent = totalCapacity.toFixed(1);

        // Display annual energy production
        document.getElementById('annualEnergy').textContent = annualEnergy.toFixed(1);

        // Display capacity factor
        document.getElementById('capacityFactor').textContent = capacityFactor.toFixed(1);

        // Display specific yield
        document.getElementById('specificYield').textContent = specificYield.toFixed(0);
    }

    updateDetailedAnalysis(annualEnergy, capacityFactor, averageWindSpeed, wakeLoss, availability) {
        const analysisContainer = document.getElementById('detailedResults');
        let html = '';

        // Energy production assessment
        html += '<p><strong>Energy Production Analysis:</strong></p>';
        html += `<p>• Annual Energy Production: ${annualEnergy.toFixed(1)} GWh/year</p>`;
        html += `<p>• Capacity Factor: ${capacityFactor.toFixed(1)}%</p>`;

        // Wind resource assessment
        if (averageWindSpeed >= 8.0) {
            html += '<p><strong>✓ Excellent Wind Resource:</strong> High wind speeds indicate strong energy potential</p>';
        } else if (averageWindSpeed >= 6.5) {
            html += '<p><strong>✓ Good Wind Resource:</strong> Moderate wind speeds suitable for wind energy</p>';
        } else {
            html += '<p><strong>⚠ Moderate Wind Resource:</strong> Lower wind speeds may limit energy production</p>';
        }

        // Capacity factor assessment
        if (capacityFactor >= 40) {
            html += '<p><strong>✓ High Capacity Factor:</strong> Excellent wind farm performance</p>';
        } else if (capacityFactor >= 30) {
            html += '<p><strong>✓ Good Capacity Factor:</strong> Good wind farm performance</p>';
        } else if (capacityFactor >= 20) {
            html += '<p><strong>⚠ Moderate Capacity Factor:</strong> Average wind farm performance</p>';
        } else {
            html += '<p><strong>⚠ Low Capacity Factor:</strong> Below average performance</p>';
        }

        // Loss analysis
        html += '<p><strong>Loss Analysis:</strong></p>';
        html += `<p>• Availability Loss: ${(100 - availability).toFixed(1)}%</p>`;
        html += `<p>• Wake Loss: ${wakeLoss.toFixed(1)}%</p>`;
        html += `<p>• Total Losses: ${((100 - availability) + wakeLoss).toFixed(1)}%</p>`;

        // Recommendations
        html += '<p><strong>Recommendations:</strong></p>';
        if (wakeLoss > 10) {
            html += '<p>• Consider optimizing turbine spacing to reduce wake losses</p>';
        }
        if (availability < 95) {
            html += '<p>• Review maintenance schedules to improve availability</p>';
        }
        if (capacityFactor < 25) {
            html += '<p>• Consider higher capacity turbines or better wind resource sites</p>';
        }

        analysisContainer.innerHTML = html;
    }

    // Utility methods
    calculatePowerCurve(windSpeed, cutInSpeed = 3.0, ratedSpeed = 12.0, cutOutSpeed = 25.0, ratedPower = 1.0) {
        if (windSpeed < cutInSpeed || windSpeed > cutOutSpeed) {
            return 0;
        }
        
        if (windSpeed <= ratedSpeed) {
            return ratedPower * Math.pow(windSpeed / ratedSpeed, 3);
        } else {
            return ratedPower;
        }
    }

    estimateWakeLoss(turbineSpacing, rotorDiameter) {
        // Simplified wake loss estimation based on spacing ratio
        const spacingRatio = turbineSpacing / rotorDiameter;
        
        if (spacingRatio >= 10) return 2; // Very low wake loss
        if (spacingRatio >= 8) return 5;  // Low wake loss
        if (spacingRatio >= 6) return 8;  // Moderate wake loss
        if (spacingRatio >= 4) return 12; // High wake loss
        return 15; // Very high wake loss
    }
}

// Initialize the estimator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WindFarmEnergyEstimator();
});
