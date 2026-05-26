import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setConversation, clearChat, setMessages, setConversations } from "../slices/AppSlice";
import { PanelLeftClose, PanelLeftOpen, Plus, Send, Loader2, Copy, Check, LogOut, MessageSquare, Trash2, Edit2, Sparkles, X, Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { sendMessageAsync } from "../services/groqAPI";
import { logoutUser } from "../slices/authSlice";
import { loadChatsFromFirestore, loadConversationsList, deleteChatFromFirestore } from "../services/chatServices";
import { FiSun, FiMoon } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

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
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false); 
      } else {
        setIsSidebarOpen(true);
      }
    };
    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    if (!user?.uid) return;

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
        existingMessages: messages,   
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
    if (window.innerWidth < 768) setIsSidebarOpen(false); 
  };

  const selectConversation = (convId) => {
    if (convId === currentConversationId) {
      if (window.innerWidth < 768) setIsSidebarOpen(false);
      return;
    }
    dispatch(setConversation(convId));
    loadChatsFromFirestore(user.uid, convId).then((chats) => {
      dispatch(setMessages(chats)); 
    });
    if (window.innerWidth < 768) setIsSidebarOpen(false); 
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
    <div className={`flex h-screen w-full transition-colors duration-300 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 ${isDark ? "dark" : ""}`}>
      
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/10 backdrop-blur-[1px] z-30 md:hidden"
          />
        )}
      </AnimatePresence>

      <aside 
        className={`fixed md:static inset-y-0 left-0 h-screen md:h-auto z-40 flex flex-col border-r bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-900/80 backdrop-blur-xl transition-all duration-300 ease-in-out select-none
          ${isSidebarOpen ? "translate-x-0 w-80 shadow-2xl md:shadow-none" : "-translate-x-full md:translate-x-0 w-0 md:w-20 overflow-hidden"}`}
      >
        <div className="p-4 flex items-center justify-between h-16 border-b border-slate-100 dark:border-slate-900 flex-shrink-0">
          {isSidebarOpen ? (
            <Link to="/" className="flex items-center gap-2 group whitespace-nowrap">
              <Sparkles className="w-5 h-5 text-emerald-500 animate-pulse" />
              <span className="font-black text-xl tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                BRAINBOT AI
              </span>
            </Link>
          ) : (
            <div className="w-full flex justify-center">
              <Sparkles className="w-5 h-5 text-emerald-500 animate-pulse" />
            </div>
          )}
          
          {isSidebarOpen && (
            <button 
              onClick={() => setIsSidebarOpen(false)} 
              className="p-2 rounded-xl transition-colors text-slate-500 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <PanelLeftClose size={20} />
            </button>
          )}
        </div>

        <div className="p-4 flex-shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNewChat}
            className="w-full flex items-center text-lg mt-2 text-white justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500  py-3.5 rounded-xl font-bold  tracking-wide shadow-lg shadow-emerald-500/10 whitespace-nowrap overflow-hidden"
          >
            <Plus size={18} strokeWidth={2.5} className="flex-shrink-0" />
            {isSidebarOpen && <span> ADD NEW CHAT</span>}
          </motion.button>
        </div>

        <div className="px-5 mt-2 mb-2 flex-shrink-0 min-h-[16px]">
          {isSidebarOpen ? (
            <h3 className="text-xs font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase whitespace-nowrap">Recent ChatS</h3>
          ) : (
            <div className="border-b border-slate-200 dark:border-slate-800 w-full mx-auto" />
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-none overflow-x-hidden">
          <AnimatePresence>
            {conversations.map((conv) => (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={conv.id}
                onClick={() => selectConversation(conv.id)}
                className={`group/item w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 text-left cursor-pointer border overflow-hidden ${
                  currentConversationId === conv.id
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-semibold shadow-inner"
                    : "bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1 justify-center md:justify-start">
                  <MessageSquare size={18} className={`flex-shrink-0 ${currentConversationId === conv.id ? "text-emerald-500" : "text-slate-400"}`} />
                  {isSidebarOpen && <span className="truncate text-sm tracking-wide">{conv.title || "Neural History Token"}</span>}
                </div>
                
                {isSidebarOpen && (
                  <button
                    onClick={(e) => handleDeleteChat(e, conv.id)}
                    className="opacity-100 md:opacity-0 group-hover/item:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all ml-2 flex-shrink-0"
                    title="Purge Node"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative w-full">
        <div className="absolute inset-0 bg-[radial-gradient(#10b98108_1px,transparent_1px)] dark:bg-[radial-gradient(#10b98115_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

        <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b bg-white/80 border-slate-200 dark:bg-slate-950/80 dark:border-slate-900 backdrop-blur-md z-10 flex-shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition-colors"
              >
                <PanelLeftOpen size={20} />
              </button>
            )}
   <h3 className="font-bold text-sm md:text-base tracking-wide text-slate-800 dark:text-slate-200 truncate">
  {currentConversationId ? "Active Chat" : "BrainBot AI"}
</h3>
          </div>
          
          <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            <button 
              onClick={() => dispatch(toggleTheme())} 
              className="p-2 md:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 hover:bg-slate-200/50 dark:bg-slate-900 dark:text-emerald-400 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? <FiSun size={17} className="text-emerald-400" /> : <FiMoon size={17} className="text-slate-600" />}
            </button>
            
            <button 
              onClick={() => setShowLogoutModal(true)} 
              className="p-2 md:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 hover:bg-red-50 dark:bg-slate-900 dark:hover:bg-red-500/10 text-red-500 transition-colors"
            >
              <LogOut size={17} />
            </button>
          </div>
        </header>

        <AnimatePresence>
          {showLogoutModal && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
              onClick={() => setShowLogoutModal(false)}
            >
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-5 md:p-6 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-4">
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Disconnect Node</h3>
                  <p className="text-xs text-slate-400 mt-1 break-all font-medium">{user?.email}</p>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  Are you sure you want to log out from this active session?
                </p>
                <div className="flex justify-end gap-3 text-xs font-bold">
                  <button 
                    onClick={() => setShowLogoutModal(false)} 
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleLogout} 
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:opacity-90 text-white shadow-md shadow-red-500/20 transition-all"
                  >
                    Logout
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <section ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth z-10 scrollbar-thin">
          <div className="max-w-3xl mx-auto space-y-6">
            {error && (
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 p-4 rounded-xl text-center text-sm font-semibold">
                Critical Exception: {error}
              </div>
            )}
            
            {messages.length === 0 && !loading && !error && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mt-16 md:mt-24 px-4"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-3xl mb-6 flex items-center justify-center text-2xl md:text-3xl shadow-xl shadow-emerald-500/5 mx-auto bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-emerald-500 animate-bounce">
                  ⚡
                </div>
                <h2 className="text-2xl md:text-3xl font-black mb-2 tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
                  Welcome to BrainBot Ai
                </h2>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">
                  Systems fully optimized. Ask a calculation, structural component edit, or logic optimization.
                </p>
              </motion.div>
            )}

            {messages.map((msg, index) => (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                key={msg.id || index}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`relative group transition-all duration-200 ${
                    editingMessageId === msg.id ? "w-full max-w-2xl" : "max-w-[90%] md:max-w-[85%]"
                  } p-3.5 md:p-4 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-tr-none shadow-md shadow-emerald-600/5"
                      : "bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-tl-none shadow-sm"
                  }`}
                >
                  {editingMessageId === msg.id ? (
                    <div className="space-y-3 w-full">
                      <textarea
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                        rows={4}
                        className="w-full min-h-[120px] max-h-64 overflow-y-auto p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-emerald-500 text-sm font-medium resize-none"
                      />
                      <div className="flex justify-end gap-2 text-xs font-bold">
                        <button
                          onClick={() => {
                            setEditingMessageId(null);
                            setEditedText("");
                          }}
                          className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:opacity-90 transition text-slate-700 dark:text-slate-300"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSaveEdit}
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 hover:opacity-90 transition"
                        >
                          Update
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="whitespace-pre-wrap text-xs md:text-sm leading-relaxed tracking-wide font-medium break-words">
                        {typeof msg.content === "string" ? msg.content : "No response content"}
                      </div>
                      
                      {msg.role === "user" ? (
                        <div className="absolute -bottom-7 right-0 md:bottom-auto md:right-auto md:-left-20 md:top-2 flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-150 z-20 bg-slate-50 dark:bg-slate-950 md:bg-transparent p-0.5 rounded-lg border md:border-0 border-slate-200 dark:border-slate-800">
                          <button
                            onClick={() => copyToClipboard(msg.content, index)}
                            className="p-1 md:p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-emerald-500 shadow-xs"
                            title="Copy Prompt"
                          >
                            {copiedIndex === index ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                          </button>
                          <button
                            onClick={() => handleEditMessage(msg)}
                            className="p-1 md:p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-emerald-500 shadow-xs"
                            title="Mutate Prompt"
                          >
                            <Edit2 size={13} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => copyToClipboard(msg.content, index)}
                          className="absolute -bottom-7 left-0 md:bottom-auto md:left-auto md:-right-10 md:top-2 p-1 md:p-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-150 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-400 hover:text-emerald-500 shadow-xs z-20"
                          title="Copy Output String"
                        >
                          {copiedIndex === index ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </motion.div>
            ))}

            {loading && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 text-emerald-500 dark:text-emerald-400 font-bold p-3.5 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/10 w-fit rounded-2xl shadow-xs"
              >
                <Loader2 className="animate-spin text-emerald-500" size={16} strokeWidth={2.5} />
                <span className="text-[11px] tracking-wider uppercase">BrainBot Thinking....</span>
              </motion.div>
            )}
          </div>
        </section>

        <footer className="p-4 md:p-6 max-w-3xl w-full mx-auto z-10 flex-shrink-0">
          <div className="relative flex items-center rounded-2xl border p-1.5 shadow-2xl bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 focus-within:border-emerald-500/50 dark:focus-within:border-emerald-400/30 focus-within:ring-4 focus-within:ring-emerald-500/5 transition-all duration-300">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent px-3 md:px-4 py-2.5 md:py-3 outline-none text-xs md:text-sm font-medium dark:text-white dark:placeholder:text-slate-500 placeholder:text-slate-400 min-w-0"
            />
            <motion.button
              whileHover={{ scale: input.trim() && !loading ? 1.04 : 1 }}
              whileTap={{ scale: input.trim() && !loading ? 0.96 : 1 }}
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className={`p-2.5 md:p-3 rounded-xl transition-all shadow-md flex-shrink-0 ${
                loading || !input.trim()
                  ? "bg-slate-100 dark:bg-slate-950 cursor-not-allowed text-slate-300 dark:text-slate-700"
                  : "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950"
              }`}
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} strokeWidth={2.5} />}
            </motion.button>
          </div>
          <div className="text-center mt-2 text-[9px] md:text-[10px] font-bold text-slate-400 dark:text-slate-600 tracking-wider uppercase">
            BrainBot Core Matrix v2.0 • Encrypted Thread Terminal
          </div>
        </footer >
      </main >
    </div >
  );
}

export default LandingPage;
