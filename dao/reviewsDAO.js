import mongodb from "mongodb";
const ObjectId = mongodb.ObjectId;

let reviews;

export default class ReviewsDAO {
    static async injectDB(conn) {
        if (reviews) {
            return;
        }
        try {
            reviews = await conn.db("reviews").collection("reviews");
        } catch (e) {
            console.error(`Unable to establish collection handles in userDAO: ${e}`);
        }
    }

    static async addReview(movieId, user, review) {
        try {
            const reviewDoc = {
                movieId: movieId,
                user: user,
                review: review,
            }

            return await reviews.insertOne(reviewDoc);
        } catch (e) {
            console.error(`Unable to post review: ${e}`);
            return { error : e };
        }
    }

    static async getReview(reviewId) {
        try {
            // debug
            //console.log("reviewId recibido:", reviewId);
            //console.log("tipo:", typeof reviewId);
            const result = await reviews.findOne({ _id: new ObjectId(reviewId)});
            //console.log("resultado de findOne:", result);
            return result;
        } catch (e) {
            console.error(`Unable to get review: ${e}`);
            //console.error("error completo:", e);
            return { error : e }; 
        }
    }

    static async updateReview(reviewId, user, review) {
        try {
            const updateResponse = await reviews.updateOne({ _id: new ObjectId(reviewId)},
        {$set: {user: user, review: review}})

        return updateResponse;
        } catch (e) {
            console.error(`Unable to update review: ${e}`);
            return{ error: e };
        }
    } 

    static async deleteReview(reviewId) {
        try {
            const deleteResponse = await reviews.deleteOne({ _id: new ObjectId(reviewId)})

            return deleteResponse;
        } catch (e) {
            console.error(`Unable to delete review: ${e}`);
            return{ error: e };
        }
    }

    static async getReviewsByMovieId(movieId) {
        try {
            const cursor = await reviews.find({ movieId: parseInt(movieId)})
            return cursor.toArray()
        } catch (e) {
            console.error(`Unable to get review: ${e}`);
            return{ error: e };
        }
    }
}