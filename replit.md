# MindMate - Mental Health Chatbot

## Overview

MindMate is a modern, React-based mental health chatbot application designed to provide a safe, supportive space for users to engage with mental health resources. The application features a conversational chat interface, mood tracking capabilities, and curated mental health resources. Built with a focus on user experience and accessibility, the application currently operates in mock mode without backend integration, making it ideal for development and demonstration purposes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React 18 + TypeScript stack with Vite as the build tool. The architecture follows a component-based design pattern with clear separation of concerns:

- **Routing**: Implements client-side routing using Wouter, a lightweight alternative to React Router
- **State Management**: Uses React hooks with localStorage for data persistence, avoiding complex state management libraries
- **UI Components**: Built on shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with a custom design system featuring calming teal colors and dark mode support

### Component Structure
The application is organized into logical component hierarchies:
- **Layout Components**: Navbar for navigation with mobile responsiveness
- **Feature Components**: ChatWindow, MoodTracker, ResourceCard for core functionality
- **UI Components**: Reusable components from shadcn/ui for consistent design
- **Pages**: Route-based page components for different application sections

### Data Management
- **Local Storage**: Used for persisting user preferences (dark mode) and mood tracking data
- **Mock Services**: Chat functionality uses mock responses with random supportive messages
- **Crisis Detection**: Keyword-based system for identifying crisis situations and displaying safety resources

### Design System
- **Color Scheme**: Calming teal (#0ea5a4) primary with neutral backgrounds
- **Typography**: Clean, hierarchical typography with generous whitespace
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: ARIA labels, keyboard navigation, and focus management
- **Dark Mode**: System-wide dark mode with user preference persistence

### Safety Features
The application includes built-in safety mechanisms:
- Crisis keyword detection triggers safety modal with hotline information
- Resource page prominently displays crisis support contacts
- Integrated breathing exercise modal for immediate stress relief

## External Dependencies

### Core Framework
- **React 18**: Frontend framework with TypeScript support
- **Vite**: Build tool and development server
- **Wouter**: Lightweight client-side routing

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI component primitives for accessibility
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Data and State
- **@tanstack/react-query**: Server state management (configured but not actively used in mock mode)
- **React Hook Form**: Form handling with validation support
- **date-fns**: Date manipulation and formatting utilities

### Database Integration (Ready for Future Use)
- **Drizzle ORM**: Type-safe database ORM configured for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL database driver
- **Drizzle Kit**: Database migration and schema management tools

### Development Tools
- **TypeScript**: Static type checking
- **ESBuild**: JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

The application is structured to easily transition from mock mode to full backend integration, with database schemas and API infrastructure already configured but not yet implemented.