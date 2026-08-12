import ReviewsDAO from "../dao/reviewsDAO.js";
// realiza cambios en la base de datos, con la información enviada al route

export default class ReviewsController {
    static async apiPostReview(req, res, next) {
        try {
            const movieId = parseInt(req.body.movieId);
            const review = req.body.review;
            const user = req.body.user;

            const reviewResponse = await ReviewsDAO.addReview(
                movieId, user, review
            )
            res.json({status:"success"})
        } catch (e) {
            res.status(500).json({error: e.message})
        }
    }

    static async apiGetReview(req, res, next) {
        try {
            let id = req.params.id || {};
            // debug
            //console.log("ID recibido:", id);
            //console.log("tipo de ID:", typeof id);
            //console.log("ID length:", id.length);

            let review = await ReviewsDAO.getReview(id);
            //console.log("respuesta del DAO:", review);
            //console.log("tipo de respuesta:", typeof review);

            if (!review) {
                //console.log("review es null/undefined");
                res.status(404).json({error: "Not found"});
                return;
            }

            if (review.error) {
            console.log("DAO devolvió error:", review.error);
            res.status(500).json({error: review.error.message || review.error});
            return;
            }
        
            console.log("enviando review exitosamente");
            res.json(review);
        } catch (e) {
            console.log(`error en controlador: ${e}`);
            console.log("error completo:", e);
            console.log(`api, ${e}`);
            res.status(500).json({error: e});
        }
    }

    static async apiUpdateReview(req, res, next) {
        try {
            const reviewId = req.params.id;
            const review = req.body.review;
            const user = req.body.user;

            const reviewResponse = await ReviewsDAO.updateReview(
                reviewId, user, review
            )

            var { error } = reviewResponse;
            if (error) {
                res.status(400).json({ error });
            }
            if (reviewResponse.modifiedCount == 0) {
                throw new Error("Unable to update review");
            }
            res.json({status: "success" })
        } catch (e) {
        res.status(500).json({ error: e.message })
        }
    }

    static async apiDeleteReview(req, res, next) {
        try {
            const reviewId = req.params.id;
            const reviewResponse = await ReviewsDAO.deleteReview(reviewId);
            res.json({status: "success" });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    static async apiGetReviews(req, res, next) {
        try {
            let id = req.params.id || {};
            let reviews = await ReviewsDAO.getReviewsByMovieId(id);
            if (!reviews) {
                res.status(404).json({ error: "Not found" });
                return;
            }
            res.json(reviews);
        } catch (e) {
            console.log(`api, ${e}`);
            res.status(500).json({error: e});
        }
    }
}