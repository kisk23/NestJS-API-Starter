import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('App E2E', () => {
  let app: INestApplication;
  let httpServer: any;
  let prisma: PrismaService;

  let accessToken: string; // <- used for /user and /bookmarks
  let bookmarkId: number; // <- used to test single bookmark

  const userDto = {
    email: 'test@example.com',
    password: 'password123',
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    httpServer = app.getHttpServer();
    prisma = app.get(PrismaService);

    // clean DB
    await prisma.bookmark?.deleteMany?.().catch(() => {});
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  // ---------- AUTH ----------
  describe('Auth', () => {
    it('POST /auth/signup - should register a new user', async () => {
      const res = await request(httpServer)
        .post('/auth/signup')
        .send(userDto)
        .expect(201);

      expect(res.body).toHaveProperty('access_token');
      expect(typeof res.body.access_token).toBe('string');
    });

    it('POST /auth/signup - should fail if email already exists', async () => {
      await request(httpServer).post('/auth/signup').send(userDto).expect(409); // ConflictException
    });

    it('POST /auth/signin - should login and return access token', async () => {
      const res = await request(httpServer)
        .post('/auth/signin')
        .send(userDto)
        .expect(200);

      expect(res.body).toHaveProperty('access_token');
      accessToken = res.body.access_token; // <- store token for next tests
    });

    it('POST /auth/signin - should fail with wrong password', async () => {
      await request(httpServer)
        .post('/auth/signin')
        .send({ ...userDto, password: 'wrongpassword' })
        .expect(403); // ForbiddenException (your code)
    });
  });

  // ---------- USER ----------
  // You said you have something like:
  // @Controller('user')
  // @UseGuards(AuthGuard('jwt'))
  // @Get('profile')
  // getProfile() { ... }

  describe('User', () => {
    it('GET /user/profile - should fail without token', async () => {
      await request(httpServer).get('/user/profile').expect(401);
    });

    it('GET /user/profile - should return current user with valid token', async () => {
      const res = await request(httpServer)
        .get('/user/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      // adjust expectations to match what your controller returns
      expect(res.body).toBeDefined();
      // if you return the user from JwtStrategy.validate():
      // expect(res.body.email).toBe(userDto.email);
    });

    it('PATCH /user/profile - should update user data', async () => {
      const updateDto = {
        email: 'test@example.com',
        password: 'newPassword123',
      };
      const res = await request(httpServer)
        .patch('/user/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .send(updateDto)
        .expect(200);
      // adjust expectations to match what your controller returns
      expect(res.body).toBeDefined();
      // if you return the user from JwtStrategy.validate():
      // expect(res.body.email).toBe(updateDto.email);
    });
  });

  // ---------- BOOKMARKS ----------
  // This assumes you have:
  // @Controller('bookmarks')
  // protected by AuthGuard('jwt')
  // POST /bookmarks
  // GET /bookmarks
  // GET /bookmarks/:id
  // PATCH /bookmarks/:id
  // DELETE /bookmarks/:id

  describe('Bookmarks', () => {
    const bookmarkDto = {
      title: 'My first bookmark',
      description: 'Testing bookmark',
      url: 'https://example.com',
    };

    it('GET /bookmarks - should return empty array initially', async () => {
      const res = await request(httpServer)
        .get('/bookmarks')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(0);
    });

    it('POST /bookmarks - should create a bookmark', async () => {
      const res = await request(httpServer)
        .post('/bookmarks')
        .set('Authorization', `Bearer ${accessToken}`)
        .send(bookmarkDto)
        .expect(201);
      expect(res.body).toHaveProperty('id');

      expect(res.body.title).toBe(bookmarkDto.title);
      bookmarkId = res.body.id;
    });

    it('GET /bookmarks - should return list with one bookmark', async () => {
      const res = await request(httpServer)
        .get('/bookmarks')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(res.body.length).toBe(1);
      expect(res.body[0].id).toBe(bookmarkId);
    });

    it('GET /bookmarks/:id - should return bookmark by id', async () => {
      const res = await request(httpServer)
        .get(`/bookmarks/${bookmarkId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(res.body.id).toBe(bookmarkId);
      expect(res.body.title).toBe(bookmarkDto.title);
    });

    it('PATCH /bookmarks/:id - should edit bookmark', async () => {
      const updateDto = {
        title: 'Updated title',
        description: 'Updated description',
      };

      const res = await request(httpServer)
        .patch(`/bookmarks/${bookmarkId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send(updateDto)
        .expect(200);

      expect(res.body.title).toBe(updateDto.title);
      expect(res.body.description).toBe(updateDto.description);
    });

    it('DELETE /bookmarks/:id - should delete bookmark', async () => {
      await request(httpServer)
        .delete(`/bookmarks/${bookmarkId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(204);

      const res = await request(httpServer)
        .get('/bookmarks')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(res.body.length).toBe(0);
    });
  });
});
