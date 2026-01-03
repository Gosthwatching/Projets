import { useState } from 'react';
import { ContactForm } from './organism/ContactForm';
import { ContactList } from './organism/ContactList';
import { useContacts } from './hooks/useContacts';
import type { Contact, ContactFormData } from './types/contact';

function App() {
  const { contacts, addContact, updateContact, deleteContact, isBirthdayToday } = useContacts();
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const handleAddContact = (contactData: ContactFormData) => {
    addContact(contactData);
  };

  const handleUpdateContact = (contactData: ContactFormData) => {
    if (editingContact) {
      const updatedContact: Contact = {
        ...contactData,
        id: editingContact.id,
      };
      updateContact(updatedContact);
      setEditingContact(null);
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  const handleSubmit = (contactData: ContactFormData) => {
    if (editingContact) {
      handleUpdateContact(contactData);
    } else {
      handleAddContact(contactData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Carnet d'Adresses
          </h1>
          <p className="text-lg text-gray-600">
            Gérez vos contacts facilement
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <ContactForm
            onSubmit={handleSubmit}
            editingContact={editingContact}
            onCancel={handleCancelEdit}
          />
        </div>

        <ContactList
          contacts={contacts}
          onEdit={handleEdit}
          onDelete={deleteContact}
          isBirthdayToday={isBirthdayToday}
        />
      </div>
    </div>
  );
}

export default App;
