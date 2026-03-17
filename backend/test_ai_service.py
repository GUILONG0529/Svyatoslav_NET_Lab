#!/usr/bin/env python3
import sys
import os

# 添加项目根目录到Python路径
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.services.ai_service import ai_service

def test_ai_service():
    print("=== 测试DeepSeek API服务修复效果 ===")
    
    # 测试用例1：正常请求
    print("\n测试1：正常请求")
    test_messages = [{'role': 'user', 'content': '北京有什么好玩的地方？'}]
    response = ai_service.chat(test_messages)
    print(f"响应结果: {response}")
    
    # 测试用例2：空消息
    print("\n测试2：空消息")
    empty_messages = []
    response = ai_service.chat(empty_messages)
    print(f"响应结果: {response}")
    
    # 测试用例3：长消息
    print("\n测试3：长消息")
    long_message = """请为我推荐一个北京5日游的详细行程，包括景点、美食、交通建议等。我喜欢历史文化景点，也想体验当地特色美食。希望行程安排合理，不要太赶。"""
    long_messages = [{'role': 'user', 'content': long_message}]
    response = ai_service.chat(long_messages)
    print(f"响应结果: {response}")
    
    print("\n=== 测试完成 ===")

if __name__ == "__main__":
    test_ai_service()
