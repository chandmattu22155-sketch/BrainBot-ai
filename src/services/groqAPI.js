import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { saveChatToFirestore } from "../services/chatServices";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export const sendMessageAsync = createAsyncThunk(
  "chat/sendMessage",
  async ({ message, conversationId, userId,  existingMessages = []  }, thunkAPI) => {
    try {
      if (!API_KEY) {
        return thunkAPI.rejectWithValue("Missing API Key");
      }

      if (!userId || !conversationId) {
        return thunkAPI.rejectWithValue("Missing userId or conversationId");
      }



      const formattedMessage = existingMessages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,

      }))

     if (existingMessages.length === 0) {
  formattedMessage.push({
    role: "user",
    content: message,
  });
}







      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.3-70b-versatile",
          // messages: [{ role: "user", content: message }],
          messages: formattedMessage,
          temperature: 0.7,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
        }
      );

      const aiReply = response.data.choices[0].message.content;

      // await saveChatToFirestore(
      //   userId,
      //   conversationId,
      //   message,
      //   aiReply,

      // );


      await saveChatToFirestore(
  userId,
  conversationId,
  message,
  aiReply,
  existingMessages.length > 0 ? "replace" : "append"
);

      return {
        userMessage: message,
        aiMessage: aiReply,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.error?.message || error.message
      );
    }
  }
);



