# RentalCar

RentalCar is a car rental web application where users can browse available cars, filter the catalog, view vehicle details, and submit rental requests.

**Live demo:** [rentalcar-swart.vercel.app](https://rentalcar-swart.vercel.app/)

## Features

- Browse the car catalog and load more results.
- Filter cars by brand, rental price, and mileage range.
- View detailed information and photos for each car.
- Submit a rental request with name, email, and a required comment.
- Validate the rental form with Formik and Yup.
- Fetch and cache catalog data with TanStack Query, including server-side prefetching and hydration.
- Optimize images with Next.js Image and WebP assets.

## Tech stack

- Next.js App Router and TypeScript
- React and CSS Modules
- TanStack Query
- Axios
- Formik and Yup

## Getting started

### Prerequisites

- Node.js and npm
- Git

### Install

```bash
git clone https://github.com/alexbublov/rentalcar.git
cd rentalcar
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app uses the GoIT RentalCar API; no local API setup or environment variables are required.

### Build and run for production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Author

**Oleksii Bublov**

## API

The application uses the [GoIT RentalCar API](https://car-rental-api.goit.study/api-docs/) to retrieve cars and filter options and to submit rental requests.
