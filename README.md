# Renewexpert - Renewable Energy Expert Platform

A comprehensive Django-based platform providing specialized tools for renewable energy analysis, optimization, and compliance checking.

## 🌱 Overview

Renewexpert is a web-based platform that offers a suite of renewable energy analysis tools designed for engineers, developers, and energy professionals. The platform provides both wind and solar energy analysis capabilities with a focus on accuracy, usability, and professional-grade calculations.

## 🚀 Features

### Available Applications

#### Site Analysis & Assessment
- **🗺️ Coordinate Conversion** - Convert between different coordinate systems (Lat/Lon, UTM, MGRS, State Plane)
- **💨 Wind Speed Estimation** - Estimate wind speeds at different heights using meteorological models
- **📡 Wind Measurement Campaign Planning** - Plan and optimize wind measurement campaigns

#### Energy Production Analysis
- **🌬️ Wind Farm Energy Estimation** - Calculate annual energy production and capacity factors
- **☀️ Solar PV Energy Estimation** - Estimate solar photovoltaic system performance
- **📊 Hourly Time Series Production** - Generate and analyze hourly production data

#### Safety & Compliance
- **🧊 Ice Throw Calculator** - Calculate ice throw distances and safety zones
- **🔊 Wind Turbine Sound Calculation** - Calculate noise levels and compliance
- **🌑 Wind Turbine Shadow Calculation** - Calculate shadow flicker effects
- **✅ Site Compliance Check** - Check regulatory compliance

#### Optimization & Planning
- **📐 Layout Optimization** - Optimize wind farm and solar array layouts
- **🔋 Hybrid Project Optimization** - Optimize hybrid renewable energy systems

## 🛠️ Technology Stack

- **Backend**: Django 5.2.6
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Database**: SQLite (development)
- **Styling**: Custom CSS with modern design patterns
- **Architecture**: Modular app-based structure

## 📁 Project Structure

```
Renewexpert/
├── apps/                          # Internal applications
│   ├── coordinate_conversion/     # Coordinate system conversion
│   ├── ice_throw_calculator/      # Ice throw safety calculations
│   ├── wind_speed_estimation/     # Wind speed profile analysis
│   ├── wind_farm_energy_estimation/ # Wind farm energy analysis
│   ├── solar_pv_energy_estimation/  # Solar PV system analysis
│   ├── layout_optimization/       # Wind/solar layout optimization
│   ├── hybrid_project_optimization/ # Hybrid system optimization
│   ├── hourly_time_series_production/ # Time series analysis
│   ├── wind_turbine_sound_calculation/ # Noise level calculations
│   ├── wind_turbine_shadow_calculation/ # Shadow flicker analysis
│   ├── site_compliance_check/     # Regulatory compliance checking
│   └── wind_measurement_campaign_planning/ # Measurement planning
├── Renewapp/                      # Main Django application
│   ├── templates/                 # Django templates
│   ├── views.py                   # View functions
│   └── urls.py                    # URL routing
├── renewexpert/                   # Django project settings
│   ├── settings.py                # Project configuration
│   └── urls.py                    # Main URL configuration
├── static/                        # Static files
├── venv/                          # Virtual environment
└── manage.py                      # Django management script
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Renewexpert.git
   cd Renewexpert
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install django
   ```

4. **Run the development server**
   ```bash
   python manage.py runserver
   ```

5. **Access the application**
   Open your browser and navigate to `http://127.0.0.1:8000/`

## 📊 Application Details

### Wind Farm Energy Estimation
- Calculates annual energy production using power curve analysis
- Accounts for wake losses and availability factors
- Provides capacity factor and specific yield calculations
- Includes performance recommendations based on results

### Ice Throw Calculator
- Calculates ice throw distances using projectile motion physics
- Considers blade tip speed, ice mass, and safety factors
- Provides safety zone recommendations
- Includes risk assessment based on calculated parameters

### Wind Speed Estimation
- Multiple calculation methods: Logarithmic Law, Power Law, Monin-Obukhov
- Accounts for surface roughness and atmospheric stability
- Visual wind profile representation
- Method comparison and confidence assessment

### Coordinate Conversion
- Supports Latitude/Longitude, UTM, MGRS, and State Plane systems
- Real-time conversion between all supported systems
- Professional-grade coordinate transformation
- Essential for renewable energy site mapping

## 🔧 Development

### Adding New Applications

1. Create app folder in `apps/` directory
2. Add HTML, CSS, and JavaScript files
3. Create Django view function in `Renewapp/views.py`
4. Add URL pattern in `Renewapp/urls.py`
5. Update homepage app list in `views.py`

### Code Structure

Each application follows a consistent structure:
- `index.html` - Main application interface
- `static/css/style.css` - Application styling
- `static/js/` - JavaScript functionality

## 📈 Future Enhancements

- [ ] Database integration for project storage
- [ ] User authentication and project management
- [ ] Advanced visualization with charts and graphs
- [ ] API endpoints for external integrations
- [ ] Mobile-responsive design improvements
- [ ] Additional renewable energy technologies
- [ ] Export functionality for reports and data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

For questions, suggestions, or collaboration opportunities, please open an issue or contact the development team.

## 🙏 Acknowledgments

- Django framework for the robust web application foundation
- Renewable energy industry standards and best practices
- Open-source community for inspiration and tools

---

**Renewexpert** - Empowering renewable energy professionals with advanced analysis tools.
