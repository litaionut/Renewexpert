from django.shortcuts import render
from django.http import HttpResponse
import os

def homepage(request):
    """
    Homepage view that displays all available apps in the Renewexpert platform
    """
    apps = [
        {
            'name': 'Coordinate Conversion',
            'description': 'Convert between different coordinate systems for renewable energy site analysis',
            'status': 'Available',
            'icon': '🗺️',
            'url': '/coordinate-conversion/'
        },
        {
            'name': 'Ice Throw Calculator',
            'description': 'Calculate ice throw distances and safety zones for wind turbines',
            'status': 'Available',
            'icon': '🧊',
            'url': '/ice-throw-calculator/'
        },
        {
            'name': 'Wind Speed Estimation',
            'description': 'Estimate wind speeds at different heights using meteorological models',
            'status': 'Available',
            'icon': '💨',
            'url': '/wind-speed-estimation/'
        },
        {
            'name': 'Wind Farm Energy Estimation',
            'description': 'Estimate annual energy production and capacity factors for wind farms',
            'status': 'Available',
            'icon': '🌬️',
            'url': '/wind-farm-energy-estimation/'
        },
        {
            'name': 'Solar PV Energy Estimation',
            'description': 'Estimate annual energy production and performance for solar photovoltaic systems',
            'status': 'Available',
            'icon': '☀️',
            'url': '/solar-pv-energy-estimation/'
        },
        {
            'name': 'Layout Optimization',
            'description': 'Optimize wind farm and solar array layouts for maximum energy production',
            'status': 'Available',
            'icon': '📐',
            'url': '/layout-optimization/'
        },
        {
            'name': 'Hybrid Project Optimization',
            'description': 'Optimize hybrid renewable energy systems combining wind, solar, and storage',
            'status': 'Available',
            'icon': '🔋',
            'url': '/hybrid-project-optimization/'
        },
        {
            'name': 'Hourly Time Series Production',
            'description': 'Generate and analyze hourly renewable energy production time series',
            'status': 'Available',
            'icon': '📊',
            'url': '/hourly-time-series-production/'
        },
        {
            'name': 'Wind Turbine Sound Calculation',
            'description': 'Calculate wind turbine noise levels and compliance with sound regulations',
            'status': 'Available',
            'icon': '🔊',
            'url': '/wind-turbine-sound-calculation/'
        },
        {
            'name': 'Wind Turbine Shadow Calculation',
            'description': 'Calculate shadow flicker effects and compliance with shadow regulations',
            'status': 'Available',
            'icon': '🌑',
            'url': '/wind-turbine-shadow-calculation/'
        },
        {
            'name': 'Site Compliance Check',
            'description': 'Check renewable energy project compliance with regulations and standards',
            'status': 'Available',
            'icon': '✅',
            'url': '/site-compliance-check/'
        },
        {
            'name': 'Wind Measurement Campaign Planning',
            'description': 'Plan and optimize wind measurement campaigns for site assessment',
            'status': 'Available',
            'icon': '📡',
            'url': '/wind-measurement-campaign-planning/'
        }
    ]
    
    context = {
        'apps': apps,
        'title': 'Renewexpert - Renewable Energy Expert Platform'
    }
    
    return render(request, 'Renewapp/homepage.html', context)

def coordinate_conversion(request):
    """
    Serve the Coordinate Conversion app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'coordinate_conversion', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def ice_throw_calculator(request):
    """
    Serve the Ice Throw Calculator app with SEO context
    """
    seo_context = {
        'page_title': 'Ice Throw Calculator | Wind Turbine Safety Zone Analysis - RenewExpert',
        'page_description': 'Professional ice throw calculator for wind turbines. Calculate ice throw distances, safety zones, and risk assessment for wind turbine installations. Essential tool for wind energy safety planning and compliance.',
        'page_keywords': 'ice throw calculator, wind turbine safety, ice throw distance, wind turbine safety zone, wind energy safety, ice throw analysis, wind turbine risk assessment, renewable energy safety',
        'canonical_url': 'https://renewexpert.com/ice-throw-calculator/',
        'og_title': 'Ice Throw Calculator | Wind Turbine Safety Zone Analysis',
        'og_description': 'Professional ice throw calculator for wind turbines. Calculate ice throw distances, safety zones, and risk assessment for wind turbine installations.',
        'og_image': 'https://renewexpert.com/static/images/ice-throw-calculator-og.jpg'
    }
    
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'ice_throw_calculator', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def wind_speed_estimation(request):
    """
    Serve the Wind Speed Estimation app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'wind_speed_estimation', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def wind_farm_energy_estimation(request):
    """
    Serve the Wind Farm Energy Estimation app with SEO context
    """
    seo_context = {
        'page_title': 'Wind Farm Energy Calculator | Annual Energy Production & Capacity Factor Analysis - RenewExpert',
        'page_description': 'Professional wind farm energy calculator for annual energy production estimation, capacity factor analysis, and wind farm performance optimization. Calculate wake losses, availability factors, and specific yield for wind energy projects.',
        'page_keywords': 'wind farm energy calculator, wind energy production estimation, wind farm capacity factor, wind energy analysis, wind power calculation, wind farm performance, renewable energy calculator, wind energy tools',
        'canonical_url': 'https://renewexpert.com/wind-farm-energy-estimation/',
        'og_title': 'Wind Farm Energy Calculator | Annual Energy Production & Capacity Factor Analysis',
        'og_description': 'Professional wind farm energy calculator for annual energy production estimation, capacity factor analysis, and wind farm performance optimization.',
        'og_image': 'https://renewexpert.com/static/images/wind-farm-calculator-og.jpg'
    }
    
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'wind_farm_energy_estimation', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def solar_pv_energy_estimation(request):
    """
    Serve the Solar PV Energy Estimation app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'solar_pv_energy_estimation', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def layout_optimization(request):
    """
    Serve the Layout Optimization app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'layout_optimization', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def hybrid_project_optimization(request):
    """
    Serve the Hybrid Project Optimization app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'hybrid_project_optimization', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def hourly_time_series_production(request):
    """
    Serve the Hourly Time Series Production app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'hourly_time_series_production', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def wind_turbine_sound_calculation(request):
    """
    Serve the Wind Turbine Sound Calculation app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'wind_turbine_sound_calculation', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def wind_turbine_shadow_calculation(request):
    """
    Serve the Wind Turbine Shadow Calculation app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'wind_turbine_shadow_calculation', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def site_compliance_check(request):
    """
    Serve the Site Compliance Check app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'site_compliance_check', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)

def wind_measurement_campaign_planning(request):
    """
    Serve the Wind Measurement Campaign Planning app
    """
    app_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'apps', 'wind_measurement_campaign_planning', 'index.html')
    with open(app_path, 'r', encoding='utf-8') as f:
        content = f.read()
    return HttpResponse(content)
