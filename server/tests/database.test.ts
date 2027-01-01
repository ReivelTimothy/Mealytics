import { expect, it, vi } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { checkDatabase } from '../src/config/database.js';

vi.mock('../src/config/database.js', () => ({ checkDatabase: vi.fn() }));

it('reports database availability', async () => {
    vi.mocked(checkDatabase).mockResolvedValueOnce(undefined);
    await request(app).get('/api/health/db').expect(200, { status: 'ok' });
});

it('hides database errors and keeps the server health check available', async () => {
    vi.mocked(checkDatabase).mockRejectedValueOnce(new Error('private details'));
    await request(app).get('/api/health/db').expect(503, { status: 'unavailable' });
    await request(app).get('/api/health').expect(200);
});
