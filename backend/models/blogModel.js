const db = require('../config/db')


class Blog {

    async getBlogs() {

        const query = "SELECT * FROM blogs"
        const res = await db.execute(query).then(res => res[0])
            .catch((err) => { throw new Error(err.message) })
        return res
    }

    async addBlog(data) {

        const query = `INSERT INTO blogs (author,blogContent,createdAt) VALUES 
        (
        "${data.author}",
        "${data.blogContent}",
        "${data.createdAt}"
        )`

        const res = await db.execute(query)
            .then(res => res)
            .catch((err) => { throw new Error(err.message) })


    }



}

module.exports = Blog