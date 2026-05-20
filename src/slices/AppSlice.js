// import { createSlice } from "@reduxjs/toolkit";
// import { sendMessageAsync } from "../services/groqAPI";

// const initialState = {
//   messages: [],
//   conversations: [],
//   currentConversationId: localStorage.getItem("currentConversationId") || null,
//   loading: false,
//   error: null,
//   mode: localStorage.getItem("theme") || "dark",
//   isSidebarOpen: true,
// };

// const AppSlice = createSlice({
//   name: "app",
//   initialState,
//   reducers: {
//     setMessages: (state, action) => {
//       state.messages = action.payload;
//     },

//     setConversation: (state, action) => {
//       state.currentConversationId = action.payload;

//       // ✅ SAVE TO LOCAL STORAGE
//       if (action.payload) {
//         localStorage.setItem("currentConversationId", action.payload);
//       } else {
//         localStorage.removeItem("currentConversationId");
//       }
//     },

//     setConversations: (state, action) => {
//       state.conversations = action.payload;
//     },

//     clearChat: (state) => {
//       state.messages = [];
//     },

//     addMessage: (state, action) => {
//       state.messages.push(action.payload);
//     },

//     deleteConversation: (state, action) => {
//       const convIdToDelete = action.payload;

//       state.conversations = state.conversations.filter(
//         (conv) => conv.id !== convIdToDelete
//       );

//       if (state.currentConversationId === convIdToDelete) {
//         state.currentConversationId = null;
//         state.messages = [];

//         // ✅ REMOVE FROM LOCAL STORAGE
//         localStorage.removeItem("currentConversationId");
//       }
//     },

//     toggleSidebar: (state) => {
//       state.isSidebarOpen = !state.isSidebarOpen;
//     },

//     toggleTheme: (state) => {
//       state.mode = state.mode === "dark" ? "light" : "dark";
//       localStorage.setItem("theme", state.mode);
//     },
//   },

//   extraReducers: (builder) => {
//     builder
//       .addCase(sendMessageAsync.pending, (state, action) => {
//         state.loading = true;
//         state.error = null;

//         state.messages.push({
//           id: Date.now(),
//           role: "user",
//           content: action.meta.arg.message,
//         });
//       })

//       .addCase(sendMessageAsync.fulfilled, (state, action) => {
//         state.loading = false;

//         state.messages.push({
//           id: Date.now() + 1,
//           role: "assistant",
//           content: action.payload.aiMessage,
//         });
//       })

//       .addCase(sendMessageAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || action.error.message;
//       });
//   },
// });

// export const {
//   setMessages,
//   setConversation,
//   setConversations,
//   clearChat,
//   addMessage,
//   deleteConversation,
//   toggleSidebar,
//   toggleTheme,
// } = AppSlice.actions;

// export default AppSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";
import { sendMessageAsync } from "../services/groqAPI";

const initialState = {
  messages: [],
  conversations: [],
  currentConversationId: localStorage.getItem("currentConversationId") || null,
  loading: false,
  error: null,
  mode: localStorage.getItem("theme") || "dark",
  isSidebarOpen: true,
};

const AppSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },

    setConversation: (state, action) => {
      state.currentConversationId = action.payload;

      if (action.payload) {
        localStorage.setItem("currentConversationId", action.payload);
      } else {
        localStorage.removeItem("currentConversationId");
      }
    },

    setConversations: (state, action) => {
      state.conversations = action.payload;
    },

    clearChat: (state) => {
      state.messages = [];
    },

    toggleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      localStorage.setItem("theme", state.mode);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(sendMessageAsync.pending, (state, action) => {
        state.loading = true;
        state.error = null;

        state.messages.push({
          id: Date.now(),
          role: "user",
          content: action.meta.arg.message,
        });
      })

      .addCase(sendMessageAsync.fulfilled, (state, action) => {
        state.loading = false;

        state.messages.push({
          id: Date.now() + 1,
          role: "assistant",
          content: action.payload.aiMessage,
        });
      })

      .addCase(sendMessageAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const {
  setMessages,
  setConversation,
  setConversations,
  clearChat,
  toggleTheme,
} = AppSlice.actions;

export default AppSlice.reducer;
