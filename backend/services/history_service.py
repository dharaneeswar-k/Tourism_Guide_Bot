from database import sessions_collection, messages_collection
from bson import ObjectId
import datetime

def create_session(user_id=None, title="New Chat"):
    session = {
        "user_id": user_id, # Can be None for guest, or actual ID
        "title": title,
        "created_at": datetime.datetime.utcnow(),
        "updated_at": datetime.datetime.utcnow()
    }
    result = sessions_collection.insert_one(session)
    return str(result.inserted_id)

def get_sessions(user_id):
    if not user_id:
        return []
    cursor = sessions_collection.find({"user_id": user_id}).sort("updated_at", -1)
    sessions = []
    for doc in cursor:
        sessions.append({
            "id": str(doc["_id"]),
            "title": doc.get("title", "New Chat"),
            "date": doc["created_at"].isoformat()
        })
    return sessions

def add_message(session_id, role, content, lang_code='en'):
    if not session_id or not ObjectId.is_valid(session_id):
        return
        
    
    messages_collection.insert_one({
        "session_id": session_id,
        "role": role,
        "content": content,
        "lang": lang_code,
        "timestamp": datetime.datetime.utcnow()
    })
    
    sessions_collection.update_one(
        {"_id": ObjectId(session_id)},
        {"$set": {"updated_at": datetime.datetime.utcnow()}}
    )

    count = messages_collection.count_documents({"session_id": session_id})
    if count == 1 and role == 'user':
        new_title = content[:30] + "..."
        sessions_collection.update_one(
            {"_id": ObjectId(session_id)},
            {"$set": {"title": new_title}}
        )

def get_session_messages(session_id, limit=None):
    if not session_id or not ObjectId.is_valid(session_id):
        return []
        
    cursor = messages_collection.find({"session_id": session_id}).sort("timestamp", 1)
    if limit:
        cursor = messages_collection.find({"session_id": session_id}).sort("timestamp", -1).limit(limit)
        
    msgs = []
    for doc in cursor:
        msgs.append({
            "role": doc["role"],
            "content": doc["content"],
            "lang": doc.get("lang", "en"),
            "timestamp": doc["timestamp"].isoformat()
        })
    
    if limit:
        msgs.reverse() # Restore chronological order
        
    return msgs


def delete_session(session_id):
    if not session_id or not ObjectId.is_valid(session_id):
        return False
    
    messages_collection.delete_many({"session_id": session_id})
    result = sessions_collection.delete_one({"_id": ObjectId(session_id)})
    
    return result.deleted_count > 0
