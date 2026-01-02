# Personalized Treks Admin Dashboard - Architecture Documentation

## Overview
This is a **frontend-only** admin dashboard application built with React that displays trek booking requests and vendor dealing details using mock data. The application features a clean, professional UI with filtering, search, and detailed analytics capabilities.

## Tech Stack
- **Frontend Framework**: React 19
- **Routing**: React Router DOM v7
- **Styling**: Custom CSS + Tailwind CSS
- **UI Components**: Custom components + Shadcn UI library
- **Build Tool**: Create React App (CRA) with CRACO
- **Fonts**: Inter (Google Fonts)

## Project Structure

```
/app/frontend/src/
├── components/              # Reusable React components
│   ├── ui/                  # Shadcn UI components
│   ├── CopyButton.jsx       # Copy text to clipboard button
│   ├── StatusBadge.jsx      # Status indicator badge
│   ├── PassengerPopover.jsx # Passenger details popover
│   ├── ViewLogsModal.jsx    # Activity logs modal
│   ├── ViewLogsModal.css    # Modal styling
│   ├── InvoiceModal.jsx     # Invoice viewer modal
│   └── InvoiceModal.css     # Invoice modal styling
├── pages/                   # Main view components
│   ├── UserDetailsView.jsx  # User trek requests view
│   └── VendorDealingDetailsView.jsx # Vendor deals view
├── data/                    # Mock data
│   └── mockData.js          # Vendors, users, and deals data
├── utils/                   # Utility functions
│   └── logActions.js        # Log action configurations
├── styles/                  # Stylesheets
│   └── dashboard.css        # Main dashboard styles (651 lines)
├── hooks/                   # Custom React hooks
│   └── use-toast.js         # Toast notification hook
├── lib/                     # Libraries
│   └── utils.js             # Utility functions
├── App.js                   # Main application component
├── App.css                  # App-specific styles
├── index.js                 # React entry point
└── index.css                # Global styles
```

## Features

### 1. User Details View
- **Analytics Cards**: 
  - Total Requests
  - Assigned Requests
  - Deals Completed
  - Cancelled Requests
- **Filtering**: 
  - Status filter (All, Assigned, Deal Completed, Cancelled)
  - Date filter (All Time, Today, This Week, This Month)
  - Search by name, ID, phone, or email
- **Data Table**: Displays user trek requests with:
  - Submitted timestamp
  - User details (name, age, gender, ID)
  - Contact information (phone, email) with copy buttons
  - Trek details (from/to locations, state)
  - Preferred date
  - Status badge
  - View Logs action button
- **Activity Logs Modal**: Timeline view of all actions taken on a request

### 2. Vendor Dealing Details View
- **Analytics Cards**:
  - Total Revenue (₹)
  - Upcoming Treks
  - Ongoing Treks
  - Completed Treks
- **Filtering**:
  - Status filter (All, Upcoming, Ongoing, Completed)
  - Date filter for deal closed date
  - Search by trek ID, vendor, user details
- **Data Table**: Displays completed deals with:
  - Trek ID
  - Vendor details (name, ID, contact)
  - Submitter details
  - Deal type (New User / Existing User)
  - Corporate badge for business treks
  - Route (from/to), dates, duration
  - Passenger count with popover
  - Invoice amount
  - Trek status
  - View Invoice action button
- **Invoice Modal**: Full-screen invoice viewer

### 3. UI Components

#### StatusBadge
Displays color-coded status indicators:
- **Assigned**: Blue
- **Deal Completed**: Green
- **Cancelled**: Red
- **Upcoming**: Blue
- **Ongoing**: Orange
- **Completed**: Green

#### CopyButton
Small icon button that copies text to clipboard (phone numbers, emails)

#### ViewLogsModal
- Displays chronological activity timeline
- Color-coded action icons
- Vendor assignment information
- Automatic cancellation detection
- Responsive modal with overlay

#### InvoiceModal
- Full-screen invoice image viewer
- Clean modal interface
- Click-outside-to-close functionality

## Data Models

### Vendor
```javascript
{
  id: 'VEND01',
  name: 'Himalayan Escapes',
  location: 'Himachal Pradesh',
  contactPerson: 'Ravi Sharma',
  phone: '9876500001',
  email: 'ravi@himalayan.com'
}
```

### User Request
```javascript
{
  id: 1,
  userId: 'CUST001',
  name: 'Aanya Sharma',
  age: 28,
  gender: 'Female',
  phone: '9876543210',
  email: 'aanya.s@example.in',
  state: 'Delhi',
  from: 'Delhi',
  to: 'Shimla',
  preferredDate: '2026-02-10',
  status: 'Assigned',
  submittedAt: '2025-12-31T06:12:00Z',
  dealCompletedAt: null,
  logs: [
    {
      vendorId: 'VEND05',
      action: 'viewed',
      timestamp: '2025-12-31T06:12:00Z'
    }
  ]
}
```

### Vendor Deal
```javascript
{
  dealClosedDate: '2025-12-24T06:12:00Z',
  trekId: 'PTI240801',
  vendorName: 'Ganges Trekkers',
  vendorId: 'VEND02',
  vendorPhone: '9876500002',
  vendorEmail: 'sunita@ganges.com',
  userDetails: {
    name: 'Priya Patel',
    age: 45,
    gender: 'Female',
    userId: 'CUST003',
    phone: '9988776655',
    email: 'priya.p@example.com'
  },
  dealFor: {
    type: 'Existing User',
    details: null
  },
  from: 'Dehradun',
  to: 'Rishikesh',
  pickupLocation: 'Rishikesh Bus Stand',
  departureDate: '2026-01-27T00:00:00Z',
  duration: 5,
  passengers: 4,
  passengersDetails: [
    {
      name: 'Priya Patel',
      age: 45,
      gender: 'Female'
    }
  ],
  invoiceAmount: 55000,
  isCorporate: false,
  invoiceUrl: 'https://via.placeholder.com/800x1100.png?text=Invoice+PTI240801'
}
```

## Business Logic

### Auto-Cancellation
User requests are automatically marked as "Cancelled" if:
- Status is not "Deal Completed" AND
- Preferred date has passed

### Trek Status Calculation
Trek status is determined by comparing current date with departure and end dates:
- **Upcoming**: Departure date is in the future
- **Ongoing**: Current date is between departure and end date
- **Completed**: End date is in the past

### Date Filtering
All date filters work on:
- User Details View: `submittedAt` date
- Vendor Dealing Details View: `dealClosedDate` date

Options: All Time, Today, This Week, This Month

### Search Functionality
- **User Details**: Searches across name, user ID, phone, email
- **Vendor Dealing Details**: Searches across trek ID, vendor name, user name, user ID, phone, email

## Mock Data Summary

### Vendors: 13 total
- Located across Indian states (Himachal Pradesh, Uttarakhand, Karnataka, Maharashtra, Delhi, Kerala, Rajasthan, West Bengal, Telangana, Gujarat)

### User Requests: 14 total
- Status distribution varies
- Includes assigned, completed, and auto-cancelled requests
- Activity logs track vendor interactions

### Vendor Deals: 6 completed deals
- Total revenue: ₹5,08,000
- Mix of individual and corporate bookings
- Various trek durations (2-8 days)

## Styling Details

### Color Scheme
- **Primary**: #4f46e5 (Indigo)
- **Primary Hover**: #4338ca
- **Secondary**: #10b981 (Green)
- **Background**: #f3f4f6 (Light Gray)
- **Card Background**: #ffffff (White)
- **Text Primary**: #1f2937 (Dark Gray)
- **Text Secondary**: #6b7280 (Medium Gray)
- **Border**: #e5e7eb (Light Gray)
- **Danger**: #ef4444 (Red)
- **Warning**: #f59e0b (Orange)
- **Success**: #16a34a (Green)
- **Info**: #3b82f6 (Blue)

### Typography
- Font Family: Inter (Google Fonts)
- Weights: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)

### Responsive Design
- Max container width: 1600px
- Overflow scrolling for tables
- Mobile-friendly filters

## Future Backend Integration Plan

When ready to connect to a backend, you'll need to:

1. **Create API Endpoints**:
   - `GET /api/vendors` - Fetch all vendors
   - `GET /api/user-requests` - Fetch user trek requests
   - `GET /api/vendor-deals` - Fetch completed deals
   - `GET /api/logs/:requestId` - Fetch activity logs for a request
   - `POST /api/user-requests` - Create new request
   - `PATCH /api/user-requests/:id` - Update request status

2. **Replace Mock Data**:
   - Convert `mockData.js` to API service calls
   - Use React Query or SWR for data fetching
   - Implement loading and error states

3. **Add Real-time Updates**:
   - WebSocket connection for live updates
   - Auto-refresh on new requests/deals

4. **Authentication & Authorization**:
   - Add login/logout functionality
   - Role-based access control (Admin, Vendor, User)
   - JWT token management

5. **Database Schema** (MySQL):
```sql
-- Vendors table
CREATE TABLE vendors (
  id VARCHAR(10) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100) NOT NULL,
  contact_person VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(100)
);

-- User Requests table
CREATE TABLE user_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(10) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  age INT,
  gender ENUM('Male', 'Female', 'Other'),
  phone VARCHAR(20),
  email VARCHAR(100),
  state VARCHAR(100),
  from_location VARCHAR(100),
  to_location VARCHAR(100),
  preferred_date DATE,
  status ENUM('Assigned', 'Deal Completed', 'Cancelled'),
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deal_completed_at TIMESTAMP NULL,
  completed_by_vendor_id VARCHAR(10),
  FOREIGN KEY (completed_by_vendor_id) REFERENCES vendors(id)
);

-- Activity Logs table
CREATE TABLE activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  request_id INT NOT NULL,
  vendor_id VARCHAR(10),
  action VARCHAR(50),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (request_id) REFERENCES user_requests(id),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);

-- Vendor Deals table
CREATE TABLE vendor_deals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trek_id VARCHAR(20) UNIQUE NOT NULL,
  vendor_id VARCHAR(10) NOT NULL,
  user_id VARCHAR(10) NOT NULL,
  deal_for_type ENUM('New User', 'Existing User'),
  deal_for_details JSON,
  from_location VARCHAR(100),
  to_location VARCHAR(100),
  pickup_location VARCHAR(200),
  departure_date DATE,
  duration INT,
  passengers INT,
  passengers_details JSON,
  invoice_amount DECIMAL(10, 2),
  is_corporate BOOLEAN DEFAULT FALSE,
  entity_details JSON,
  invoice_url VARCHAR(500),
  deal_closed_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  FOREIGN KEY (user_id) REFERENCES user_requests(user_id)
);
```

## Development Commands

```bash
# Start development server (already running)
yarn start

# Build for production
yarn build

# Run linter
yarn lint

# Check for errors without auto-fix
eslint src/
```

## Notes

- All data is currently MOCKED and stored in `/app/frontend/src/data/mockData.js`
- The application is fully functional as a frontend-only demonstration
- No backend server is required to run the application
- Invoice URLs currently point to placeholder images
- Date calculations use Indian timezone (en-IN)
- All currency is displayed in Indian Rupees (₹)

## Component Dependencies

```
App.js
├── UserDetailsView
│   ├── StatusBadge
│   ├── CopyButton
│   └── ViewLogsModal
└── VendorDealingDetailsView
    ├── StatusBadge
    ├── CopyButton
    ├── PassengerPopover
    └── InvoiceModal
```

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

**Created**: January 2, 2026
**Version**: 1.0.0
**Status**: Frontend-Only (No Backend Integration)
