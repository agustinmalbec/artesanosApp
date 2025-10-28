import albumsModel from "../models/albums.model.js";
import albumsImagesModel from "../models/albumsImages.model.js";
import commentsModel from "../models/comments.model.js";
import imagesModel from "../models/images.model.js";

class ImagesController {
    constructor() {
        this.model = imagesModel;
    }

    getImages = async (req, res) => {
        try {
            const albums = await albumsModel.getAlbumByUser(req.user.id);
            res.render('uploadImages', { title: 'Sube imagenes', userId: req.user.id, albums });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    createImage = async (req, res) => {
        try {
            const data = req.body;
            const image = req.file;
            const newPath = image.path.split("\\public\\");
            data.url = newPath[1];
            const quantity = await albumsImagesModel.getAlbumImageByAlbum(data.albumId);
            if (quantity.length < 20) {
                const { result, id } = await this.model.createImage(data);
                if (!result) {
                    return res.status(400).json({ message: 'No se pudo crear la imagen' });
                }
                const relationship = await albumsImagesModel.createRelationship(data.albumId, id);
                if (!relationship) {
                    return res.status(400).json({ message: 'No se pudo crear la relacion' });
                }
            } else {
                return res.render('error', { title: 'Error', message: 'El album ya esta completo' });
            }
            res.redirect(`/images`);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    getImageById = async (req, res) => {
        try {
            const image = await this.model.getImageById(req.params.id);
            const comments = await commentsModel.getCommentsByImage(req.params.id);
            const idUser = req.user.id;
            res.render('image', { title: 'Image', image, idUser, comments });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    shareImage = async (req, res) => {
        try {
            await this.model.shareImage(req.params.id);
            const album = req.body;
            res.redirect(`/albums/${album.id_album}`);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    deleteImage = async (req, res) => {
        try {
            await this.model.deleteImage(req.params.id);
            res.redirect('/albums');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
}

export const imagesController = new ImagesController();