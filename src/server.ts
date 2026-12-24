import { createServer } from "node:http"

const server = createServer((request, response) => {


    response.on("finish", () => {
        console.log(request.method, request.url, response.statusCode,)
    })

    if (request.method === "GET") {
        switch (request.url) {
            case "/health":
                response.writeHead(200, { "Content-Type": "application/json" })

                response.end(JSON.stringify({ message: "Server working", status: "Alive", uptimeSeconds: process.uptime() }))
                return
            default:
                response.writeHead(404, { "Content-Type": "application/json" })
                response.end(JSON.stringify({ message: "Nothing found", uptimeSeconds: process.uptime() }))
        }
    }
})

server.listen(Number(process.env.PORT ?? 3000), () => { console.log("Bootcamp server running on port ", (process.env.PORT) ?? 3000) })