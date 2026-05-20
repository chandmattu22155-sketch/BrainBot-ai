import { doc, getDoc, updateDoc, setDoc, collection, getDocs, deleteDoc,} from "firebase/firestore";

import { db } from "../firebase/firebase";

export const loadChatsFromFirestore = async (userId, conversationId) => {
  const ref = doc(db, "users", userId, "conversations", conversationId);
  const snapshot = await getDoc(ref);

  if (snapshot.exists()) {
    return snapshot.data().messages || [];
  }

  return [];
};

export const saveChatToFirestore = async (
  userId,
  conversationId,
  userMessage,
  aiMessage,
  mode = "append"
) => {
  const ref = doc(db, "users", userId, "conversations", conversationId);
  const snap = await getDoc(ref);

  const timestamp = new Date().toISOString();

  const newMessages = [
    {
      id: crypto.randomUUID(),
      role: "user",
      content: userMessage,
      timestamp,
    },
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: aiMessage,
      timestamp,
    },
  ];

  if (!snap.exists() || mode === "replace") {
    await setDoc(ref, {
      messages: newMessages,
      createdAt: snap.exists()
        ? snap.data().createdAt
        : timestamp,
      updatedAt: timestamp,
      title: userMessage.slice(0, 40),
    });
  }

  else {
    const oldMessages = snap.data().messages || [];

    await updateDoc(ref, {
      messages: [...oldMessages, ...newMessages],
      updatedAt: timestamp,
    });
  }
};


export const loadConversationsList = async (userId) => {
  const ref = collection(db, "users", userId, "conversations");
  const snapshot = await getDocs(ref);

  const list = [];

  snapshot.forEach((docSnap) => {
    const data = docSnap.data();

    list.push({
      id: docSnap.id,
      title: data.title || "New Chat",
      updatedAt: data.updatedAt || data.createdAt,
    });
  });

  return list.sort(
    (a, b) =>
      new Date(b.updatedAt) - new Date(a.updatedAt)
  );
};


export const deleteChatFromFirestore = async (userId, conversationId) => {
  try {
    const ref = doc(db, "users", userId, "conversations", conversationId);
    await deleteDoc(ref);
    return true;
  } catch (error) {
    console.error("Error deleting document:", error);
    throw error;
  }
};






