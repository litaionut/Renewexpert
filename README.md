# RenewExpert - Professional Renewable Energy Analysis Platform

A comprehensive Django-based platform providing specialized tools for renewable energy analysis, optimization, and compliance checking.

## 🌱 Overview

RenewExpert is a web-based platform that offers a suite of renewable energy analysis tools designed for engineers, developers, and energy professionals. The platform provides both wind and solar energy analysis capabilities with a focus on accuracy, usability, and professional-grade calculations.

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

## 📋 Development Rules & Guidelines

### Code Standards
- **Python Style**: Follow PEP 8 guidelines, use type hints, and write descriptive docstrings
- **Django Conventions**: Use Django's built-in features, follow MVT pattern, implement proper error handling
- **Security**: Always validate user input, use CSRF protection, never expose sensitive data
- **Testing**: Write tests for all new functionality, aim for 80%+ coverage
- **Performance**: Use database indexes, implement caching, optimize queries to avoid N+1 problems

### Code Organization Rules
- **Function Separation**: Always keep functions and classes in separate, focused modules
- **Single Responsibility**: Each function/class should have one clear purpose
- **Modular Design**: Create reusable, independent components
- **Incremental Development**: Implement small, focused changes incrementally
- **Test-Driven Changes**: Always test changes before implementing new features
- **No Force Implementation**: Never force changes without proper testing and validation

### File Organization
- Keep models in separate files when they exceed 200 lines
- Use Django apps to organize functionality logically
- Place static files in appropriate directories
- Use templates/ directory for HTML templates
- Document API endpoints and their parameters

### Renewable Energy Specific Rules
- Always include units in calculations and display
- Provide confidence intervals for estimates
- Include safety factors in all safety-related calculations
- Validate input ranges against industry standards
- Include references to calculation methods used

### Testing Standards
- **Test Before Implementation**: Always test changes incrementally before adding new features
- **Small Change Testing**: Test each small change individually before combining
- **Regression Testing**: Ensure existing functionality remains intact after changes
- **Validation Testing**: Validate all calculations and results before deployment
- **Coverage Requirements**: Maintain at least 80% test coverage for all modules

### SEO Optimization Standards
- **Meta Tags**: Every page must have unique title, description, keywords, and Open Graph tags
- **Structured Data**: Implement JSON-LD schema for renewable energy tools and calculators
- **Core Web Vitals**: Optimize for LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Mobile-First**: Responsive design with mobile optimization priority
- **URL Structure**: Clean, descriptive URLs with relevant renewable energy keywords
- **Content Strategy**: Target keywords like "wind energy calculator", "solar power estimation", "renewable energy analysis"
- **Technical SEO**: Proper heading hierarchy, internal linking, XML sitemap
- **Accessibility**: WCAG 2.1 AA compliance for better SEO and user experience
- **Performance**: Image optimization, CSS/JS minification, CDN implementation
- **Schema Markup**: Use appropriate schema for tools, calculators, and educational content

## 📁 Project Structure

```
Renewexpert/
├── apps/                          # Individual applications
│   ├── coordinate_conversion/       # Coordinate system conversion
│   ├── ice_throw_calculator/       # Ice throw safety calculations
│   ├── wind_speed_estimation/      # Wind speed profile analysis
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

### Development Workflow

1. **Plan**: Define requirements and create small, focused tasks
2. **Design**: Create modular, reusable components
3. **Implement**: Write small, testable functions incrementally
4. **Test**: Test each change individually before combining
5. **Validate**: Ensure calculations and results are accurate
6. **Deploy**: Only deploy after thorough testing and validation

## 📈 Future Enhancements

- [ ] Master utility app for shared functions and classes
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
3. Follow the development rules and testing standards
4. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
5. Push to the branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

For questions, suggestions, or collaboration opportunities, please open an issue or contact the development team.

## 🙏 Acknowledgments

- Django framework for the robust web application foundation
- Renewable energy industry standards and best practices
- Open-source community for inspiration and tools

---

**RenewExpert** - Empowering renewable energy professionals with advanced analysis tools.