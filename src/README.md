# International Payments Portal - Client

Professional React-based frontend for the International Payment Portal with customer and employee interfaces.

## Features

### Customer Portal
- ✅ Secure registration with input validation
- ✅ Login with username, account number, and password
- ✅ Create international payments with SWIFT integration
- ✅ View transaction history
- ✅ Real-time status updates
- ✅ Professional dashboard UI

### Employee Portal
- ✅ Secure employee login
- ✅ View pending transactions
- ✅ Verify customer transactions
- ✅ Batch submit to SWIFT
- ✅ Transaction management dashboard

### Security Features
- ✅ Client-side input validation with RegEx
- ✅ XSS protection via React's built-in sanitization
- ✅ Clickjacking protection (Content Security Policy)
- ✅ Secure token-based authentication
- ✅ Protected routes
- ✅ Automatic token expiration handling

---

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Running backend server (see server/README.md)

### 1. Install Dependencies
```bash
cd client
npm install
```

### 2. Configure Environment
Create a `.env` file in the client directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_USE_HTTPS=false
```

For production with HTTPS:
```env
REACT_APP_API_URL=https://localhost:5000/api
REACT_APP_USE_HTTPS=true
```

### 3. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

---

## User Guide

### For Customers

#### 1. **Register**
- Go to `/register`
- Fill in all required fields:
  - Full Name
  - South African ID Number (13 digits)
  - Account Number (10-12 digits)
  - Username (3-20 alphanumeric characters)
  - Password (min 8 chars with uppercase, lowercase, number, special char)
- Click "Register"

#### 2. **Login**
- Go to `/login`
- Enter username, account number, and password
- Click "Login"

#### 3. **Create Payment**
- Click "+ New Payment" button
- Fill in payment details:
  - Amount (positive decimal)
  - Currency (USD, EUR, GBP, ZAR, JPY, AUD)
  - Payee Name
  - Payee Account Number (10-12 digits)
  - SWIFT Code (8 or 11 characters)
- Click "💳 Pay Now"

#### 4. **View Transactions**
- All your transactions are displayed in the dashboard
- Status indicators:
  - **Pending**: Awaiting employee verification
  - **Verified**: Approved by employee
  - **Submitted to SWIFT**: Sent to SWIFT network

### For Employees

#### 1. **Login**
- Go to `/employee-login`
- Use your employee credentials:
  - Default: username: `bankemployee`, password: `Employee@123`
- Click "Login to Portal"

#### 2. **Verify Transactions**
- View all pending transactions in the dashboard
- Review customer details, payee information, and SWIFT code
- Click "Verify" button to approve each transaction

#### 3. **Submit to SWIFT**
- Verified transactions appear in the "Verified Transactions" section
- Select transactions using checkboxes
- Click "Submit to SWIFT" to send them to the SWIFT network
- Transactions are then removed from your pending list

---

## Project Structure

```
client/
├── public/
│   └── index.html              # HTML template with CSP headers
├── src/
│   ├── components/
│   │   └── Navbar.js           # Navigation bar component
│   ├── context/
│   │   └── AuthContext.js      # Authentication context
│   ├── pages/
│   │   ├── Home.js             # Landing page
│   │   ├── Register.js         # Customer registration
│   │   ├── Login.js            # Customer login
│   │   ├── EmployeeLogin.js    # Employee login
│   │   ├── CustomerDashboard.js # Customer portal
│   │   └── EmployeeDashboard.js # Employee portal
│   ├── services/
│   │   └── api.js              # API service layer
│   ├── App.js                  # Main app component with routing
│   ├── App.css                 # Application styles
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── .env                        # Environment variables
├── package.json                # Dependencies
└── README.md                   # This file
```

---

## Security Implementation

### 1. **Input Validation**
All inputs are validated with RegEx patterns:
```javascript
// Example: Password validation
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/
```

### 2. **XSS Protection**
- React automatically escapes JSX content
- Content Security Policy in `index.html`
- No `dangerouslySetInnerHTML` usage

### 3. **Clickjacking Protection**
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; frame-ancestors 'none';">
```

### 4. **Session Management**
- JWT tokens stored in localStorage
- Automatic logout on token expiration
- Token included in all API requests

### 5. **Protected Routes**
```javascript
<ProtectedRoute requireRole="customer">
  <CustomerDashboard />
</ProtectedRoute>
```

---

## Testing the Application

### Test Customer Flow:
1. Register a new customer account
2. Login with credentials
3. Create a payment transaction
4. View it in the transactions table (status: pending)

### Test Employee Flow:
1. Login as employee (bankemployee / Employee@123)
2. See the customer's transaction in pending list
3. Click "Verify" to approve it
4. Select the verified transaction
5. Click "Submit to SWIFT"

---

## Recording Demo Video

Use OBS Studio or similar to record:

1. **Customer Registration & Login**
   - Show registration form
   - Demonstrate input validation
   - Login successfully

2. **Create Payment**
   - Fill payment form
   - Show validation errors if invalid
   - Submit successful payment

3. **Employee Verification**
   - Login as employee
   - Verify transaction
   - Submit to SWIFT

4. **Security Features**
   - Show HTTPS in browser
   - Demonstrate protected routes (try accessing dashboard without login)
   - Show token-based auth in Network tab

---

## Troubleshooting

### Issue: Cannot connect to server
**Solution**: Make sure the backend server is running on port 5000

### Issue: Token expired error
**Solution**: Login again. Tokens expire after 1 hour

### Issue: CORS errors
**Solution**: Check that `CLIENT_URL` in server `.env` matches your client URL

### Issue: Styles not loading
**Solution**: Clear browser cache and restart development server

---

## Production Deployment

### Build the app:
```bash
npm run build
```

### Deploy to hosting service:
- **Firebase Hosting**: `firebase deploy`
- **Netlify**: Connect GitHub repo
- **Vercel**: `vercel deploy`

### Important for production:
1. Use HTTPS for all communications
2. Update `REACT_APP_API_URL` to production API URL
3. Enable all security headers
4. Use environment-specific configurations

---

## Technologies Used

- **React 18** - Frontend framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **Context API** - State management

---

## License

This is a student project for APDS7311 - Application Development Security