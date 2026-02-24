from django.conf import settings
from pymongo import MongoClient

def get_db():
    client = MongoClient(settings.MONGO_URI)
    db = client[settings.MONGO_DB_NAME]
    return db

def get_collection(collection_name):
    return get_db()[collection_name]
