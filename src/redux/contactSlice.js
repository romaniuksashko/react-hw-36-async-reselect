import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {API_URL} from "./contactAPI"

const initialState = {
  contacts: {
    items: [],
    isLoading: false,
    error: null
  },
  filter: ""
}

export const fetchContacts = createAsyncThunk("contacts/fetchAll", async () => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Unable to get contacts")
  }

  const data = await response.json()
  return data
})

export const addContact = createAsyncThunk("contacts/addContact", async (newContact) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newContact)
  })

  if (!response.ok) {
    throw new Error("Unable to add contact")
  }

  const data = await response.json()
  return data
})

export const editContact = createAsyncThunk("contacts/editContact", async (editContact) => {
  const response = await fetch(`${API_URL}/${editContact.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: editContact.name,
      number: editContact.number
    })
  })
  
  if (!response.ok) {
    throw new Error("Unable to edit contact")
  }

  const data = await response.json()
  return data
})

export const deleteContact = createAsyncThunk("contacts/deleteContact", async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })

  if (!response.ok) {
    throw new Error("Unable to delete contact")
  }

  return id
})

const phonebookSlice = createSlice({
  name: "phonebook",
  initialState,
  reducers: {
    filterContact: (state, action) => {
      state.filter = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.contacts.isLoading = true,
        state.contacts.error = null
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.contacts.isLoading = false,
        state.contacts.items = action.payload
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.contacts.isLoading = false,
        state.contacts.error = action.error.message
      })


    
      .addCase(addContact.pending, (state) => {
        state.contacts.isLoading = true,
        state.contacts.error = null
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.contacts.isLoading = false,
        state.contacts.items.push(action.payload)
      })
      .addCase(addContact.rejected, (state, action) => {
        state.contacts.isLoading = false,
        state.contacts.error = action.error.message
      })



      .addCase(editContact.pending, (state) => {
        state.contacts.isLoading = true,
        state.contacts.error = null
      })
      .addCase(editContact.fulfilled, (state, action) => {
        state.contacts.isLoading = false
        
        const index = state.contacts.items.findIndex((contact) => contact.id === action.payload.id)

        if (index !== -1) {
          state.contacts.items[index] = action.payload
        }
      })
      .addCase(editContact.rejected, (state, action) => {
        state.contacts.isLoading = false,
          state.contacts.error = action.error.message
      })


    
      .addCase(deleteContact.pending, (state) => {
        state.contacts.isLoading = true,
        state.contacts.error = null
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.contacts.isLoading = false,
        state.contacts.items = state.contacts.items.filter((contact) => contact.id !== action.payload)
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.contacts.isLoading = false,
        state.contacts.error = action.error.message
      })
  }
})

export const { filterContact } = phonebookSlice.actions
export default phonebookSlice.reducer