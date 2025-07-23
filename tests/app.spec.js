// tests/app.test.js

const request = require('supertest');
const app = require('../app');  // Import the app.js module that contains the Express app

let appBoundaryTest = `AppController boundary test`;

describe('App Controller', () => {
    describe('boundary', () => {

        // Test for the root route ("/") - Home Page
        it(`${appBoundaryTest} should return a 200 status for the homepage and render the correct view`, async () => {
            const response = await request(app).get('/');
            expect(response.status).toBe(200);
            expect(response.text).toMatch(/Welcome to Our Website/i);  // Check for homepage content
        });

        // Test for the /about route - About Page
        it(`${appBoundaryTest} should return a 200 status for the about page and render the correct view`, async () => {
            const response = await request(app).get('/about');
            expect(response.status).toBe(200);
            expect(response.text).toMatch(/About Us/i);  // Check for about page content
        });

        // Test for the /products route - Products Page
        it(`${appBoundaryTest} should return a 200 status for the products page and render the correct view`, async () => {
            const response = await request(app).get('/products');
            expect(response.status).toBe(200);
            expect(response.text).toMatch(/Our Products/i);  // Check for products page content
        });

        // Test for the /testimonials route - Testimonials Page
        it(`${appBoundaryTest} should return a 200 status for the testimonials page and render the correct view`, async () => {
            const response = await request(app).get('/testimonials');
            expect(response.status).toBe(200);
            expect(response.text).toMatch(/What Our Customers Say/i);  // Check for testimonials page content
        });

        // Test for the /contact route - Contact Page
        it(`${appBoundaryTest} should return a 200 status for the contact page and render the correct view`, async () => {
            const response = await request(app).get('/contact');
            expect(response.status).toBe(200);
            expect(response.text).toMatch(/Contact Us/i);  // Check for contact page content
        });

        // Test for an invalid route (404) - Invalid Route Test
        it(`${appBoundaryTest} should return a 404 for invalid routes`, async () => {
            const response = await request(app).get('/invalid-route');
            expect(response.status).toBe(404);
            expect(response.text).toMatch(/Error/i);  // Check for 404 content
        });
    });
});
