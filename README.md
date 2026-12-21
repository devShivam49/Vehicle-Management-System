# Vehicle Management System

Database Management System Lab project.

A web app for businesses that run vehicle fleets, like delivery companies and rental agencies. It keeps all vehicle records in one place: maintenance, fuel, trips, spare parts, compliance and bookings.

## Features

* **Vehicles.** Add, delete and search vehicles by make, model or year.
* **Maintenance.** Log and delete services and repair costs for each vehicle.
* **Fuel logs.** Record and delete fuel purchases, cost per liter and odometer readings.
* **Trips.** Assign drivers to trips with start and end locations.
* **Inventory.** Track spare parts and flag stock that is running low.
* **Compliance.** Track insurance, inspections and tax due dates.
* **Reservations.** Book vehicles for set dates.
* **Dashboard.** Charts for fuel efficiency and maintenance costs.

## Tech stack

* Frontend: HTML, Tailwind CSS, JavaScript, Chart.js
* Backend: PHP REST API
* Database: MySQL

## Database

The database has 8 tables and 2 views.

| Tables | Views |
| --- | --- |
| Vehicle, Driver, Maintenance, FuelLog, Trip, Inventory, Compliance, Reservation | FuelEfficiency (km per liter), LowInventory (parts at or below reorder level) |

The SQL file creates the database and adds sample data.

## Project structure

```
index.html     Frontend (all pages and the dashboard)
api/           PHP endpoints, one for each module
database/      SQL file with tables, views and sample data
images/        Background image
docs/          Project proposal
```

## Run locally

With Node.js 22 or newer, run `npm start` and open <http://127.0.0.1:3000>. Restart after editing the source files. Run `npm test` to test the data layer. For the optional Chrome smoke test, install `npm install --no-save playwright-core` and run `node smoke.cjs` while the server is running.

The default mode saves records in browser local storage for the current origin. It starts with two placeholder drivers. Clearing site data removes records. Add a vehicle first. Fuel efficiency needs two readings for the same vehicle. CSS and charts require internet access.

## Run with PHP and MySQL

Change `storage` in `config.js` to `'php'` before following these steps. Browser records are separate from the database.


Requirements: PHP 8+ with the `mysqli` extension and MySQL/MariaDB.

1. Start MySQL (for example, from the XAMPP Control Panel).
2. Import `database/vehicle_management.sql` using phpMyAdmin, or run:

   ```powershell
   C:\xampp\mysql\bin\mysql.exe -u root < database\vehicle_management.sql
   ```

3. From the project folder, start PHP's built-in web server:

   ```powershell
   C:\xampp\php\php.exe -S 127.0.0.1:8000
   ```

4. Open <http://127.0.0.1:8000>.

The local API defaults to XAMPP's `localhost` / `root` / empty password settings. To use different database settings, set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in the PHP server environment. API database settings are read centrally from `api/config.php`.

## Deploy the frontend to Vercel

Vercel serves the static frontend; it does not run this project's PHP API or MySQL database. Host the PHP `api/` and MySQL database on a PHP-compatible service, then:

1. Set `apiBaseUrl` in `config.js` to the backend origin (for example, `https://api.example.com`; do not include `/api`).
2. Configure the PHP backend's `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` environment variables.
3. Set `CORS_ALLOWED_ORIGIN` on the PHP backend to the exact Vercel site origin, such as `https://your-project.vercel.app`.
4. Redeploy the frontend to publish the new configuration.

**Security:** the current API has no authentication. CORS only controls browser access; it does not stop direct API requests. Do not expose real fleet or personal data publicly until authentication and authorization have been added or the backend has been access-restricted. Keep database credentials on the PHP server and never put them in `config.js`.

## Team

* Muhammad Abdullah
* Abdullah Khalid

