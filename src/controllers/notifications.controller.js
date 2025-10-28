import commentsModel from "../models/comments.model.js";
import notificationsModel from "../models/notifications.model.js";
import jwt from 'jsonwebtoken';
import { io } from "../config/webSocket.js";
import usersModel from "../models/users.model.js";

class NotificationsController {
    constructor() {
        this.model = notificationsModel;
    }

    getAllNotifications = async (req, res) => {
        try {
            const users = await this.model.getAllNotifications();
            res.render('users', { users });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    getNotificationsByUser = async (req, res) => {
        try {
            const token = req.cookies.jwt;
            const payload = jwt.verify(token, process.env.SECRET_KEY);
            const userId = payload.id;
            const notificactions = await this.model.getNotificationsByUser(userId);
            res.json(notificactions);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    createNotificationFriends = async (req, res) => {
        try {
            const friendId = req.params.id;
            const user = await usersModel.getUserById(req.user.id);
            const notification = {
                user_id_send: req.user.id,
                user_id_receives: friendId,
                type: 'friend'
            };
            await this.model.createNotification(notification);
            notification.username = user.username;
            notification.avatar = user.avatar;
            io.to(Number(friendId)).emit('newNotification', notification);
            res.json();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    createNotificationComment = async (req, res) => {
        try {
            const comment = req.body;
            const friendId = req.params.id;
            const user = await usersModel.getUserById(req.user.id);
            const notification = {
                user_id_send: req.user.id,
                user_id_receives: friendId,
                type: 'comment',
                image: comment.id_image
            };
            comment.id_user = req.user.id;
            await this.model.createNotification(notification);
            await commentsModel.createComment(comment);
            notification.username = user.username;
            notification.avatar = user.avatar;
            io.to(Number(friendId)).emit('newNotification', notification);
            res.redirect(`/images/${comment.id_image}`);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    updateNotification = async (req, res) => {
        try {
            await this.model.updateNotification(req.params.id);
            res.redirect(req.headers.referer || '/');
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

}

export const notificationsController = new NotificationsController();