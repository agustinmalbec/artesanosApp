import eventsModel from "../models/events.model.js";

class EventsController {
    constructor() {
        this.model = eventsModel;
    }

    getEvents = async (req, res) => {
        try {
            const events = await this.model.getAllEvents();
            for (const event of events) {
                const users = await this.model.getUsersIdByEvent(event.id);
                event.users = users.length;
                for (const user of users) {
                    if (user.id_user === req.user.id) {
                        event.assist = true;
                    }
                }
            }
            res.render('events', { title: 'Eventos', events, userId: req.user.id });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };


    createEvent = async (req, res) => {
        try {
            const event = req.body;
            await this.model.createEvent(event);
            res.redirect('/events');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };


    getUsersByEvent = async (req, res) => {
        try {
            const event = await this.model.getEventById(req.params.id);
            const users = await this.model.getUsersByEvent(req.params.id);
            res.render('event', { title: 'Evento', users, event });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    updateEvent = async (req, res) => {
        try {
            const eventId = req.params.id;
            const event = await this.model.getEventById(eventId);
            const users = await this.model.getUsersIdByEvent(eventId);
            if (users.length === event.places) {
                return res.render('error', { title: 'Error', message: 'No hay cupos disponibles para este evento' });
            }
            await this.model.createRelationship(eventId, req.user.id);
            res.redirect(`/events/${eventId}`);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
}

export const eventsController = new EventsController();