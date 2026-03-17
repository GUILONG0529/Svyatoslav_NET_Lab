import random
import os
import requests
from datetime import datetime, timedelta
from collections import OrderedDict

class WeatherService:
    def __init__(self, cache_ttl=300):
        self.cache_ttl = cache_ttl
        self.cache = OrderedDict()
        self.api_key = os.getenv('QWEATHER_API_KEY', '')
        self.use_real_api = bool(self.api_key)
        self.api_host = 'p42r6xmxna.re.qweatherapi.com'
        
        self.weather_types = ['Sunny', 'Cloudy', 'Overcast', 'Light Rain', 'Moderate Rain', 'Thunderstorm', 'Heavy Rain', 'Snow']
        self.weather_icons = {
            'Sunny': '☀️',
            'Cloudy': '⛅',
            'Overcast': '☁️',
            'Light Rain': '🌧️',
            'Moderate Rain': '🌧️',
            'Heavy Rain': '⛈️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Dust': '🌫️',
            'Sand': '🌪️',
            'Sandstorm': '🌪️',
            'Partly Cloudy': '⛅',
            'Partly Sunny': '⛅',
            'Hot': '🔥',
            'Cold': '❄️',
            'Unknown': '🌈'
        }
        
        self.qweather_code_map = {
            '100': 'Sunny', '101': 'Cloudy', '102': 'Partly Cloudy', '103': 'Partly Sunny',
            '104': 'Overcast', '150': 'Sunny', '151': 'Sunny', '152': 'Sunny', '153': 'Sunny',
            '300': 'Sunny', '301': 'Sunny', '302': 'Thunderstorm', '303': 'Thunderstorm with Hail',
            '304': 'Thunderstorm with Hail', '305': 'Light Rain', '306': 'Moderate Rain', '307': 'Heavy Rain',
            '308': 'Extreme Rain', '309': 'Light Rain', '310': 'Moderate Rain', '311': 'Heavy Rain',
            '312': 'Storm', '313': 'Storm', '314': 'Heavy Storm', '315': 'Severe Storm',
            '316': 'Freezing Rain', '317': 'Light Rain', '318': 'Moderate Rain', '350': 'Thunderstorm',
            '351': 'Thunderstorm', '399': 'Light Rain',
            '400': 'Light Snow', '401': 'Moderate Snow', '402': 'Heavy Snow', '403': 'Blizzard',
            '404': 'Sleet', '405': 'Sleet', '406': 'Sleet', '407': 'Light Snow',
            '408': 'Moderate Snow', '409': 'Heavy Snow', '410': 'Blizzard', '499': 'Light Snow',
            '500': 'Dust', '501': 'Sand', '502': 'Sandstorm', '503': 'Severe Sandstorm',
            '504': 'Dust', '507': 'Sandstorm', '508': 'Sandstorm', '509': 'Sandstorm',
            '510': 'Sandstorm', '511': 'Sandstorm', '512': 'Sandstorm', '513': 'Sandstorm',
            '514': 'Sandstorm', '515': 'Sandstorm', '900': 'Hot', '901': 'Cold',
            '999': 'Unknown'
        }
        
        self.wind_dir_map = {
            '北风': 'North Wind',
            '南风': 'South Wind',
            '东风': 'East Wind',
            '西风': 'West Wind',
            '东北风': 'Northeast Wind',
            '东南风': 'Southeast Wind',
            '西北风': 'Northwest Wind',
            '西南风': 'Southwest Wind',
            '北': 'North Wind',
            '南': 'South Wind',
            '东': 'East Wind',
            '西': 'West Wind',
            '东北': 'Northeast Wind',
            '东南': 'Southeast Wind',
            '西北': 'Northwest Wind',
            '西南': 'Southwest Wind'
        }
        
        self.city_ids = {
            'Beijing': '101010100',
            'Shanghai': '101020100',
            'Guangzhou': '101280101',
            'Shenzhen': '101280601',
            'Hangzhou': '101210101',
            'Chengdu': '101270101',
            'Xi\'an': '101110101',
            'Jinan': '101120101'
        }
        
        self.mock_weather_data = {
            'Beijing': {'temp': 15, 'weather': 'Sunny', 'humidity': 45, 'wind': 'Northeast Wind', 'wind_speed': 12, 'wind_level': 3, 'pressure': 1015, 'visibility': 10, 'uv_index': 5, 'aqi': 68},
            'Shanghai': {'temp': 20, 'weather': 'Cloudy', 'humidity': 65, 'wind': 'Southeast Wind', 'wind_speed': 8, 'wind_level': 2, 'pressure': 1012, 'visibility': 8, 'uv_index': 3, 'aqi': 85},
            'Hangzhou': {'temp': 18, 'weather': 'Overcast', 'humidity': 70, 'wind': 'East Wind', 'wind_speed': 6, 'wind_level': 2, 'pressure': 1010, 'visibility': 6, 'uv_index': 2, 'aqi': 72},
            'Chengdu': {'temp': 22, 'weather': 'Light Rain', 'humidity': 80, 'wind': 'South Wind', 'wind_speed': 4, 'wind_level': 1, 'pressure': 1008, 'visibility': 4, 'uv_index': 1, 'aqi': 55},
            'Jinan': {'temp': 16, 'weather': 'Sunny', 'humidity': 50, 'wind': 'North Wind', 'wind_speed': 10, 'wind_level': 3, 'pressure': 1013, 'visibility': 12, 'uv_index': 6, 'aqi': 62},
            'Xi\'an': {'temp': 17, 'weather': 'Cloudy', 'humidity': 55, 'wind': 'Northeast Wind', 'wind_speed': 9, 'wind_level': 2, 'pressure': 1014, 'visibility': 9, 'uv_index': 4, 'aqi': 78},
            'Guangzhou': {'temp': 25, 'weather': 'Overcast', 'humidity': 75, 'wind': 'South Wind', 'wind_speed': 7, 'wind_level': 2, 'pressure': 1009, 'visibility': 7, 'uv_index': 2, 'aqi': 45},
            'Shenzhen': {'temp': 24, 'weather': 'Cloudy', 'humidity': 72, 'wind': 'Southeast Wind', 'wind_speed': 8, 'wind_level': 2, 'pressure': 1010, 'visibility': 8, 'uv_index': 3, 'aqi': 48}
        }

    def _is_cache_valid(self, city):
        if city not in self.cache:
            return False
        cached_time, _ = self.cache[city]
        return (datetime.now() - cached_time).total_seconds() < self.cache_ttl

    def _get_weather_icon(self, weather):
        return self.weather_icons.get(weather, '🌈')

    def _translate_wind_direction(self, wind_dir):
        return self.wind_dir_map.get(wind_dir, wind_dir)
    
    def _get_aqi_level(self, aqi):
        if aqi <= 50:
            return {'level': 'Excellent', 'color': '#52c41a'}
        elif aqi <= 100:
            return {'level': 'Good', 'color': '#faad14'}
        elif aqi <= 150:
            return {'level': 'Lightly Polluted', 'color': '#fa8c16'}
        elif aqi <= 200:
            return {'level': 'Moderately Polluted', 'color': '#f5222d'}
        else:
            return {'level': 'Severely Polluted', 'color': '#722ed1'}

    def _search_city_location(self, city):
        if city in self.city_ids:
            return self.city_ids[city]
        try:
            url = f'https://{self.api_host}/v2/city/lookup'
            params = {'location': city, 'key': self.api_key}
            response = requests.get(url, params=params, timeout=5)
            if response.status_code == 200:
                data = response.json()
                if data.get('code') == '200' and data.get('location'):
                    return data['location'][0]['id']
        except Exception as e:
            print(f'City search error: {e}')
        return None

    def _get_real_weather(self, city):
        try:
            location_id = self._search_city_location(city)
            if not location_id:
                print(f'No location ID found for {city}')
                return None

            print(f'Fetching weather for {city} (ID: {location_id})...')
            
            weather_url = f'https://{self.api_host}/v7/weather/now'
            weather_params = {'location': location_id, 'key': self.api_key}
            weather_response = requests.get(weather_url, params=weather_params, timeout=10)
            
            print(f'Weather API status: {weather_response.status_code}')
            print(f'Weather API response: {weather_response.text[:200]}')
            
            if weather_response.status_code != 200:
                return None
            
            weather_data = weather_response.json()
            if weather_data.get('code') != '200':
                print(f'Weather API error code: {weather_data.get("code")}')
                return None

            now = weather_data.get('now', {})
            weather_code = now.get('icon', '999')
            weather = self.qweather_code_map.get(weather_code, 'Sunny')

            aqi = 50
            try:
                aqi_url = f'https://{self.api_host}/v7/air/now'
                aqi_params = {'location': location_id, 'key': self.api_key}
                aqi_response = requests.get(aqi_url, params=aqi_params, timeout=5)
                if aqi_response.status_code == 200:
                    aqi_data = aqi_response.json()
                    if aqi_data.get('code') == '200':
                        aqi = int(aqi_data.get('now', {}).get('aqi', 50))
            except Exception as e:
                print(f'AQI fetch error: {e}')

            forecast = []
            try:
                forecast_url = f'https://{self.api_host}/v7/weather/3d'
                forecast_params = {'location': location_id, 'key': self.api_key}
                forecast_response = requests.get(forecast_url, params=forecast_params, timeout=5)
                if forecast_response.status_code == 200:
                    forecast_data = forecast_response.json()
                    if forecast_data.get('code') == '200':
                        daily = forecast_data.get('daily', [])
                        day_names = ['Tomorrow', 'Day After Tomorrow', 'In 3 Days']
                        for i, day in enumerate(daily[1:4]):
                            if i < 3:
                                fc_weather_code = day.get('iconDay', '999')
                                fc_weather = self.qweather_code_map.get(fc_weather_code, 'Sunny')
                                forecast.append({
                                    'date': day.get('fxDate', ''),
                                    'day_name': day_names[i] if i < 3 else f'Day {i+1}',
                                    'temp_high': int(day.get('tempMax', 0)),
                                    'temp_low': int(day.get('tempMin', 0)),
                                    'weather': fc_weather,
                                    'icon': self._get_weather_icon(fc_weather)
                                })
            except Exception as e:
                print(f'Forecast fetch error: {e}')

            while len(forecast) < 4:
                date = (datetime.now() + timedelta(days=len(forecast)+1)).strftime('%Y-%m-%d')
                day_name = ['Tomorrow', 'Day After Tomorrow', 'In 3 Days', 'Day 4'][len(forecast)]
                forecast.append({
                    'date': date,
                    'day_name': day_name,
                    'temp_high': int(now.get('temp', 20)) + random.randint(0, 5),
                    'temp_low': int(now.get('temp', 20)) + random.randint(-5, 0),
                    'weather': weather,
                    'icon': self._get_weather_icon(weather)
                })

            return {
                'temp': int(now.get('temp', 20)),
                'weather': weather,
                'humidity': int(now.get('humidity', 50)),
                'wind': now.get('windDir', 'East Wind'),
                'wind_speed': int(now.get('windSpeed', 5)),
                'wind_level': int(now.get('windScale', 2)),
                'pressure': int(now.get('pressure', 1010)),
                'visibility': int(now.get('vis', 10)),
                'uv_index': int(now.get('uvIndex', 3)),
                'aqi': aqi,
                'forecast': forecast
            }
        except Exception as e:
            print(f'Real weather API error: {e}')
            import traceback
            traceback.print_exc()
            return None

    def get_weather(self, city):
        self.cache.clear()
        
        real_data = None
        if self.use_real_api:
            real_data = self._get_real_weather(city)

        if real_data:
            base_data = real_data
            forecast = real_data['forecast']
        else:
            base_data = self.mock_weather_data.get(city, {
                'temp': random.randint(10, 28),
                'weather': random.choice(self.weather_types),
                'humidity': random.randint(40, 85),
                'wind': f'{random.choice(["East", "South", "West", "North", "Northeast", "Southeast", "Northwest", "Southwest"])} Wind',
                'wind_speed': random.randint(3, 15),
                'wind_level': random.randint(1, 4),
                'pressure': random.randint(1005, 1020),
                'visibility': random.randint(3, 15),
                'uv_index': random.randint(1, 8),
                'aqi': random.randint(30, 120)
            })
            forecast = []
            for i in range(1, 5):
                date = (datetime.now() + timedelta(days=i)).strftime('%Y-%m-%d')
                day_name = ['Tomorrow', 'Day After Tomorrow', 'In 3 Days', 'Day 4'][i-1]
                forecast.append({
                    'date': date,
                    'day_name': day_name,
                    'temp_high': base_data['temp'] + random.randint(0, 5),
                    'temp_low': base_data['temp'] + random.randint(-5, 0),
                    'weather': random.choice(self.weather_types),
                    'icon': self._get_weather_icon(random.choice(self.weather_types))
                })

        aqi_info = self._get_aqi_level(base_data['aqi'])
        translated_wind = self._translate_wind_direction(base_data['wind'])

        result = {
            'city': city,
            'current': {
                'temp': base_data['temp'],
                'weather': base_data['weather'],
                'icon': self._get_weather_icon(base_data['weather']),
                'humidity': base_data['humidity'],
                'wind': translated_wind,
                'wind_speed': base_data['wind_speed'],
                'wind_level': base_data['wind_level'],
                'pressure': base_data['pressure'],
                'visibility': base_data['visibility'],
                'uv_index': base_data['uv_index'],
                'aqi': base_data['aqi'],
                'aqi_level': aqi_info['level'],
                'aqi_color': aqi_info['color']
            },
            'forecast': forecast,
            'update_time': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'from_cache': False,
            'using_real_api': self.use_real_api and real_data is not None
        }

        self.cache[city] = (datetime.now(), result)
        if len(self.cache) > 20:
            self.cache.popitem(last=False)

        return result
