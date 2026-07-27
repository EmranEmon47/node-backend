import { createServer, IncomingMessage, Server, ServerResponse } from "http";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log(req.url);
    // console.log(req.method);
    const url = req.url;
    const method = req.method;
    if (url === "/" && method === "GET") {
      // console.log("this is root route");
      res.writeHead(200, { "content-type": "text/plain" });
      res.end("this is the root route");
    }
  },
);

server.listen(5001, () => {
  console.log("Server is running on the port 5001");
});
