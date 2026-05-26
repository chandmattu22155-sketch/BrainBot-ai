import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { saveChatToFirestore } from "../services/chatServices";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export const sendMessageAsync = createAsyncThunk(

  "chat/sendMessage",
  async ({ message, conversationId, userId, existingMessages = [], isEdit = false }, thunkAPI) => {
    try {
      if (!API_KEY) {
        return thunkAPI.rejectWithValue("Missing API Key");
      }

      if (!userId || !conversationId) {
        return thunkAPI.rejectWithValue("Missing userId or conversationId");
      }


      const conversationHistory = existingMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      
      conversationHistory.push({ role: "user", content: message });

      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.3-70b-versatile",
          messages: conversationHistory,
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

      await saveChatToFirestore(
        userId,
        conversationId,
        message,
        aiReply,
        isEdit ? "replace" : "append"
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
