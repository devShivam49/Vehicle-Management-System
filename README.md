# Vehicle Management System

[Open the live demo](https://dist-pi-nine-35.vercel.app) · [Download the project report](docs/report.docx)

Manage vehicles, record trips and fuel purchases, and check maintenance costs from a single dashboard. The demo starts with an empty fleet and two placeholder drivers.

**The demo saves records in this browser only.** Clearing site data removes them. A different browser, device or site address has its own records. Use sample data when trying the demo.

## Try it in five minutes

1. Open **Vehicles**, add a vehicle and save it.
2. Under **Maintenance**, select the vehicle and enter a service date, type and cost.
3. Under **Fuel Logs**, record two fill-ups for the same vehicle. Try odometer readings of 10,000 km and 10,500 km with 40 liters on the second fill-up.
4. Open **Dashboard** to see the service cost and an estimated 12.5 km/L. Browser mode uses the distance between readings and fuel added after the first reading.

## Features

| Tab | What you can do |
| --- | --- |
| Dashboard | Compare fuel efficiency and maintenance costs in charts. |
| Vehicles | Register vehicles, search by make, model or year, and remove records. |
| Maintenance | Record services, repair dates and costs. |
| Fuel Logs | Log liters, price per liter and odometer readings. |
| Trips | Assign a driver and record dates, locations and distance. |
| Inventory | Track spare parts, suppliers, quantities and reorder levels. |
| Compliance | Record due dates and status for inspections and renewals. |
| Reservations | Book a vehicle for a date range and record the purpose. |

In browser mode, remove linked records before deleting a vehicle. Reservations for the same vehicle cannot share a date.

## Run locally

Use Node.js 22 or newer. The standalone app requires no package installation. Tailwind CSS and Chart.js load from public CDNs, so styling and charts need an internet connection.

```sh
npm start
```

Open [the local app](http://127.0.0.1:3000). Restart the server after changing the source files. The server builds and serves only the frontend on the loopback interface.

## Choose a storage mode

| Mode | Configuration in `config.js` | Where records live |
| --- | --- | --- |
| Browser (default) | `storage: 'browser'` and an empty `apiBaseUrl` | Local storage for the site |
| Same-site PHP | `storage: 'php'` and an empty `apiBaseUrl` | MySQL through the local PHP server |
| Separate PHP host | Set `apiBaseUrl` to the backend origin, without `/api` | MySQL through the remote API |

A nonempty API origin takes precedence. Switching modes does not migrate records. The PHP dashboard uses the SQL fuel-efficiency view, so its calculation differs from browser mode.

### Optional PHP and MySQL setup

1. Install PHP 8 or newer with `mysqli` and start MySQL.
2. Import [the SQL script](database/vehicle_management.sql) into a fresh development instance using phpMyAdmin. It creates the `vehicle_management` database, eight tables and two views. It also inserts sample records and runs example updates and deletes.
3. Set the server environment variables `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME`. Keep database credentials out of frontend files.
4. Choose the same-site PHP configuration above. From the project root, run `php -S 127.0.0.1:8000` and open [the PHP app](http://127.0.0.1:8000).

**Before exposing the API**, add authentication and authorization. The current endpoints allow unauthenticated reads and writes. For a separate frontend host, set `CORS_ALLOWED_ORIGIN` to its exact origin. CORS alone cannot restrict direct API access.

## Technology and project files

| Path | Purpose |
| --- | --- |
| `index.html` | HTML, Tailwind CSS, JavaScript, Fetch API requests and Chart.js dashboards |
| `config.js`, `storage.js` | Storage selection, browser persistence and API access |
| `api/` | Core PHP REST endpoints returning JSON |
| `database/vehicle_management.sql` | MySQL schema, sample records, views and queries |
| `build.js`, `vercel.json` | Static build, local server and Vercel settings |
| `storage.test.js`, `smoke.cjs` | Data tests and Chrome workflow check |

## Test and deploy

Run `npm test` to check browser-mode record creation, search, deletion and reporting. For a Chrome check, start the local app and run these commands in a second terminal with Chrome installed.

```sh
npm install --no-save --package-lock=false playwright-core
node smoke.cjs
```

Run `npm run build` to create the static site in `dist/`. For a new Vercel project, import the repository with the root directory selected. The included configuration builds the frontend and publishes `dist/`. To update an existing deployment from the CLI, link to the existing project with `vercel link` before running `vercel --prod`.

The static deployment contains only the frontend. Shared storage requires a separately hosted PHP API and MySQL database.
