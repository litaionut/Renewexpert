// Wind Speed Estimation JavaScript
class WindSpeedEstimator {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const calculateBtn = document.getElementById('calculateBtn');
        const surfaceRoughnessSelect = document.getElementById('surfaceRoughness');
        const customRoughnessGroup = document.getElementById('customRoughnessGroup');
        
        calculateBtn.addEventListener('click', () => {
            this.estimateWindSpeed();
        });
        
        surfaceRoughnessSelect.addEventListener('change', () => {
            if (surfaceRoughnessSelect.value === 'custom') {
                customRoughnessGroup.style.display = 'block';
            } else {
                customRoughnessGroup.style.display = 'none';
            }
        });
    }

    estimateWindSpeed() {
        try {
            // Get input values
            const referenceHeight = parseFloat(document.getElementById('referenceHeight').value);
            const referenceWindSpeed = parseFloat(document.getElementById('referenceWindSpeed').value);
            const targetHeight = parseFloat(document.getElementById('targetHeight').value);
            const surfaceRoughnessSelect = document.getElementById('surfaceRoughness');
            const atmosphericStability = document.getElementById('atmosphericStability').value;

            // Validate inputs
            if (isNaN(referenceHeight) || isNaN(referenceWindSpeed) || isNaN(targetHeight)) {
                throw new Error('Please fill in all required fields with valid numbers');
            }

            if (referenceHeight <= 0 || referenceWindSpeed <= 0 || targetHeight <= 0) {
                throw new Error('All values must be greater than zero');
            }

            if (targetHeight <= referenceHeight) {
                throw new Error('Target height must be greater than reference height');
            }

            // Get surface roughness
            let surfaceRoughness;
            if (surfaceRoughnessSelect.value === 'custom') {
                surfaceRoughness = parseFloat(document.getElementById('customRoughness').value);
                if (isNaN(surfaceRoughness) || surfaceRoughness <= 0) {
                    throw new Error('Please enter a valid custom roughness length');
                }
            } else {
                surfaceRoughness = parseFloat(surfaceRoughnessSelect.value);
            }

            // Calculate wind speeds using different methods
            const logarithmicResult = this.calculateLogarithmicLaw(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness);
            const powerLawResult = this.calculatePowerLaw(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness);
            const moninObukhovResult = this.calculateMoninObukhov(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness, atmosphericStability);
            
            // Calculate average
            const averageResult = (logarithmicResult + powerLawResult + moninObukhovResult) / 3;

            // Display results
            this.displayResults(logarithmicResult, powerLawResult, moninObukhovResult, averageResult);

            // Generate wind profile visualization
            this.generateWindProfile(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness);

            // Update analysis
            this.updateAnalysis(logarithmicResult, powerLawResult, moninObukhovResult, averageResult, targetHeight);

        } catch (error) {
            alert('Error: ' + error.message);
        }
    }

    calculateLogarithmicLaw(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness) {
        // Logarithmic law: U(z) = U(z_ref) × ln(z/z₀) / ln(z_ref/z₀)
        const numerator = Math.log(targetHeight / surfaceRoughness);
        const denominator = Math.log(referenceHeight / surfaceRoughness);
        
        if (denominator === 0) {
            throw new Error('Invalid surface roughness for logarithmic law calculation');
        }
        
        return referenceWindSpeed * (numerator / denominator);
    }

    calculatePowerLaw(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness) {
        // Power law: U(z) = U(z_ref) × (z/z_ref)^α
        // Wind shear exponent α varies with surface roughness
        const alpha = this.calculateWindShearExponent(surfaceRoughness);
        const ratio = targetHeight / referenceHeight;
        
        return referenceWindSpeed * Math.pow(ratio, alpha);
    }

    calculateMoninObukhov(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness, atmosphericStability) {
        // Simplified Monin-Obukhov similarity theory
        // U(z) = (u*/κ) × [ln(z/z₀) - ψ(z/L)]
        
        const kappa = 0.4; // von Kármán constant
        const frictionVelocity = this.calculateFrictionVelocity(referenceHeight, referenceWindSpeed, surfaceRoughness);
        
        // Stability correction function (simplified)
        const stabilityCorrection = this.calculateStabilityCorrection(targetHeight, atmosphericStability);
        
        const windSpeed = (frictionVelocity / kappa) * (Math.log(targetHeight / surfaceRoughness) - stabilityCorrection);
        
        return windSpeed;
    }

    calculateWindShearExponent(surfaceRoughness) {
        // Empirical relationship between surface roughness and wind shear exponent
        // Higher roughness -> higher shear exponent
        if (surfaceRoughness <= 0.01) return 0.1;  // Open water
        if (surfaceRoughness <= 0.1) return 0.15;  // Open terrain
        if (surfaceRoughness <= 0.5) return 0.2;   // Farmland/suburban
        if (surfaceRoughness <= 1.0) return 0.25;  // Urban areas
        return 0.3;  // Forest/very rough terrain
    }

    calculateFrictionVelocity(referenceHeight, referenceWindSpeed, surfaceRoughness) {
        // Calculate friction velocity from reference wind speed
        const kappa = 0.4;
        return (kappa * referenceWindSpeed) / Math.log(referenceHeight / surfaceRoughness);
    }

    calculateStabilityCorrection(height, atmosphericStability) {
        // Simplified stability correction function
        const L = 100; // Monin-Obukhov length (simplified)
        
        switch(atmosphericStability) {
            case 'stable':
                return 5 * (height / L);
            case 'unstable':
                return -2 * (height / L);
            case 'neutral':
            default:
                return 0;
        }
    }

    displayResults(logarithmicResult, powerLawResult, moninObukhovResult, averageResult) {
        // Display logarithmic law result
        document.getElementById('logarithmicResult').textContent = logarithmicResult.toFixed(2);

        // Display power law result
        document.getElementById('powerLawResult').textContent = powerLawResult.toFixed(2);

        // Display Monin-Obukhov result
        document.getElementById('moninObukhovResult').textContent = moninObukhovResult.toFixed(2);

        // Display average result
        document.getElementById('averageResult').textContent = averageResult.toFixed(2);
    }

    generateWindProfile(referenceHeight, referenceWindSpeed, targetHeight, surfaceRoughness) {
        const chartContainer = document.getElementById('windProfileChart');
        
        // Generate height levels for profile
        const heights = [];
        const windSpeeds = [];
        
        const minHeight = Math.max(surfaceRoughness * 10, 1); // Minimum height above roughness
        const maxHeight = Math.max(targetHeight, referenceHeight) * 1.2;
        
        for (let h = minHeight; h <= maxHeight; h += (maxHeight - minHeight) / 10) {
            heights.push(h);
            const windSpeed = this.calculateLogarithmicLaw(referenceHeight, referenceWindSpeed, h, surfaceRoughness);
            windSpeeds.push(windSpeed);
        }
        
        // Create visual representation
        const maxWindSpeed = Math.max(...windSpeeds);
        const maxHeightValue = Math.max(...heights);
        
        let chartHTML = '<div class="wind-profile-bars">';
        
        heights.forEach((height, index) => {
            const windSpeed = windSpeeds[index];
            const barHeight = (windSpeed / maxWindSpeed) * 100;
            const heightLabel = height < 1 ? height.toFixed(2) : height.toFixed(0);
            
            chartHTML += `
                <div class="wind-bar" style="height: ${barHeight}%;">
                    <div class="bar-value">${windSpeed.toFixed(1)}</div>
                    <div class="bar-label">${heightLabel}m</div>
                </div>
            `;
        });
        
        chartHTML += '</div>';
        chartContainer.innerHTML = chartHTML;
    }

    updateAnalysis(logarithmicResult, powerLawResult, moninObukhovResult, averageResult, targetHeight) {
        const analysisContainer = document.getElementById('analysisResults');
        let html = '';

        // Calculate differences between methods
        const maxDiff = Math.max(
            Math.abs(logarithmicResult - powerLawResult),
            Math.abs(logarithmicResult - moninObukhovResult),
            Math.abs(powerLawResult - moninObukhovResult)
        );

        // Method comparison
        html += '<p><strong>Method Comparison:</strong></p>';
        html += `<p>• Logarithmic Law: ${logarithmicResult.toFixed(2)} m/s</p>`;
        html += `<p>• Power Law: ${powerLawResult.toFixed(2)} m/s</p>`;
        html += `<p>• Monin-Obukhov: ${moninObukhovResult.toFixed(2)} m/s</p>`;
        html += `<p>• Average Estimate: ${averageResult.toFixed(2)} m/s</p>`;

        // Accuracy assessment
        if (maxDiff < 0.5) {
            html += '<p><strong>✓ High Confidence:</strong> Methods agree well</p>';
        } else if (maxDiff < 1.0) {
            html += '<p><strong>⚠ Medium Confidence:</strong> Some variation between methods</p>';
        } else {
            html += '<p><strong>⚠ Low Confidence:</strong> Significant variation - consider site-specific measurements</p>';
        }

        // Height-specific recommendations
        if (targetHeight > 100) {
            html += '<p><strong>High Altitude:</strong> Consider atmospheric stability effects</p>';
        }

        // Wind speed assessment
        if (averageResult > 12) {
            html += '<p><strong>High Wind Speed:</strong> Excellent for wind energy applications</p>';
        } else if (averageResult > 8) {
            html += '<p><strong>Moderate Wind Speed:</strong> Good for wind energy applications</p>';
        } else {
            html += '<p><strong>Low Wind Speed:</strong> May not be suitable for wind energy</p>';
        }

        analysisContainer.innerHTML = html;
    }

    // Utility methods
    calculateWindShearCoefficient(referenceHeight, referenceWindSpeed, targetHeight, targetWindSpeed) {
        // Calculate wind shear coefficient from two measurements
        return Math.log(targetWindSpeed / referenceWindSpeed) / Math.log(targetHeight / referenceHeight);
    }

    estimateWindPowerDensity(windSpeed, airDensity = 1.225) {
        // Estimate wind power density (W/m²)
        return 0.5 * airDensity * Math.pow(windSpeed, 3);
    }
}

// Initialize the estimator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WindSpeedEstimator();
});
