
# Lab 2

Build a **Tasks API** with:
- CRUD operations
- Fields: `id`, `title`, `completed`, `priority` (low/medium/high)
- Filter by completion: `GET /tasks?completed=true`
- Filter by priority: `GET /tasks?priority=high`
- Validation for all inputs
- Authentication middleware
- Proper error handling

**Bonus challenges:**
- Add pagination: `GET /tasks?page=2&limit=10`
- Add sorting: `GET /tasks?sort=priority&order=desc`
- Add due dates and filter overdue tasks
- Use Sqlite database instead of in-memory array
