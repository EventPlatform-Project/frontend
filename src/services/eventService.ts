import axios from 'axios';
import { Event, Schedule } from '../types/event';

const API_GATEWAY_URL = 'http://localhost:8888/api/events';

export const eventService = {
  // Récupérer tous les événements
  getAllEvents: async (): Promise<Event[]> => {
    const response = await axios.get(`${API_GATEWAY_URL}/all`);
    return response.data;
  },

  // Créer un événement
  createEvent: async (event: Event): Promise<Event> => {
    const response = await axios.post(`${API_GATEWAY_URL}/create`, event);
    return response.data;
  },

  // Détails d'un événement
  getEventDetails: async (id: number): Promise<Event> => {
    const response = await axios.get(`${API_GATEWAY_URL}/${id}`);
    return response.data;
  },

  // Supprimer un événement
  deleteEvent: async (id: number): Promise<string> => {
    const response = await axios.delete(`${API_GATEWAY_URL}/${id}`);
    return response.data;
  },

  // Ajouter un programme (Schedule)
  addSchedule: async (eventId: number, schedule: Schedule): Promise<Schedule> => {
    const response = await axios.post(`${API_GATEWAY_URL}/${eventId}/schedules`, schedule);
    return response.data;
  }
};