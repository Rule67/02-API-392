import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, VersioningType } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/v1/equipments (GET) returns pagination', () => {
    return request(app.getHttpServer())
      .get('/v1/equipments?page=1&limit=10')
      .expect(200)
      .expect(({ body }) => {
        expect(body.data).toHaveLength(10);
        expect(body.meta).toEqual({
          page: 1,
          limit: 10,
          total: 10,
          totalPages: 1,
        });
      });
  });

  it('/v1/equipments/search (GET) searches names', () => {
    return request(app.getHttpServer())
      .get('/v1/equipments/search?q=กล้อง')
      .expect(200)
      .expect(({ body }) => {
        expect(body.data.length).toBeGreaterThan(0);
        expect(body.data.every((item: { name: string }) => item.name.includes('กล้อง'))).toBe(true);
      });
  });

  it('/v1/equipments (GET) rejects invalid filters', () => {
    return request(app.getHttpServer())
      .get('/v1/equipments?type=phone')
      .expect(400);
  });

  it('/v1/menus (GET) returns pagination and shop filtering', () => {
    return request(app.getHttpServer())
      .get('/v1/menus?shop=ร้านอิ่มจัง&page=1&limit=10')
      .expect(200)
      .expect(({ body }) => {
        expect(body.data).toHaveLength(2);
        expect(body.data.every((item: { shop: string }) =>
          item.shop.includes('ร้านอิ่มจัง'),
        )).toBe(true);
        expect(body.meta.total).toBe(2);
      });
  });

  it('/v1/menus/search (GET) searches names and shops with maxPrice', () => {
    return request(app.getHttpServer())
      .get('/v1/menus/search?q=ข้าว&maxPrice=60')
      .expect(200)
      .expect(({ body }) => {
        expect(body.data.length).toBeGreaterThan(0);
        expect(body.data.every((item: { name: string; shop: string; price: number }) =>
          `${item.name} ${item.shop}`.includes('ข้าว') && item.price <= 60,
        )).toBe(true);
      });
  });

  it('/v1/menus (GET) rejects invalid category and pagination', async () => {
    await request(app.getHttpServer())
      .get('/v1/menus?category=snack')
      .expect(400);
    await request(app.getHttpServer())
      .get('/v1/menus?page=0')
      .expect(400);
  });

  afterEach(async () => {
    await app.close();
  });
});
