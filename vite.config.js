import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'cars24-auth-mock-api',
      configureServer(server) {
        server.middlewares.use('/api', (req, res, next) => {
          if (!req.url) {
            return next();
          }

          if (req.method !== 'POST') {
            return next();
          }

          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });

          req.on('end', () => {
            const payload = body ? JSON.parse(body) : {};
            const route = req.url;

            if (route === '/auth/register') {
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  message: 'User registered successfully',
                  user: {
                    id: 1,
                    name: payload.name || 'Demo User',
                    email: payload.email || 'demo@example.com',
                    role: 'user',
                  },
                })
              );
              return;
            }

            if (route === '/auth/login') {
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  message: 'Login successful',
                  token: 'mock-jwt-token',
                  user: {
                    email: payload.email || 'demo@example.com',
                    role: 'user',
                  },
                })
              );
              return;
            }

            next();
          });
        });
      },
    },
  ],
});