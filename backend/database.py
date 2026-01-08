from pymongo import MongoClient
import os
import certifi
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

client = MongoClient(MONGO_URI, tlsCAFile=certifi.where())
db = client.get_database("tourism_bot_db")

users_collection = db.users
sessions_collection = db.sessions
messages_collection = db.messages

try:
    users_collection.create_index("email", unique=True)
    sessions_collection.create_index("user_id")
    messages_collection.create_index("session_id")
except Exception as e:
    print(f"Index creation warning: {e}")
