import { createSelector } from "reselect";

export const selectContacts = (state) => state.phonebook.contacts.items;
export const selectIsLoading = (state) => state.phonebook.contacts.isLoading;
export const selectError = (state) => state.phonebook.contacts.error;
export const selectFilter = (state) => state.phonebook.filter;

export const selectFilteredContacts = createSelector([selectContacts, selectFilter], (contacts, filter) => contacts.filter(contact =>
  contact.name.toLowerCase().includes(filter.toLowerCase()),
)
)