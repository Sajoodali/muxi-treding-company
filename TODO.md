t i# Pagination Implementation TODO

## Status: [In Progress]

### Logical Steps from Approved Plan:

- [ ] **Step 1: Update API Endpoints for Server-Side Pagination**
  - Edit `src/app/api/categories/route.js`: Add GET pagination with page/limit/search/includeInactive
  - Edit `src/app/api/items/route.js`: Add GET pagination with page/limit/search (populate category)

- [x] **Step 2: Enhance DataTable Component** ✅
  - Edit `src/components/common/DataTable.js`: Add pagination prop

- [x] **Step 3: Create Pagination UI Component** ✅
  - Create `src/components/common/Pagination.js`

- [ ] **Step 4: Update Admin Categories Page**
  - Edit `src/app/admin/categories/page.js`: Add pagination state, update fetch, add Pagination component

- [ ] **Step 5: Update Admin Items Page**
  - Edit `src/app/admin/items/page.js`: Add pagination state, update fetch, add Pagination component

- [ ] **Step 6: Test & Verify**
  - Run `npm run dev`
  - Test categories/items pages: pagination, search reset, edge cases (page 1 only, empty results)
  - Backend: Test APIs with ?page=2&limit=12

**Next Step: Starting with API endpoints...**

