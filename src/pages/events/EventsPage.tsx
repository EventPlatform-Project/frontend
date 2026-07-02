import React, { useEffect, useState } from 'react';
import { eventService } from '../../services/eventService';
import { Event } from '../../types/event';
import { Calendar, Plus, X, Tag, Users, Info } from 'lucide-react';

const EventsPage = () => {
  // États pour la liste et le chargement
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // États pour le formulaire de création
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technologie',
    maxPlaces: 100,
    availablePlaces: 100,
    organizerId: '1', // On simule l'utilisateur connecté
    status: 'ACTIVE'
  });

  // Charger les événements au démarrage
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const data = await eventService.getAllEvents();
      setEvents(data);
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    } finally {
      setLoading(false);
    }
  };

  // Gérer les changements dans le formulaire
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'maxPlaces' || name === 'availablePlaces' ? parseInt(value) : value
    });
  };

  // Envoyer les données au Backend (Enregistrement en BD)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await eventService.createEvent(formData as Event);
      alert("Événement enregistré en base de données !");
      setShowForm(false); // Fermer le formulaire
      setFormData({ // Réinitialiser
        title: '', description: '', category: 'Technologie', 
        maxPlaces: 100, availablePlaces: 100, organizerId: 'feten', status: 'ACTIVE'
      });
      fetchEvents(); // Rafraîchir la liste pour voir le nouveau
    } catch (error) {
      alert("Erreur lors de l'enregistrement");
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="text-orbit-primary" /> Gestion des Événements (feten)
          </h1>
          <p className="text-slate-400 mt-1">Gérez et créez des événements en temps réel sur Ms-Event.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all ${
            showForm ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-orbit-primary text-white hover:bg-orbit-primary-light'
          }`}
        >
          {showForm ? <><X size={18}/> Annuler</> : <><Plus size={18}/> Nouvel Événement</>}
        </button>
      </div>

      {/* FORMULAIRE DE CRÉATION (S'affiche si showForm est vrai) */}
      {showForm && (
        <div className="bg-orbit-surface border border-orbit-border p-6 rounded-2xl mb-8 shadow-2xl animate-in fade-in zoom-in duration-200">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Info size={18} className="text-orbit-primary-light" /> Détails du nouvel événement
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                name="title" type="text" placeholder="Titre de l'événement" 
                className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white outline-none focus:border-orbit-primary"
                value={formData.title} onChange={handleInputChange} required
              />
              <select 
                name="category"
                className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white outline-none focus:border-orbit-primary"
                value={formData.category} onChange={handleInputChange}
              >
                <option value="Technologie">Technologie</option>
                <option value="Formation">Formation</option>
                <option value="Atelier">Atelier</option>
                <option value="Conférence">Conférence</option>
              </select>
            </div>
            <textarea 
              name="description" placeholder="Description détaillée..." 
              className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white h-24 outline-none focus:border-orbit-primary"
              value={formData.description} onChange={handleInputChange}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-slate-500 ml-1">Nombre de places max</label>
                <input 
                  name="maxPlaces" type="number" 
                  className="bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-white outline-none focus:border-orbit-primary"
                  value={formData.maxPlaces} onChange={handleInputChange}
                />
              </div>
              <div className="flex items-end">
                <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white p-2.5 rounded-lg font-bold transition-colors">
                  Enregistrer
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* GRILLE D'AFFICHAGE */}
      {loading ? (
        <div className="flex justify-center p-20"><p className="text-orbit-primary animate-pulse">Connexion au Microservice...</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-orbit-surface border border-orbit-border p-6 rounded-2xl hover:border-orbit-primary/50 transition-all group shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="p-2 bg-orbit-primary/10 rounded-lg text-orbit-primary-light">
                  <Tag size={20} />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-green-500/10 text-green-400 px-2 py-1 rounded">
                  {event.status}
                </span>
              </div>
              <h3 className="text-slate-100 font-bold text-lg mb-2 group-hover:text-orbit-primary-light transition-colors">{event.title}</h3>
              <p className="text-sm text-slate-400 line-clamp-2 mb-6">{event.description}</p>
              
              <div className="pt-4 border-t border-orbit-border flex justify-between items-center">
                <div className="flex items-center gap-2 text-slate-300">
                  <Users size={16} />
                  <span className="text-xs font-medium">{event.availablePlaces} / {event.maxPlaces} places</span>
                </div>
                <span className="text-xs font-semibold text-slate-500 italic">Par {event.organizerId}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsPage;