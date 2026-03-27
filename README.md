# MyPokemonApp

A small Angular SPA built with PokéAPI that displays a scrollable list of Pokémon, a details page, and a random Pokémon screen.


## Features

- Scrollable Pokémon list with name and image
- Pokémon details page
- Random Pokémon screen
- Responsive layout
- Basic unit tests

## Tech Stack

- Angular 21
- TypeScript
- RxJS
- PrimeNG
- PokéAPI
- Vitest

## Routes

- `/pokemon` → Pokémon list
- `/pokemon/:id` → Pokémon details
- `/random` → Random Pokémon

## Architecture Note

The application is structured around a clear separation of concerns:

- **Components** are responsible for UI and user interaction
- **Services** handle API communication and state management
- **Models** separate raw API responses from UI-friendly data structures

A lightweight store service is used to keep list-related state outside of the components and keep presentation logic simple. A change in the route does not trigger an HTTP request.


## Possible Improvements

- Better error handling
- Caching Pokémon details
- Infinite scrolling
- Expanded test coverage
- Accessibility improvements

## Installation

```bash
git clone https://github.com/Yassir10/my-pokemon-app.git
cd my-pokemon-app
npm install



This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.4.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.


## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
