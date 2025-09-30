// Solar PV Energy Estimation JavaScript
class SolarPVEnergyEstimator {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const calculateBtn = document.getElementById('calculateBtn');
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => {
                this.calculateSolarEnergy();
            });
        }
    }

    calculateSolarEnergy() {
        try {
            // Get input values
            const systemCapacity = parseFloat(document.getElementById('systemCapacity').value);
            const panelEfficiency = parseFloat(document.getElementById('panelEfficiency').value);
            const tiltAngle = parseFloat(document.getElementById('tiltAngle').value);
            const azimuthAngle = parseFloat(document.getElementById('azimuthAngle').value);
            const latitude = parseFloat(document.getElementById('latitude').value);
            const longitude = parseFloat(document.getElementById('longitude').value);
            const irradiance = parseFloat(document.getElementById('irradiance').value);
            const systemLosses = parseFloat(document.getElementById('systemLosses').value);

            // Validate inputs
            if (isNaN(systemCapacity) || isNaN(panelEfficiency) || isNaN(tiltAngle) || 
                isNaN(azimuthAngle) || isNaN(latitude) || isNaN(longitude) || 
                isNaN(irradiance) || isNaN(systemLosses)) {
                throw new Error('Please fill in all required fields with valid numbers');
            }

            if (systemCapacity <= 0 || panelEfficiency <= 0 || irradiance <= 0) {
                throw new Error('System capacity, panel efficiency, and irradiance must be greater than zero');
            }

            // Calculate results
            const annualEnergy = this.calculateAnnualEnergy(systemCapacity, irradiance, systemLosses);
            const specificYield = this.calculateSpecificYield(annualEnergy, systemCapacity);
            const performanceRatio = this.calculatePerformanceRatio(irradiance, systemLosses);
            const capacityFactor = this.calculateCapacityFactor(annualEnergy, systemCapacity);

            // Display results
            this.displayResults(annualEnergy, specificYield, performanceRatio, capacityFactor);

            // Update detailed analysis
            this.updateDetailedAnalysis(annualEnergy, specificYield, performanceRatio, capacityFactor, irradiance);

        } catch (error) {
            alert('Error: ' + error.message);
        }
    }

    calculateAnnualEnergy(systemCapacity, irradiance, systemLosses) {
        // Annual energy = System capacity × Irradiance × (1 - System losses)
        const lossFactor = (100 - systemLosses) / 100;
        return systemCapacity * irradiance * lossFactor;
    }

    calculateSpecificYield(annualEnergy, systemCapacity) {
        // Specific yield = Annual energy / System capacity
        return annualEnergy / systemCapacity;
    }

    calculatePerformanceRatio(irradiance, systemLosses) {
        // Performance ratio = (100 - System losses) / 100
        return 100 - systemLosses;
    }

    calculateCapacityFactor(annualEnergy, systemCapacity) {
        // Capacity factor = Annual energy / (System capacity × 8760 hours)
        const maxPossibleEnergy = systemCapacity * 8760; // kWh/year
        return (annualEnergy / maxPossibleEnergy) * 100;
    }

    displayResults(annualEnergy, specificYield, performanceRatio, capacityFactor) {
        // Display annual energy production
        document.getElementById('annualEnergy').textContent = annualEnergy.toFixed(0);

        // Display specific yield
        document.getElementById('specificYield').textContent = specificYield.toFixed(0);

        // Display performance ratio
        document.getElementById('performanceRatio').textContent = performanceRatio.toFixed(1);

        // Display capacity factor
        document.getElementById('capacityFactor').textContent = capacityFactor.toFixed(1);
    }

    updateDetailedAnalysis(annualEnergy, specificYield, performanceRatio, capacityFactor, irradiance) {
        const analysisContainer = document.getElementById('detailedResults');
        let html = '';

        // Energy production assessment
        html += '<p><strong>Energy Production Analysis:</strong></p>';
        html += `<p>• Annual Energy Production: ${annualEnergy.toFixed(0)} kWh/year</p>`;
        html += `<p>• Specific Yield: ${specificYield.toFixed(0)} kWh/kWp/year</p>`;
        html += `<p>• Performance Ratio: ${performanceRatio.toFixed(1)}%</p>`;
        html += `<p>• Capacity Factor: ${capacityFactor.toFixed(1)}%</p>`;

        // Solar resource assessment
        if (irradiance >= 1800) {
            html += '<p><strong>✓ Excellent Solar Resource:</strong> High irradiance indicates strong energy potential</p>';
        } else if (irradiance >= 1500) {
            html += '<p><strong>✓ Good Solar Resource:</strong> Moderate irradiance suitable for solar energy</p>';
        } else if (irradiance >= 1200) {
            html += '<p><strong>⚠ Moderate Solar Resource:</strong> Lower irradiance may limit energy production</p>';
        } else {
            html += '<p><strong>⚠ Poor Solar Resource:</strong> Very low irradiance, consider other locations</p>';
        }

        // Performance assessment
        if (performanceRatio >= 85) {
            html += '<p><strong>✓ High Performance:</strong> Excellent system efficiency</p>';
        } else if (performanceRatio >= 75) {
            html += '<p><strong>✓ Good Performance:</strong> Good system efficiency</p>';
        } else {
            html += '<p><strong>⚠ Low Performance:</strong> Consider system optimization</p>';
        }

        // Specific yield assessment
        if (specificYield >= 1400) {
            html += '<p><strong>✓ High Specific Yield:</strong> Excellent energy production per kWp</p>';
        } else if (specificYield >= 1200) {
            html += '<p><strong>✓ Good Specific Yield:</strong> Good energy production per kWp</p>';
        } else {
            html += '<p><strong>⚠ Moderate Specific Yield:</strong> Average energy production per kWp</p>';
        }

        // Recommendations
        html += '<p><strong>Recommendations:</strong></p>';
        if (performanceRatio < 80) {
            html += '<p>• Consider system optimization to improve performance ratio</p>';
        }
        if (specificYield < 1200) {
            html += '<p>• Review panel orientation and tilt angle for better yield</p>';
        }
        if (irradiance < 1500) {
            html += '<p>• Consider higher efficiency panels for low irradiance conditions</p>';
        }

        analysisContainer.innerHTML = html;
    }

    // Utility methods
    calculateOptimalTiltAngle(latitude) {
        // Optimal tilt angle is typically latitude ± 15 degrees
        return latitude;
    }

    calculateAzimuthCorrection(azimuthAngle) {
        // Azimuth correction for energy production
        // South-facing (180°) is optimal in Northern Hemisphere
        const optimalAzimuth = 180;
        const deviation = Math.abs(azimuthAngle - optimalAzimuth);
        return Math.max(0, 100 - (deviation / 180) * 20); // Up to 20% loss for poor orientation
    }

    estimateTemperatureLoss(ambientTemperature) {
        // Temperature coefficient effect on panel efficiency
        const temperatureCoefficient = -0.004; // -0.4% per °C
        const standardTemperature = 25; // °C
        return Math.max(0, 100 + (ambientTemperature - standardTemperature) * temperatureCoefficient * 100);
    }
}

// Initialize the estimator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SolarPVEnergyEstimator();
});



