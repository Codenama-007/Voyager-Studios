from pymongo import MongoClient

from config import MONGO_DB, MONGO_URI

client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=3000)
db = client[MONGO_DB]
chunks = db["chunks"]
chats = db["chats"]
