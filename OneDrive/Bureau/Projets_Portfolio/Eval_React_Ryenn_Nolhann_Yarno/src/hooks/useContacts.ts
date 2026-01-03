import { useReducer, useEffect } from 'react';
import type { Contact, ContactFormData } from '../types/contact';
import { contactReducer } from '../reducers/contactReducer';

const STORAGE_KEY = 'contacts';

export function useContacts() {
  const [contacts, dispatch] = useReducer(contactReducer, []);

  // Charger les contacts depuis le localStorage au montage
  useEffect(() => {
    const storedContacts = localStorage.getItem(STORAGE_KEY);
    if (storedContacts) {
      try {
        const parsedContacts = JSON.parse(storedContacts);
        dispatch({ type: 'LOAD_CONTACTS', payload: parsedContacts });
      } catch (error) {
        console.error('Erreur lors du chargement des contacts:', error);
      }
    }
  }, []);

  // Sauvegarder les contacts dans le localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (contactData: ContactFormData) => {
    const newContact: Contact = {
      ...contactData,
      id: Date.now().toString(),
    };
    dispatch({ type: 'ADD_CONTACT', payload: newContact });
  };

  const updateContact = (contact: Contact) => {
    dispatch({ type: 'UPDATE_CONTACT', payload: contact });
  };

  const deleteContact = (id: string) => {
    dispatch({ type: 'DELETE_CONTACT', payload: id });
  };

  const isBirthdayToday = (dateNaissance: string): boolean => {
    const today = new Date();
    const birthDate = new Date(dateNaissance);

    return today.getDate() === birthDate.getDate() &&
           today.getMonth() === birthDate.getMonth();
  };

  return {
    contacts,
    addContact,
    updateContact,
    deleteContact,
    isBirthdayToday,
  };
}