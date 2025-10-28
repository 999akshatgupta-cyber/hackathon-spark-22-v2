# 🧪 Hackathon Dashboard - Complete Testing Guide

## ✅ System Status

**Both servers are now running:**
- ✅ **Backend**: http://localhost:5000 (In-memory mode)
- ✅ **Frontend**: http://localhost:8080 (Vite dev server)
- ✅ **Browser Preview**: http://127.0.0.1:62278

## 🚀 Quick Start Testing

### 1. Access the Application
**Primary URL**: http://localhost:8080
**Browser Preview**: http://127.0.0.1:62278

### 2. Test Credentials
```
Organizer Account:
Email: organizer@test.com
Password: organizer123

Participant Account:
Email: participant@test.com
Password: participant123
```

## 📋 Complete Test Checklist

### ✅ Authentication Tests

#### Test 1: Sign Up (New User)
1. Go to http://localhost:8080
2. Click "Sign Up" tab
3. Enter:
   - Email: `test@example.com`
   - Password: `test123456` (min 6 chars)
4. Click "Create Account"
5. **Expected**: Success message + redirect to dashboard

#### Test 2: Sign In (Existing User)
1. Go to http://localhost:8080
2. Click "Sign In" tab
3. Enter organizer credentials
4. Click "Sign In"
5. **Expected**: Success message + redirect to dashboard

#### Test 3: Invalid Credentials
1. Try signing in with wrong password
2. **Expected**: Error message displayed

### ✅ Dashboard Tests

#### Test 4: View Leaderboard
1. Sign in successfully
2. Navigate to Dashboard
3. **Expected**: See 5 teams sorted by score:
   - Web Warriors (100 points)
   - AI Avengers (95 points)
   - Design Dreamers (92 points)
   - Code Craze (88 points)
   - ML Minds (85 points)

#### Test 5: Real-time Updates
1. Stay on dashboard for 10 seconds
2. **Expected**: Data refreshes every 5 seconds (check console)

#### Test 6: Team Details
1. View each team card
2. **Expected**: Shows name, domain badge, score, members

### ✅ Teams Page Tests

#### Test 7: View All Teams
1. Click "Teams" in navigation
2. **Expected**: Grid layout with all 5 teams

#### Test 8: Filter by Domain
1. Click "Web" filter
2. **Expected**: Shows only Web Warriors and Code Craze
3. Click "ML" filter
4. **Expected**: Shows only ML Minds and AI Avengers
5. Click "Design" filter
6. **Expected**: Shows only Design Dreamers
7. Click "All" filter
8. **Expected**: Shows all teams again

### ✅ Announcements Tests

#### Test 9: View Announcements
1. Click "Announcements" in navigation
2. **Expected**: See "Welcome to Hackathon 2025!" announcement
3. Check timestamp is displayed

#### Test 10: Create Announcement (Organizer Only)
1. Sign in as organizer
2. Go to Announcements
3. Click "New Announcement" (if available)
4. Enter title and content
5. Click "Post"
6. **Expected**: New announcement appears at top

### ✅ Rules Tests

#### Test 11: View Rules
1. Click "Rules" in navigation
2. **Expected**: See 3 rules:
   - No hardcoded solutions
   - Submissions must be original
   - Respect the deadline

### ✅ Admin Tests (Organizer Only)

#### Test 12: Access Admin Panel
1. Sign in as organizer
2. Click "Admin" in navigation
3. **Expected**: Admin dashboard loads

#### Test 13: Update Team Score
1. In Admin panel, find team
2. Update score value
3. Click "Update Score"
4. **Expected**: Score updates + success message
5. Go to Dashboard
6. **Expected**: Leaderboard reflects new score

### ✅ Navigation Tests

#### Test 14: Navigation Bar
1. Test all navigation links:
   - Dashboard
   - Teams
   - Announcements
   - Rules
   - Admin (organizer only)
2. **Expected**: All pages load correctly

#### Test 15: Logout
1. Click user menu/logout button
2. **Expected**: Redirect to auth page
3. Try accessing dashboard
4. **Expected**: Redirect back to auth

### ✅ Responsive Design Tests

#### Test 16: Mobile View
1. Resize browser to mobile width (< 768px)
2. **Expected**: 
   - Single column layout
   - Hamburger menu (if implemented)
   - Cards stack vertically

#### Test 17: Tablet View
1. Resize to tablet width (768px - 1024px)
2. **Expected**: 2-column grid layout

#### Test 18: Desktop View
1. Resize to desktop width (> 1024px)
2. **Expected**: 3-column grid layout

## 🔧 API Testing (Backend)

### Test 19: Health Check
```bash
curl http://localhost:5000/health
```
**Expected**: `{"status":"OK","message":"...","storage":"in-memory"}`

### Test 20: Get Teams
```bash
curl http://localhost:5000/teams
```
**Expected**: JSON array of 5 teams

### Test 21: Get Teams by Domain
```bash
curl "http://localhost:5000/teams?domain=Web"
```
**Expected**: JSON array of Web teams only

### Test 22: Sign In API
```bash
curl -X POST http://localhost:5000/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"organizer@test.com","password":"organizer123"}'
```
**Expected**: `{"token":"...","email":"...","role":"organizer"}`

### Test 23: Get Announcements
```bash
curl http://localhost:5000/announcements
```
**Expected**: JSON array of announcements

### Test 24: Get Rules
```bash
curl http://localhost:5000/rules
```
**Expected**: JSON array of 3 rules

## 🐛 Common Issues & Solutions

### Issue 1: "Cannot connect to backend"
**Solution**: 
- Check backend is running: `curl http://localhost:5000/health`
- Restart backend: `cd backend && node server.js`

### Issue 2: "CORS error"
**Solution**: Backend CORS is configured for ports 5173 and 8080. If using different port, update `backend/server.js`

### Issue 3: "Authentication not working"
**Solution**:
- Clear localStorage: Open DevTools > Application > Local Storage > Clear
- Try signing up with new email

### Issue 4: "Teams not showing"
**Solution**:
- Backend should auto-seed data on startup
- Check console for errors
- Verify backend is in fallback mode

### Issue 5: "Port already in use"
**Solution**:
```bash
# Kill all node processes
Stop-Process -Name node -Force
# Restart servers
```

## 📊 Expected Data

### Sample Teams
1. **Web Warriors** - Web domain, 100 points, 2 members
2. **AI Avengers** - ML domain, 95 points, 2 members
3. **Design Dreamers** - Design domain, 92 points, 2 members
4. **Code Craze** - Web domain, 88 points, 2 members
5. **ML Minds** - ML domain, 85 points, 2 members

### Sample Users
- **Organizer**: organizer@test.com / organizer123
- **Participant**: participant@test.com / participant123

### Sample Rules
1. No hardcoded solutions
2. Submissions must be original
3. Respect the deadline

### Sample Announcement
- Title: "Welcome to Hackathon 2025!"
- Content: "We are excited to have you all here..."

## 🎯 Success Criteria

### All tests pass if:
- ✅ Can sign up and sign in
- ✅ Dashboard shows 5 teams sorted by score
- ✅ Teams page shows all teams with filtering
- ✅ Announcements page displays content
- ✅ Rules page shows 3 rules
- ✅ Admin panel accessible for organizers
- ✅ Navigation works between all pages
- ✅ Logout redirects to auth page
- ✅ Responsive design works on all screen sizes
- ✅ API endpoints return correct data
- ✅ No console errors (except MongoDB connection warning)

## 🔍 Browser DevTools Checklist

### Console Tab
- No red errors (MongoDB warning is OK)
- API calls show 200 status codes
- Token stored in localStorage

### Network Tab
- API calls to http://localhost:5000
- CORS headers present
- Responses are JSON

### Application Tab
- localStorage has `authToken` and `userRole`
- Cookies (if any) are set correctly

## 📝 Test Results Template

```
Test Date: ___________
Tester: ___________

Authentication:
[ ] Sign Up - Pass/Fail
[ ] Sign In - Pass/Fail
[ ] Invalid Credentials - Pass/Fail

Dashboard:
[ ] View Leaderboard - Pass/Fail
[ ] Real-time Updates - Pass/Fail
[ ] Team Details - Pass/Fail

Teams:
[ ] View All Teams - Pass/Fail
[ ] Filter by Domain - Pass/Fail

Announcements:
[ ] View Announcements - Pass/Fail
[ ] Create Announcement - Pass/Fail

Rules:
[ ] View Rules - Pass/Fail

Admin:
[ ] Access Admin Panel - Pass/Fail
[ ] Update Team Score - Pass/Fail

Navigation:
[ ] All Links Work - Pass/Fail
[ ] Logout Works - Pass/Fail

Responsive:
[ ] Mobile View - Pass/Fail
[ ] Tablet View - Pass/Fail
[ ] Desktop View - Pass/Fail

API:
[ ] Health Check - Pass/Fail
[ ] Get Teams - Pass/Fail
[ ] Authentication - Pass/Fail

Overall Status: Pass/Fail
Notes: ___________
```

## 🚀 Ready to Test!

Your application is now fully functional and ready for comprehensive testing. Start with the Quick Start section and work through each test systematically.

**Good luck with your testing!** 🎉
