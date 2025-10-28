import albumsModel from "../models/albums.model.js";
import albumsImagesModel from "../models/albumsImages.model.js";

class AlbumsController {
    constructor() {
        this.model = albumsModel;
    }

    index = async (req, res) => {
        try {
            const user = req.user;
            const images = [];
            const albums = await this.model.getAlbumByUser(user.id);
            for (const album of albums) {
                const img = await albumsImagesModel.getAlbumImageByAlbum(album.id);
                images.push(...img);
            }

            res.render('index', { title: 'Inicio', images });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    albums = async (req, res) => {
        try {
            const user = req.user;
            const albums = await this.model.getAlbumByUser(req.user.id);
            res.render('albums', { title: 'Albums', albums, userId: user.id });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };


    createAlbum = async (req, res) => {
        try {
            const album = req.body;
            await this.model.createAlbum(album);
            res.redirect('/albums');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };


    getAlbumById = async (req, res) => {
        try {
            const album = await this.model.getAlbumById(req.params.id);
            const images = await albumsImagesModel.getAlbumImageByAlbum(req.params.id);
            res.render('album', { title: 'Album', album, images });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    deleteAlbum = async (req, res) => {
        try {
            await this.model.deleteAlbum(req.params.id);
            res.redirect('/albums');
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
}

export const albumsController = new AlbumsController();