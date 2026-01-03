import type { Contact } from '../types/contact';

export type ContactAction =
  | { type: 'ADD_CONTACT'; payload: Contact }
  | { type: 'UPDATE_CONTACT'; payload: Contact }
  | { type: 'DELETE_CONTACT'; payload: string }
  | { type: 'LOAD_CONTACTS'; payload: Contact[] };

export function contactReducer(state: Contact[], action: ContactAction): Contact[] {
  switch (action.type) {
    case 'ADD_CONTACT':
      return [...state, action.payload];

    case 'UPDATE_CONTACT':
      return state.map(contact =>
        contact.id === action.payload.id ? action.payload : contact
      );

    case 'DELETE_CONTACT':
      return state.filter(contact => contact.id !== action.payload);

    case 'LOAD_CONTACTS':
      return action.payload;

    default:
      return state;
  }
}