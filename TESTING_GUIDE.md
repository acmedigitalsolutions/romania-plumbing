# 🚀 Testing Checklist - Dynamic API System

## Pre-Flight Checks ✅

### Backend Requirements
- [ ] Backend running on `http://localhost:5000`
- [ ] MongoDB database connected
- [ ] Business endpoint available: `GET /api/business/:slug`

### Frontend Build
- [ ] No TypeScript errors: ✅ **CONFIRMED**
- [ ] All imports updated: ✅ **13 files**
- [ ] Context provider wrapping app: ✅ **main.tsx**

---

## Step-by-Step Testing

### 1️⃣ Create Test Business in MongoDB
```javascript
db.businesses.insertOne({
  slug: "test-plumbing",
  name: "Test Plumbing Co",
  shortName: "Test",
  phone: "+1234567890",
  phoneRaw: "1234567890",
  whatsapp: "+1234567890",
  email: "test@plumbing.com",
  city: "Test City",
  state: "Test State",
  address: "123 Test St",
  heroTitle: "Best Test Plumbing",
  tagline: "We fix it right",
  tagline2: "Same day service",
  yearFounded: 2020,
  services: ["Service 1", "Service 2"],
  serviceAreas: ["Area 1", "Area 2"],
  certifications: "Licensed",
  isActive: true
})
```

### 2️⃣ Test URL Access
```
http://localhost:5173/test-plumbing
```

### 3️⃣ Verify Behavior

#### Expected Behavior ✓
- [ ] Page shows loading spinner initially
- [ ] Spinner disappears when data loads
- [ ] Business name displays correctly
- [ ] Phone number displays as link
- [ ] WhatsApp link works
- [ ] Document title updates to business name
- [ ] Navbar shows business name
- [ ] Footer shows business info
- [ ] All pages (Home, About, Services, etc.) load dynamically

#### API Call Verification
```
Check Network tab in DevTools:
GET http://localhost:5000/api/business/test-plumbing
Response Status: 200 ✓
```

### 4️⃣ Test Error Scenarios

#### Test 404 - Non-existent slug
```
http://localhost:5173/nonexistent-business
Expected: Loading state, then possibly error message
```

#### Test No Backend
```
Stop backend server, then refresh page
Expected: Loading persists or error message
```

### 5️⃣ Test Multiple Businesses
```javascript
// Add another business
db.businesses.insertOne({
  slug: "another-business",
  name: "Another Plumbing",
  // ... other fields
})
```

```
Visit: http://localhost:5173/another-business
Expected: Site completely changes to new business data
```

---

## 🔍 Debugging Tips

### Check Context is Working
```javascript
// In browser DevTools console
const context = React.useContext(BusinessContext);
console.log(context);  // Should show { business, loading, error }
```

### Monitor API Calls
1. Open DevTools → Network tab
2. Reload page
3. Look for request to: `http://localhost:5000/api/business/[slug]`
4. Verify response has `{ success: true, data: { ... } }`

### Check Component State
```javascript
// Add to any component temporarily
const { business, loading, error } = useBusiness();
console.log("Business:", business);
console.log("Loading:", loading);
console.log("Error:", error);
```

---

## 📊 Success Criteria

| Requirement | Status |
|---|---|
| Business data loads from API | ⏳ Test |
| Slug extracted from URL | ⏳ Test |
| All components use context | ✅ Done |
| TypeScript errors fixed | ✅ Done |
| Loading states implemented | ✅ Done |
| Document title updates | ✅ Done |
| No static data used | ✅ Done |

---

## 🎯 Final Verification

After successful testing:
- [ ] Screenshot showing dynamic business data
- [ ] Verify all pages work (Home, About, Services, Contact, etc.)
- [ ] Test navigation between different business slugs
- [ ] Confirm responsive design still works
- [ ] Check mobile view works correctly

---

## 📝 Notes

- Static file `src/data/business.ts` can now be **safely deleted** (kept for reference)
- Backend API contract is locked - ensure no schema changes
- Business slug must match exactly in URL and database
- All optional fields default gracefully

---

**Status: READY FOR TESTING** 🟢

Start with the Pre-Flight Checks, then follow Step-by-Step Testing.
