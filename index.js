const http = require('http')
const { readFile } = require('./helpers/readFile')
const path = require('path')

http.createServer(async (req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        const html = await readFile('pages', 'index.html')
        res.writeHead(200, {
            "content-type": "text/html"
        })
        res.write(html)
        res.end()
    } else if (req.url === '/api/users' && req.method === 'GET') {
        const users = await readFile('users', 'users.json')
        res.writeHead(200, {
            "content-type": "application/json"
        })
        res.write(users)
        res.end()
    } else if (req.url.match(/^\/api\/users\/(\d+)$/) && req.method === 'GET') {
        const usersRaw = await readFile('users', 'users.json');
        const users = JSON.parse(usersRaw);
        const id = path.basename(req.url)

        const user = users.find(elm => elm.id === id)

        if (user) {
            res.writeHead(200, {
                "content-type": "application/json"
            })
        } else {
            res.writeHead(404, {
                "content-type": "text/html"
            })
        }

        res.write(JSON.stringify(user))
        res.end()
    }
    else {
        const html = await readFile('pages', 'error.html')
        res.writeHead(404, {
            "content-type": "text/html"
        })
        res.write(html)
        res.end()
    }
})
    .listen(3000, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log('Server is running');
        }
    })