from flask import Blueprint, request, jsonify
from services.ai_service import generate_ai_response
from services.history_service import create_session, get_sessions, add_message, get_session_messages, delete_session

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/sessions', methods=['GET'])
def list_sessions():
    user_id = request.args.get('user_id') # Passed from frontend
    return jsonify(get_sessions(user_id))

@chat_bp.route('/sessions', methods=['POST'])
def new_session():
    data = request.json
    user_id = data.get('user_id')
    sid = create_session(user_id)
    return jsonify({"session_id": sid})

@chat_bp.route('/sessions/<session_id>', methods=['GET'])
def get_session_history(session_id):
    return jsonify(get_session_messages(session_id))

@chat_bp.route('/sessions/<session_id>', methods=['DELETE'])
def delete_chat_session(session_id):
    success = delete_session(session_id)
    if success:
        return jsonify({"message": "Session deleted"})
    else:
        return jsonify({"error": "Session not found"}), 404

@chat_bp.route('/chat', methods=['POST'])
def chat():
    data = request.json
    user_text = data.get('text')
    session_id = data.get('session_id')
    user_id = data.get('user_id')
    
    if not user_text:
        return jsonify({"error": "No text provided"}), 400

    if not session_id:
        session_id = create_session(user_id)
        
    import time
    start_time = time.time()

    history = get_session_messages(session_id, limit=10)
    print(f"DB Fetch Time: {time.time() - start_time:.4f}s")
    
    add_message(session_id, 'user', user_text)

    ai_start = time.time()
    ai_result = generate_ai_response(user_text, history)
    print(f"AI Gen Time: {time.time() - ai_start:.4f}s")
    
    response_text = ai_result.get('response', '')
    lang_code = ai_result.get('language_code', 'en')

    add_message(session_id, 'ai', response_text, lang_code)
    
    print(f"Total Request Time: {time.time() - start_time:.4f}s")
    
    return jsonify({
        "response": response_text,
        "language_code": lang_code,
        "session_id": session_id
    })
