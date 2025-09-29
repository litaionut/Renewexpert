from django.urls import path
from . import views

app_name = 'Renewapp'

urlpatterns = [
    path('', views.homepage, name='homepage'),
    path('coordinate-conversion/', views.coordinate_conversion, name='coordinate_conversion'),
    path('ice-throw-calculator/', views.ice_throw_calculator, name='ice_throw_calculator'),
    path('wind-speed-estimation/', views.wind_speed_estimation, name='wind_speed_estimation'),
    path('wind-farm-energy-estimation/', views.wind_farm_energy_estimation, name='wind_farm_energy_estimation'),
    path('solar-pv-energy-estimation/', views.solar_pv_energy_estimation, name='solar_pv_energy_estimation'),
    path('layout-optimization/', views.layout_optimization, name='layout_optimization'),
    path('hybrid-project-optimization/', views.hybrid_project_optimization, name='hybrid_project_optimization'),
    path('hourly-time-series-production/', views.hourly_time_series_production, name='hourly_time_series_production'),
    path('wind-turbine-sound-calculation/', views.wind_turbine_sound_calculation, name='wind_turbine_sound_calculation'),
    path('wind-turbine-shadow-calculation/', views.wind_turbine_shadow_calculation, name='wind_turbine_shadow_calculation'),
    path('site-compliance-check/', views.site_compliance_check, name='site_compliance_check'),
    path('wind-measurement-campaign-planning/', views.wind_measurement_campaign_planning, name='wind_measurement_campaign_planning'),
]
