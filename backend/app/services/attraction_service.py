import json
import os

def get_all_attractions():
    data_path = os.path.join(os.path.dirname(__file__), '../../data/attractions.json')
    try:
        with open(data_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return []
