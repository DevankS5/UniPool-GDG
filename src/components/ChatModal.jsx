import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useRideStore } from '../context/RideContext';

const ChatModal = ({ ride, onClose }) => {
  const { sendMessage, user } = useRideStore();
  const [text, setText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(ride.id, text);
    setText('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md h-[500px] flex flex-col relative shadow-xl">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
          <div>
            <h3 className="font-bold text-gray-800">Ride Chat</h3>
            <p className="text-xs text-gray-500">To {ride.destination.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-100">
          {(!ride.messages || ride.messages.length === 0) ? (
            <div className="text-center text-gray-400 text-sm mt-10">
              No messages yet. Say hi!
            </div>
          ) : (
            ride.messages.map((msg) => {
              const isMe = msg.sender === user.name;
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-gray-800 border rounded-bl-none'
                  }`}>
                    {!isMe && <span className="block text-xs font-bold text-blue-600 mb-1">{msg.sender}</span>}
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-400 mt-1">
                    {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-3 border-t bg-white rounded-b-lg flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatModal;
