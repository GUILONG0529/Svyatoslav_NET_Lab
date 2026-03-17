import jieba
import re
from app.services.attraction_service import get_all_attractions

class IntentRecognizer:
    def __init__(self):
        self.intent_keywords = {
            'weather': ['天气', '气温', '温度', '下雨', '晴天', '阴天', '多云', '雪'],
            'attraction_search': ['景点', '景区', '公园', '博物馆', '推荐', '哪里好玩', '有什么玩的'],
            'route_plan': ['路线', '怎么走', '怎么去', '规划', '行程', '先去', '再去', '几天', '天行程'],
            'greeting': ['你好', '您好', '嗨', '哈喽', 'hello', 'hi'],
            'thanks': ['谢谢', '感谢', '多谢', 'thanks', 'thank you'],
            'bye': ['再见', '拜拜', 'bye', 'goodbye']
        }
        
        self.city_keywords = ['北京', '上海', '杭州', '成都', '广州', '深圳', '西安', '南京', '苏州', '重庆']
        self.attractions = get_all_attractions()

    def recognize(self, message):
        words = jieba.lcut(message)
        intent = 'unknown'
        entities = {}

        priority_intents = ['route_plan', 'weather', 'attraction_search', 'greeting', 'thanks', 'bye']
        
        for intent_name in priority_intents:
            keywords = self.intent_keywords[intent_name]
            for keyword in keywords:
                if keyword in message:
                    intent = intent_name
                    break
            if intent != 'unknown':
                break

        for city in self.city_keywords:
            if city in message:
                entities['city'] = city
                break

        days_match = re.search(r'(\d+)\s*天', message)
        if days_match:
            entities['days'] = int(days_match.group(1))

        response = self.generate_response(intent, entities, message)
        
        return {
            'intent': intent,
            'entities': entities,
            'response': response
        }

    def generate_response(self, intent, entities, message):
        if intent == 'greeting':
            return '你好！我是AI旅行助手，有什么可以帮助您的吗？'
        
        elif intent == 'thanks':
            return '不客气！如果还有其他问题，随时问我哦~'
        
        elif intent == 'bye':
            return '再见！祝您旅途愉快！'
        
        elif intent == 'weather':
            city = entities.get('city', '北京')
            return f'好的，让我为您查询{city}的天气情况...'
        
        elif intent == 'attraction_search':
            city = entities.get('city', '')
            if city:
                response = f'为您推荐{city}的热门景点：\n\n'
                for attr in self.attractions:
                    response += f'🏛️ {attr["name"]}\n'
                    response += f'   类别：{attr["category"]}\n'
                    response += f'   评分：{attr["rating"]}分\n'
                    response += f'   地址：{attr["address"]}\n'
                    response += f'   开放时间：{attr["opening_time"]}\n'
                    response += f'   简介：{attr["description"]}\n\n'
                response += '您可以点击"景点"页面查看详细信息和地图位置哦！'
                return response
            return '请问您想查询哪个城市的景点呢？'
        
        elif intent == 'route_plan':
            city = entities.get('city', '北京')
            days = entities.get('days', 3)
            
            plans = {
                '北京': f'''
为您规划{days}天{city}行程：

第1天：
- 上午：天安门广场 → 故宫博物院
- 下午：景山公园 → 北海公园
- 晚上：王府井步行街

第2天：
- 上午：八达岭长城
- 下午：奥林匹克公园（鸟巢、水立方）
- 晚上：簋街美食

第3天：
- 上午：天坛公园
- 下午：颐和园
- 晚上：前门大街

温馨提示：
1. 故宫需要提前预约门票
2. 长城建议早上去，人少凉快
3. 准备舒适的鞋子，每天走路较多
''',
                '上海': f'''
为您规划{days}天{city}行程：

第1天：
- 上午：外滩 → 南京路步行街
- 下午：豫园 → 城隍庙
- 晚上：外滩夜景

第2天：
- 上午：东方明珠 → 陆家嘴
- 下午：上海博物馆
- 晚上：新天地

第3天：
- 上午：田子坊
- 下午：思南公馆
- 晚上：衡山路

温馨提示：
1. 外滩夜景非常漂亮，建议傍晚去
2. 豫园的小笼包很有名
3. 地铁很方便，建议买一日票
''',
                '杭州': f'''
为您规划{days}天{city}行程：

第1天：
- 上午：西湖断桥 → 白堤 → 平湖秋月
- 下午：孤山 → 西泠印社
- 晚上：西湖音乐喷泉

第2天：
- 上午：灵隐寺 → 飞来峰
- 下午：苏堤 → 花港观鱼
- 晚上：河坊街

第3天：
- 上午：宋城
- 下午：龙井茶园
- 晚上：西溪湿地

温馨提示：
1. 西湖建议租自行车骑行
2. 灵隐寺需要买两次门票
3. 春天和秋天是最佳旅游季节
''',
                '成都': f'''
为您规划{days}天{city}行程：

第1天：
- 上午：宽窄巷子
- 下午：锦里古街
- 晚上：春熙路

第2天：
- 上午：大熊猫繁育研究基地
- 下午：杜甫草堂
- 晚上：九眼桥

第3天：
- 上午：武侯祠
- 下午：青羊宫
- 晚上：建设路美食

温馨提示：
1. 大熊猫基地建议早上去，熊猫更活跃
2. 成都美食很多，准备好胃口
3. 火锅和串串一定要试试
'''
            }
            
            default_plan = f'''
为您规划{days}天{city}行程：

第1天：
- 上午：抵达{city}，入住酒店
- 下午：市区主要景点游览
- 晚上：品尝当地美食

第2天：
- 上午：周边著名景区
- 下午：特色文化体验
- 晚上：夜景欣赏

第3天：
- 上午：购物或休闲活动
- 下午：准备返程

温馨提示：
1. 提前查好天气预报
2. 准备舒适的鞋子
3. 带好身份证和必要证件
'''
            
            return plans.get(city, default_plan)
        
        else:
            return '抱歉，我不太理解您的意思。您可以问我天气、景点推荐或路线规划哦！'
