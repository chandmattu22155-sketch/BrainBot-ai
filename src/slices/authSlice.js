import { createSlice, createAsyncThunk,} from "@reduxjs/toolkit";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, signOut,} from "firebase/auth";
import { auth, googleProvider,} from "../firebase/firebase";


export const signUpUser = createAsyncThunk(
  "auth/signUpUser",

  async ({ email, password }, thunkAPI) => {
    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      // return userCredential.user;
      return serializeUser(userCredential.user);

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.message
      );
    }
  }
);


export const loginUser = createAsyncThunk(
  "auth/loginUser",

  async ({ email, password }, thunkAPI) => {
    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      // return userCredential.user;
      return serializeUser(userCredential.user);

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.message
      );
    }
  }
);



export const googleLogin = createAsyncThunk(
  "auth/googleLogin",

  async (_, thunkAPI) => {
    try {

      const result =
        await signInWithPopup(
          auth,
          googleProvider
        );

      // return result.user;
      return serializeUser(result.user);

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.message
      );
    }
  }
);



export const logoutUser = createAsyncThunk(
  "auth/logoutUser",

  async (_, thunkAPI) => {
    try {

      await signOut(auth);

      return null;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.message
      );
    }
  }
);


const serializeUser = (user) => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
  photoURL: user.photoURL,
});



const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    loading: false,
    error: null,
    isAuthChecked: false,
  },

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.loading = false;
      state.isAuthChecked = true;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  
  },


  extraReducers: (builder) => {

    builder
      .addCase(signUpUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(googleLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
      });
  },
});

export const { setUser, setLoading } = authSlice.actions;
export default authSlice.reducer;





