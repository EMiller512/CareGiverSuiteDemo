# CareGiver Suite Demo

A full-stack family caregiver monitoring application with real-time health tracking and intuitive dashboard interface.

## Project Structure

```
CareGiverSuiteDemo/
├── frontend/          # React + Vite frontend application
├── backend/           # Python Flask API backend
└── README.md          # This file
```

## Features

### Frontend
- **Real-time Dashboard**: Monitor vitals, activity, sleep, medication, and mood
- **Customizable Tiles**: Drag-and-drop tile rearrangement with smooth animations
- **Mobile-Optimized**: Touch-friendly interface with responsive design
- **Visual Feedback**: Color-coded status indicators and interactive gauges
- **Role-Based Views**: Separate interfaces for caregivers, parents, and Apple Watch demo

### Backend
- **RESTful API**: Flask-based API for health data management
- **SQLite Database**: Lightweight data storage
- **Apple Watch Integration**: Simulated Apple Watch data population
- **Real-time Updates**: Support for live data streaming

## Getting Started

### Prerequisites
- **Frontend**: Node.js 18+ and pnpm
- **Backend**: Python 3.8+ and pip

### Frontend Setup

```bash
cd frontend
pnpm install
pnpm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python src/app.py
```

The backend API will be available at `http://localhost:5000`

## Development

### Frontend Development
- Built with React 18 and Vite
- UI components from shadcn/ui
- Icons from Lucide React
- Styling with Tailwind CSS

### Backend Development
- Flask web framework
- SQLite database
- CORS enabled for local development

## Recent Updates

- ✅ Implemented mobile drag-and-drop for tile rearrangement
- ✅ Added overlap-based drop detection with visual feedback
- ✅ Fixed mood gauge emoji positioning across different contexts
- ✅ Improved mobile scrolling and touch interactions
- ✅ Enhanced accessibility and WCAG compliance

## License

This is a demonstration project.

## Contact

For questions or feedback, please contact the development team.

