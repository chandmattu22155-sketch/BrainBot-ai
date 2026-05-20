import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setConversation, clearChat, setMessages, setConversations } from "../slices/AppSlice";
import {  PanelLeftClose, PanelLeftOpen, Plus, Send, Loader2, Copy, Check, LogOut, MessageSquare, Trash2, Edit2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { sendMessageAsync } from "../services/groqAPI";
import { logoutUser } from "../slices/authSlice";
import { loadChatsFromFirestore, loadConversationsList, deleteChatFromFirestore } from "../services/chatServices";
import { FiSun, FiMoon } from "react-icons/fi";


function LandingPage() {
  const [input, setInput] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editedText, setEditedText] = useState("");

  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const mode = useSelector((state) => state.app.mode);
  const isDark = mode === "dark";
  const messages = useSelector((state) => state.app.messages);
  const loading = useSelector((state) => state.app.loading);
  const user = useSelector((state) => state.auth.user);
  const currentConversationId = useSelector((state) => state.app.currentConversationId);
  const conversations = useSelector((state) => state.app.conversations);
  const error = useSelector((state) => state.app.error);

  useEffect(() => {
    if (!user) return;
    const fetchConversations = async () => {
      const list = await loadConversationsList(user.uid);
      dispatch(setConversations(list));
    };
    fetchConversations();
  }, [user, dispatch]);

  useEffect(() => {
    if (!user || !currentConversationId) return;
    const loadMessages = async () => {
      const chats = await loadChatsFromFirestore(user.uid, currentConversationId);
      dispatch(setMessages(chats));
    };
    loadMessages();
  }, [currentConversationId, user, dispatch]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;

    if (!user?.uid) {
      console.error("User not logged in");
      return;
    }

    let convId = currentConversationId;

    if (!convId) {
      convId = Date.now().toString();
      dispatch(setConversation(convId));
    }

    dispatch(
      sendMessageAsync({
        message: input,
        conversationId: convId,
        userId: user.uid,
        isEdit: false,
      })
    ).then(() => {
      loadConversationsList(user.uid).then(list => dispatch(setConversations(list)));
    });

    setInput("");
  };

  const handleNewChat = () => {
    const id = Date.now().toString();
    dispatch(setConversation(id));
    dispatch(clearChat());
    if (user) {
      loadConversationsList(user.uid).then(list => dispatch(setConversations(list)));
    }
  };

 



  const selectConversation = (convId) => {
  if (convId === currentConversationId) return;

  dispatch(setConversation(convId));

  loadChatsFromFirestore(user.uid, convId).then((chats) => {
    dispatch(setMessages(chats)); 
  });
};

  const handleDeleteChat = async (e, convId) => {
    e.stopPropagation();
    if (!user) return;

    if (window.confirm("This chat will be permanently deleted. Do you want to continue?")) {
      try {
        if (typeof deleteChatFromFirestore === "function") {
          await deleteChatFromFirestore(user.uid, convId);
        }

        const list = await loadConversationsList(user.uid);
        dispatch(setConversations(list));

        if (currentConversationId === convId) {
          dispatch(setConversation(null));
          dispatch(clearChat());
        }
      } catch (err) {
        console.error("Error deleting chat: ", err);
      }
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleEditMessage = (msg) => {

    setEditingMessageId(msg.id);
    setEditedText(msg.content);
  };

  const handleSaveEdit = async () => {
    if (!editedText.trim() || loading) return;

    const convId = currentConversationId;
    const editedIndex = messages.findIndex((m) => m.id === editingMessageId);
    if (editedIndex === -1) return;

    const trimmedMessages = messages.slice(0, editedIndex);
    const updatedUserMessage = {
      ...messages[editedIndex],
      content: editedText,
    };
    
    const finalPriorMessages = [...trimmedMessages, updatedUserMessage];
    dispatch(setMessages(finalPriorMessages));

    setEditingMessageId(null);
    setEditedText("");

    dispatch(
      sendMessageAsync({
        message: editedText,
        conversationId: convId,
        userId: user.uid,
        isEdit: true, 
        existingMessages: finalPriorMessages, 
      })
    ).then(() => {
      loadConversationsList(user.uid).then(list => dispatch(setConversations(list)));
    });
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      setShowLogoutModal(false);
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
  if (!user) return;

  const savedConvId = localStorage.getItem("currentConversationId");

  if (savedConvId) {
    dispatch(setConversation(savedConvId));

    loadChatsFromFirestore(user.uid, savedConvId).then((chats) => {
      dispatch(setMessages(chats));
    });
  }
}, [user, dispatch]);

  return (
    <div className={`flex h-screen w-full transition-colors duration-300 bg-slate-50 text-slate-900 dark:bg-[#0f172a] dark:text-white ${isDark ? "dark" : ""}`}>
      <aside className={`${isSidebarOpen ? "w-72" : "w-20"} transition-all duration-300 flex flex-col border-r bg-white border-slate-200 dark:bg-[#1e293b] dark:border-slate-700`}>
        <div className="p-4 flex items-center justify-between">
          {isSidebarOpen && (
            <Link to="/">
              <span className="font-black text-lg tracking-tight">BRAINBOT AI</span>
            </Link>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg hover:bg-blue-500/10 text-blue-500">
            {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
          </button>
        </div>

        <div className="px-3 mb-4">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 mt-2 rounded-xl shadow-lg font-medium"
          >
            <Plus size={20} />
            {isSidebarOpen && <span>New Chat</span>}
          </button>
        </div>

        {isSidebarOpen && (
          <div className="px-3 m-4">
            <h3 className="text-2xl font-black tracking-wider text-black dark:text-white">Recent</h3>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-3 space-y-2">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => selectConversation(conv.id)}
              className={`group/item w-full flex items-center justify-between p-3 rounded-xl transition-all text-left cursor-pointer ${
                currentConversationId === conv.id
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                  : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {isSidebarOpen && <MessageSquare size={18} className="flex-shrink-0" />}
                {isSidebarOpen && (
                  <span className="truncate text-sm">{conv.title || "Untitled Chat"}</span>
                )}
              </div>
              {isSidebarOpen && (
                <button
                  onClick={(e) => handleDeleteChat(e, conv.id)}
                  className="opacity-0 group-hover/item:opacity-100 p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all ml-2"
                  title="Delete Chat"
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 border-b bg-white border-slate-200 dark:bg-[#1e293b]/50 dark:border-slate-700">
          <Link to="/">
            <h3 className="font-bold text-lg">BrainBot AI</h3>
          </Link>
          <div className="flex items-center gap-3 relative">
            <button onClick={() => dispatch(toggleTheme())} className="p-2.5 rounded-full border  bg-slate-100 dark:bg-slate-800 dark:text-amber-300">
              {isDark ? <FiSun size={20} fill="currentColor" /> : <FiMoon size={20} fill="currentColor" />}
            </button>
            <div className="relative">
              <button onClick={() => setShowLogoutModal(!showLogoutModal)} className="p-2.5 rounded-full border bg-slate-100 hover:bg-red-100 dark:bg-slate-800 dark:hover:bg-red-500/20 text-red-500 transition">
                <LogOut size={20} />
              </button>
              {showLogoutModal && (
                <div className="absolute right-0 top-14 w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 z-50">
                  <div className="mb-4">
                    <h3 className="font-bold text-lg">Logout</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 break-all">{user?.email}</p>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Are you sure you want to logout?</p>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setShowLogoutModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700">Cancel</button>
                    <button onClick={handleLogout} className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white">Logout</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <section ref={scrollRef} className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-4xl mx-auto space-y-6">
            {error && (
              <div className="bg-red-100 dark:bg-red-900/30 text-red-700 p-4 rounded-xl text-center">
                Error: {error}
              </div>
            )}
            {messages.length === 0 && !loading && !error && (
              <div className="text-center mt-20">
                <div className="w-20 h-20 rounded-3xl mb-6 flex items-center justify-center text-4xl shadow-xl mx-auto bg-blue-50 dark:bg-slate-800">👋</div>
                <h2 className="text-3xl font-bold mb-2">Welcome to the Future</h2>
                <p className="text-slate-500 dark:text-slate-400">How can I help you today?</p>
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={msg.id || index}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`relative group ${
                    editingMessageId === msg.id ? "w-full max-w-2xl" : "max-w-[85%]"
                  } p-4 rounded-2xl shadow-sm ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-none"
                  }`}
                >
                  {editingMessageId === msg.id ? (
                    <div className="space-y-3 w-full">
                      <textarea
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                        rows={4}
                        className="w-full min-h-[140px] max-h-64 overflow-y-auto p-4 rounded-2xl bg-white/10 dark:bg-slate-700 border border-white/20 outline-none text-sm resize-y"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditingMessageId(null);
                            setEditedText("");
                          }}
                          className="px-2 py-2 rounded-xl bg-white  dark:bg-white dark:hover:bg-white text-black dark:text-black transition"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSaveEdit}
                          className="px-4 py-2 rounded-xl bg-white text-black transition"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {typeof msg.content === "string" ? msg.content : "No response content"}
                      </div>
                      {msg.role === "user" ? (
                        <div className="absolute -left-16 top-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => copyToClipboard(msg.content, index)}
                            className="p-2 text-slate-400 hover:text-blue-500"
                            title="Copy Message"
                          >
                            {copiedIndex === index ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                          </button>
                          <button
                            onClick={() => handleEditMessage(msg)}
                            className="p-2 text-slate-400 hover:text-blue-500"
                            title="Edit Message"
                          >
                            <Edit2 size={16} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => copyToClipboard(msg.content, index)}
                          className="absolute -right-10 top-2 p-2 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-blue-500"
                          title="Copy Response"
                        >
                          {copiedIndex === index ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-blue-500 font-medium p-4 bg-blue-50/50 dark:bg-blue-900/20 w-fit rounded-2xl">
                <Loader2 className="animate-spin" size={20} />
                <span className="text-sm">BrainBot is thinking...</span>
              </div>
            )}
          </div>
        </section>

        <footer className="p-6 max-w-4xl w-full mx-auto">
          <div className="relative flex items-center rounded-2xl border p-2 shadow-2xl bg-white border-slate-200 focus-within:ring-2 ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent px-4 py-3 outline-none text-base dark:placeholder:text-white placeholder:text-black"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className={`p-3 rounded-xl transition-all transform active:scale-95 shadow-md ${
                loading || !input.trim()
                  ? "bg-slate-300 dark:bg-slate-700 cursor-not-allowed text-slate-500"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default LandingPage;



