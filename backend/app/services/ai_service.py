import requests
import json
import time
import logging
from app.config.config import Config

# 配置日志
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(name)s - %(message)s')
logger = logging.getLogger('AIService')

class AIService:
    def __init__(self):
        self.api_url = Config.DEEPSEEK_API_URL
        self.model = Config.DEEPSEEK_MODEL
        self.max_history = Config.MAX_HISTORY_LENGTH
        self.max_retries = 3
        self.retry_delay = 1  # 初始重试延迟（秒）
        
        self.system_prompt = '''You are a professional AI travel assistant, skilled in providing users with travel-related services, including:
1. Scenic Spot Recommendations and Introductions
2. Itinerary Planning and Route Arrangement
3. Weather Information Inquiry
4. Travel Recommendations and Precautions
5. Food Recommendations

Please respond to the user's questions in a friendly and professional tone. If the user inquires about information on a specific city, provide detailed and practical suggestions.'''

    def chat(self, messages):
        api_key = Config.get_deepseek_api_key()
        if not api_key:
            return self._fallback_response(messages)
        
        retries = 0
        while retries < self.max_retries:
            try:
                headers = {
                    'Content-Type': 'application/json',
                    'Authorization': f'Bearer {api_key}'
                }
                
                full_messages = [{'role': 'system', 'content': self.system_prompt}] + messages
                
                payload = {
                    'model': self.model,
                    'messages': full_messages,
                    'temperature': 0.7,
                    'max_tokens': 2000
                }
                
                # 优化超时设置：连接超时10秒，读取超时45秒
                response = requests.post(
                    self.api_url,
                    headers=headers,
                    json=payload,
                    timeout=(10, 45)  # (连接超时, 读取超时)
                )
                
                response.raise_for_status()
                result = response.json()
                
                return {
                    'success': True,
                    'response': result['choices'][0]['message']['content']
                }
                
            except requests.exceptions.Timeout as e:
                logger.warning(f'API request failed with timeout, retrying... ({retries+1}/{self.max_retries})')
                retries += 1
                if retries < self.max_retries:
                    # 指数退避策略
                    time.sleep(self.retry_delay * (2 ** (retries - 1)))
                    continue
                logger.error('API request failed with timeout after multiple attempts')
                return {'success': False, 'error': '请求超时，请稍后重试', 'fallback': True}
            except requests.exceptions.ConnectionError as e:
                logger.warning(f'API request failed with connection error, retrying... ({retries+1}/{self.max_retries})')
                retries += 1
                if retries < self.max_retries:
                    time.sleep(self.retry_delay * (2 ** (retries - 1)))
                    continue
                logger.error('API request failed with connection error after multiple attempts')
                return {'success': False, 'error': '网络连接失败，请检查网络设置', 'fallback': True}
            except requests.exceptions.RequestException as e:
                logger.warning(f'API request failed with request exception, retrying... ({retries+1}/{self.max_retries})')
                retries += 1
                if retries < self.max_retries:
                    time.sleep(self.retry_delay * (2 ** (retries - 1)))
                    continue
                logger.error(f'API request failed with request exception after multiple attempts: {str(e)}')
                return {'success': False, 'error': 'API调用失败', 'fallback': True}
            except Exception as e:
                logger.warning(f'API request failed with unexpected error, retrying... ({retries+1}/{self.max_retries})')
                retries += 1
                if retries < self.max_retries:
                    time.sleep(self.retry_delay * (2 ** (retries - 1)))
                    continue
                logger.error(f'API request failed with unexpected error after multiple attempts: {str(e)}')
                return {'success': False, 'error': '未知错误', 'fallback': True}

    def _fallback_response(self, messages):
        last_user_msg = messages[-1]['content'] if messages else ''
        
        if '景点' in last_user_msg or '好玩' in last_user_msg:
            return {
                'success': True,
                'response': '我来为您推荐一些热门景点！\n\n北京：故宫博物院、八达岭长城、天坛公园、颐和园\n上海：外滩、东方明珠、豫园\n杭州：西湖、灵隐寺、宋城\n成都：大熊猫基地、宽窄巷子、锦里\n\n您想了解哪个城市的详细信息呢？'
            }
        elif '行程' in last_user_msg or '规划' in last_user_msg:
            return {
                'success': True,
                'response': '好的！您可以使用行程规划页面来生成详细的行程安排。\n\n建议步骤：\n1. 点击"行程规划"\n2. 选择目的地和天数\n3. 点击"生成推荐路线"\n\n我会为您智能规划每一天的行程！'
            }
        elif '天气' in last_user_msg:
            return {
                'success': True,
                'response': '天气信息查询功能已上线！您可以询问具体城市的天气，例如："北京天气怎么样？"'
            }
        else:
            return {
                'success': True,
                'response': '您好！我是AI旅行助手。我可以帮您：\n\n🏛️ 推荐景点和介绍\n🗺️ 规划行程路线\n🌤️ 查询天气信息\n💡 提供旅行建议\n\n请问有什么可以帮助您的吗？'
            }

ai_service = AIService()
