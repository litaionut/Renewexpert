// Layout Optimization JavaScript
class LayoutOptimizer {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const optimizeBtn = document.getElementById('optimizeBtn');
        if (optimizeBtn) {
            optimizeBtn.addEventListener('click', () => {
                this.optimizeLayout();
            });
        }
    }

    optimizeLayout() {
        try {
            // Get input values
            const projectType = document.getElementById('projectType').value;
            const siteArea = parseFloat(document.getElementById('siteArea').value);
            const turbineCapacity = parseFloat(document.getElementById('turbineCapacity').value);
            const rotorDiameter = parseFloat(document.getElementById('rotorDiameter').value);
            const windDirection = document.getElementById('windDirection').value;
            const terrainRoughness = parseFloat(document.getElementById('terrainRoughness').value);
            const constraints = document.getElementById('constraints').value;

            // Validate inputs
            if (isNaN(siteArea) || isNaN(turbineCapacity) || isNaN(rotorDiameter) || isNaN(terrainRoughness)) {
                throw new Error('Please fill in all required fields with valid numbers');
            }

            if (siteArea <= 0 || turbineCapacity <= 0 || rotorDiameter <= 0) {
                throw new Error('Site area, turbine capacity, and rotor diameter must be greater than zero');
            }

            // Calculate optimization results
            const optimalSpacing = this.calculateOptimalSpacing(rotorDiameter, terrainRoughness);
            const maxTurbines = this.calculateMaxTurbines(siteArea, optimalSpacing);
            const totalCapacity = maxTurbines * turbineCapacity;
            const energyProduction = this.calculateEnergyProduction(totalCapacity, windDirection);

            // Display results
            this.displayResults(optimalSpacing, maxTurbines, totalCapacity, energyProduction);

            // Update optimization analysis
            this.updateOptimizationAnalysis(optimalSpacing, maxTurbines, totalCapacity, energyProduction, projectType);

        } catch (error) {
            alert('Error: ' + error.message);
        }
    }

    calculateOptimalSpacing(rotorDiameter, terrainRoughness) {
        // Optimal spacing based on rotor diameter and terrain roughness
        const baseSpacing = rotorDiameter * 5; // 5D minimum spacing
        const roughnessFactor = 1 + (terrainRoughness * 0.1); // Increase spacing for rough terrain
        return baseSpacing * roughnessFactor;
    }

    calculateMaxTurbines(siteArea, spacing) {
        // Calculate maximum number of turbines that can fit
        const areaPerTurbine = Math.pow(spacing, 2); // Square spacing
        return Math.floor(siteArea / areaPerTurbine);
    }

    calculateEnergyProduction(totalCapacity, windDirection) {
        // Simplified energy production calculation
        const capacityFactor = 0.35; // 35% capacity factor
        const hoursPerYear = 8760;
        return totalCapacity * capacityFactor * hoursPerYear / 1000; // GWh/year
    }

    displayResults(optimalSpacing, maxTurbines, totalCapacity, energyProduction) {
        // Display optimal spacing
        document.getElementById('optimalSpacing').textContent = optimalSpacing.toFixed(0);

        // Display maximum turbines
        document.getElementById('maxTurbines').textContent = maxTurbines;

        // Display total capacity
        document.getElementById('totalCapacity').textContent = totalCapacity.toFixed(1);

        // Display energy production
        document.getElementById('energyProduction').textContent = energyProduction.toFixed(1);
    }

    updateOptimizationAnalysis(optimalSpacing, maxTurbines, totalCapacity, energyProduction, projectType) {
        const analysisContainer = document.getElementById('optimizationResults');
        let html = '';

        // Layout optimization analysis
        html += '<p><strong>Layout Optimization Analysis:</strong></p>';
        html += `<p>• Optimal Turbine Spacing: ${optimalSpacing.toFixed(0)}m</p>`;
        html += `<p>• Maximum Turbines: ${maxTurbines}</p>`;
        html += `<p>• Total Capacity: ${totalCapacity.toFixed(1)} MW</p>`;
        html += `<p>• Annual Energy Production: ${energyProduction.toFixed(1)} GWh/year</p>`;

        // Spacing assessment
        if (optimalSpacing >= 500) {
            html += '<p><strong>✓ Optimal Spacing:</strong> Good spacing for wake loss minimization</p>';
        } else if (optimalSpacing >= 400) {
            html += '<p><strong>⚠ Moderate Spacing:</strong> Consider wake loss effects</p>';
        } else {
            html += '<p><strong>⚠ Tight Spacing:</strong> Significant wake losses expected</p>';
        }

        // Project type specific recommendations
        if (projectType === 'wind') {
            html += '<p><strong>Wind Farm Recommendations:</strong></p>';
            html += '<p>• Consider prevailing wind direction for layout</p>';
            html += '<p>• Implement staggered rows to reduce wake effects</p>';
            html += '<p>• Account for terrain elevation changes</p>';
        } else if (projectType === 'solar') {
            html += '<p><strong>Solar Array Recommendations:</strong></p>';
            html += '<p>• Optimize tilt angle for maximum irradiance</p>';
            html += '<p>• Consider shading between rows</p>';
            html += '<p>• Account for seasonal sun path variations</p>';
        }

        // Capacity assessment
        if (totalCapacity >= 100) {
            html += '<p><strong>✓ Large Scale Project:</strong> Significant energy production potential</p>';
        } else if (totalCapacity >= 50) {
            html += '<p><strong>✓ Medium Scale Project:</strong> Good energy production potential</p>';
        } else {
            html += '<p><strong>⚠ Small Scale Project:</strong> Consider expansion opportunities</p>';
        }

        // Recommendations
        html += '<p><strong>Optimization Recommendations:</strong></p>';
        if (optimalSpacing < 400) {
            html += '<p>• Increase turbine spacing to reduce wake losses</p>';
        }
        if (maxTurbines < 10) {
            html += '<p>• Consider larger turbines for better capacity utilization</p>';
        }
        if (energyProduction < 100) {
            html += '<p>• Review site wind resource and turbine selection</p>';
        }

        analysisContainer.innerHTML = html;
    }

    // Utility methods
    calculateWakeLoss(spacing, rotorDiameter) {
        // Simplified wake loss calculation
        const spacingRatio = spacing / rotorDiameter;
        if (spacingRatio >= 8) return 2; // Very low wake loss
        if (spacingRatio >= 6) return 5;  // Low wake loss
        if (spacingRatio >= 4) return 10; // Moderate wake loss
        return 15; // High wake loss
    }

    optimizeForWindDirection(windDirection, siteArea) {
        // Optimize layout based on prevailing wind direction
        const directions = {
            'N': 0, 'NE': 45, 'E': 90, 'SE': 135,
            'S': 180, 'SW': 225, 'W': 270, 'NW': 315
        };
        return directions[windDirection] || 0;
    }

    calculateTerrainEffect(terrainRoughness, elevation) {
        // Calculate terrain effects on wind flow
        const roughnessFactor = 1 + (terrainRoughness * 0.05);
        const elevationFactor = 1 + (elevation * 0.001);
        return roughnessFactor * elevationFactor;
    }
}

// Initialize the optimizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new LayoutOptimizer();
});
