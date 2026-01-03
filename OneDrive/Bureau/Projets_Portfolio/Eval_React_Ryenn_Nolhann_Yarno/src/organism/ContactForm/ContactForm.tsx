import { useState, useEffect } from 'react';
import type { Contact, ContactFormData } from '../../types/contact';
import { FormInputText } from '../../atom/FormInputText';
import { FormInputTel } from '../../atom/FormInputTel';
import { FormInputEmail } from '../../atom/FormInputEmail';
import { FormInputDate } from '../../atom/FormInputDate';
import { FormSubmit } from '../../atom/FormSubmit';
import { Button } from '../../atom/Button';
import { FormGroup } from '../../molecule/FormGroup';

interface ContactFormProps {
  onSubmit: (contact: ContactFormData) => void;
  editingContact?: Contact | null;
  onCancel?: () => void;
}

export function ContactForm({ onSubmit, editingContact, onCancel }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    dateNaissance: '',
  });

  // Pré-remplir le formulaire si on édite un contact
  useEffect(() => {
    if (editingContact) {
      setFormData({
        nom: editingContact.nom,
        prenom: editingContact.prenom,
        telephone: editingContact.telephone,
        email: editingContact.email,
        dateNaissance: editingContact.dateNaissance,
      });
    }
  }, [editingContact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nom.trim() || !formData.prenom.trim()) {
      alert('Le nom et le prénom sont obligatoires');
      return;
    }

    onSubmit(formData);

    // Vider le formulaire après l'ajout
    if (!editingContact) {
      setFormData({
        nom: '',
        prenom: '',
        telephone: '',
        email: '',
        dateNaissance: '',
      });
    }
  };

  const handleChange = (field: keyof ContactFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">
        {editingContact ? 'Modifier le contact' : 'Ajouter un contact'}
      </h2>

      <form onSubmit={handleSubmit}>
        <FormGroup>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInputText
              label="Nom"
              value={formData.nom}
              onChange={handleChange('nom')}
              required
            />

            <FormInputText
              label="Prénom"
              value={formData.prenom}
              onChange={handleChange('prenom')}
              required
              />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInputTel
              label="Téléphone"
              value={formData.telephone}
              onChange={handleChange('telephone')}
              pattern="[0-9]{2} [0-9]{2} [0-9]{2} [0-9]{2} [0-9]{2}"
              placeholder="06 12 34 56 78"
              required
              />

            <FormInputEmail
              label="Email"
              value={formData.email}
              onChange={handleChange('email')}
              required
              />
          </div>

          <FormInputDate
            label="Date de naissance"
            value={formData.dateNaissance}
            onChange={handleChange('dateNaissance')}
            required
          />

          <div className="flex gap-3 pt-4">
            <FormSubmit>
              {editingContact ? 'Modifier' : 'Ajouter'}
            </FormSubmit>

            {editingContact && onCancel && (
              <Button variant="secondary" onClick={onCancel}>
                Annuler
              </Button>
            )}
          </div>
        </FormGroup>
      </form>
    </div>
  );
}