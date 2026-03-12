# User-Identity-Verification

## How to Run
npm install --legacy-peer-deps
ng serve


## Overview
This project implements a reactive username availability checker built with Angular v17 using modern Angular standards such as Standalone Components and Signals.

The application simulates a backend API to validate username uniqueness while demonstrating reactive programming principles using RxJS.

takenUsernames = ['admin', 'john', 'test']

## Key Features
- Reactive Forms for handling user input
- Debounced API simulation to minimize unnecessary requests
- Real-time UI feedback: Idle, Checking, Available, Taken
- RxJS operators such as debounceTime, switchMap, and distinctUntilChanged
- Mock backend implemented using RxJS delay()
- Angular Signals for reactive UI state management

### Reactive Approach
The username input stream is processed using RxJS operators to efficiently handle asynchronous validation while preventing race conditions.

### Debouncing
DebounceTime ensures API calls are minimized while the user is typing.

### switchMap
switchMap cancels previous API requests when a new value is entered, ensuring only the latest request is processed.

### State Management
Angular Signals are used for lightweight and efficient UI state management.

### Error Handling
Errors from the simulated backend are handled using catchError to ensure UI stability.
