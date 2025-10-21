import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { auth, signInWithEmailPassword, signOutUser, onAuthStateChangedOnce } from '../../services/firebase'

const initialState = {
  user: null,
  status: 'idle',
  error: null,
}

export const loginWithEmail = createAsyncThunk('auth/loginWithEmail', async ({ email, password }) => {
  const user = await signInWithEmailPassword(email, password)
  return user
})

export const logout = createAsyncThunk('auth/logout', async () => {
  await signOutUser()
})

export const watchAuth = createAsyncThunk('auth/watch', async () => {
  const user = await onAuthStateChangedOnce()
  return user
})

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginWithEmail.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(loginWithEmail.fulfilled, (state, action) => { state.status = 'succeeded'; state.user = action.payload })
      .addCase(loginWithEmail.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
      .addCase(logout.fulfilled, (state) => { state.user = null })
      .addCase(watchAuth.fulfilled, (state, action) => { state.user = action.payload })
  }
})

export default slice.reducer
