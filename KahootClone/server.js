import { createServer } from 'http';
import { fileURLToPath } from 'url';
import { dirname, join, extname } from 'path';
import { readFile } from 'fs/promises';
import { connectToMongoDB, closeMongoDBConnection } from './mongodb.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

async function startServer() {
    try {
      // Connect to MongoDB
      await connectToMongoDB();
  
      // Create HTTP server
      const server = createServer(async (req, res) => {
        let filePath = join(__dirname, 'dist', req.url === '/' ? 'index.html' : req.url);
  
        try {
          // Read file asynchronously using 'fs.promises.readFile'
          const content = await readFile(filePath);
  
          res.writeHead(200, { 'Content-Type': getContentType(filePath) });
          res.end(content);
        } catch (err) {
          console.error(err);
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('File not found');
        }
      });
  
      server.listen(PORT, HOST, () => {
        console.log(`Server running on port ${PORT}`);
      });
    } catch (err) {
      console.error('Error starting server:', err);
      process.exit(1); // Exit with error status
    }
}

async function stopServer() {
    try {
      // Close MongoDB connection
      await closeMongoDBConnection();
    } catch (err) {
      console.error('Error closing MongoDB connection:', err);
      process.exit(1); // Exit with error status
    }
}

function getContentType(filePath) {
  const fileExt = extname(filePath);
  switch (fileExt) {
    case '.html':
      return 'text/html';
    case '.js':
      return 'text/javascript';
    case '.css':
      return 'text/css';
    case '.json':
      return 'application/json';
    case '.png':
      return 'image/png';
    default:
      return 'text/plain';
  }
}

// Gracefully handle process termination
process.on('SIGINT', async () => {
  console.log('Stopping server...');
  await stopServer();
  process.exit(0); // Exit with success status
});

startServer().catch(console.error);




