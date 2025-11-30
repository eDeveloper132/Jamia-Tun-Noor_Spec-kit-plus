---

description: "Actionable, dependency-ordered task list for Jamia University Management System"
---

# Tasks: Jamia University Management System

**Input**: Design documents from `specs/001-jamia-university-setup/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize backend Node.js project in `backend/`
- [ ] T002 Install Next.js and React dependencies for frontend in `frontend/`
- [ ] T003 [P] Configure ESLint and Prettier for consistent code style in `backend/` and `frontend/`
- [ ] T004 [P] Setup Jest and React Testing Library for testing in `frontend/`
- [ ] T005 [P] Setup environment configuration management for `backend/` and `frontend/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Implement MongoDB connection and configuration in `backend/src/config/db.js`
- [ ] T007 Implement user authentication and JWT token generation in `backend/src/services/auth.js`
- [ ] T008 [P] Define Mongoose schemas for User and Role entities in `backend/src/models/User.js`, `backend/src/models/Role.js`
- [ ] T009 Create base API routing and middleware structure in `backend/src/app.js`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Administrator Portal (Priority: P1) 🎯 MVP

**Goal**: Administrator can manage users, departments, and courses.

**Independent Test**: The administrator can log in, create a new department, add a professor to it, and create a new course taught by that professor.

### Implementation for User Story 1

- [ ] T010 [P] [US1] Define Mongoose schemas for Department and Course entities in `backend/src/models/Department.js`, `backend/src/models/Course.js`
- [ ] T011 [P] [US1] Create API endpoints for CRUD operations on Users (`/users`), Departments (`/departments`), and Courses (`/courses`) in `backend/src/api/`
- [ ] T012 [P] [US1] Implement service logic for User management (create, read, update, delete, role assignment) in `backend/src/services/UserService.js`
- [ ] T013 [P] [US1] Implement service logic for Department management in `backend/src/services/DepartmentService.js`
- [ ] T014 [P] [US1] Implement service logic for Course management (create, read, update, delete, assign to department/teacher) in `backend/src/services/CourseService.js`
- [ ] T015 [P] [US1] Implement role-based access control middleware for Administrator routes in `backend/src/middleware/authMiddleware.js`
- [ ] T016 [P] [US1] Develop Administrator dashboard UI for User management in `frontend/src/pages/admin/users/`
- [ ] T017 [P] [US1] Develop Administrator dashboard UI for Department management in `frontend/src/pages/admin/departments/`
- [ ] T018 [P] [US1] Develop Administrator dashboard UI for Course management in `frontend/src/pages/admin/courses/`
- [ ] T019 [P] [US1] Implement Administrator login/logout functionality in `frontend/src/pages/login.js`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Teacher's Dashboard (Priority: P2)

**Goal**: Teacher can manage their courses, upload educational materials, and grade students.

**Independent Test**: A teacher can log in, view their assigned courses, upload a PDF to a course, and enter a grade for an enrolled student.

### Implementation for User Story 2

- [ ] T020 [P] [US2] Define Mongoose schemas for Enrollment and CourseMaterial entities in `backend/src/models/Enrollment.js`, `backend/src/models/CourseMaterial.js`
- [ ] T021 [P] [US2] Create API endpoints for managing course materials (`/coursematerials`) and grades (`/grades`) in `backend/src/api/`
- [ ] T022 [P] [US2] Implement service logic for Course Material management (upload, view, delete) in `backend/src/services/CourseMaterialService.js`
- [ ] T023 [P] [US2] Implement service logic for Grade management (assign, update) in `backend/src/services/GradeService.js`
- [ ] T024 [P] [US2] Implement service logic for Enrollment (view students in course) in `backend/src/services/EnrollmentService.js`
- [ ] T025 [P] [US2] Develop Teacher dashboard UI to view assigned courses in `frontend/src/pages/teacher/dashboard.js`
- [ ] T026 [P] [US2] Develop Teacher UI for Course Material management (upload/view) in `frontend/src/pages/teacher/courses/[id]/materials.js`
- [ ] T027 [P] [US2] Develop Teacher UI for Grade entry and updates in `frontend/src/pages/teacher/courses/[id]/grades.js`
- [ ] T028 [P] [US2] Implement Teacher login/logout functionality in `frontend/src/pages/login.js`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Student's Portal (Priority: P3)

**Goal**: Student can enroll in courses, access course materials, and view their grades.

**Independent Test**: A student can log in, browse available courses, enroll in one, view the course materials, and check their grades.

### Implementation for User Story 3

- [ ] T029 [P] [US3] Create API endpoint for course enrollment (`/enrollments`) in `backend/src/api/`
- [ ] T030 [P] [US3] Implement service logic for course enrollment in `backend/src/services/EnrollmentService.js`
- [ ] T031 [P] [US3] Develop Student dashboard UI to view enrolled courses in `frontend/src/pages/student/dashboard.js`
- [ ] T032 [P] [US3] Develop Student UI for browsing course catalog and enrolling in courses in `frontend/src/pages/student/courses/catalog.js`
- [ ] T033 [P] [US3] Develop Student UI for viewing course materials in `frontend/src/pages/student/courses/[id]/materials.js`
- [ ] T034 [P] [US3] Develop Student UI for viewing grades in `frontend/src/pages/student/grades.js`
- [ ] T035 [P] [US3] Implement Student login/logout functionality in `frontend/src/pages/login.js`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T036 [P] Implement robust error handling and logging across backend API
- [ ] T037 [P] Enhance UI/UX for a consistent and intuitive user experience across all portals.
- [ ] T038 [P] Implement comprehensive unit and integration tests for backend services.
- [ ] T039 [P] Implement comprehensive unit and integration tests for frontend components and pages.
- [ ] T040 Review and optimize database queries and indexes for performance.
- [ ] T041 Security hardening: input validation, sanitization, and protection against common web vulnerabilities.
- [ ] T042 Update `quickstart.md` with complete setup instructions after all features are implemented.
- [ ] T043 Update `research.md` with findings for Performance Goals, Constraints, and Scale/Scope.

---

## Dependencies & Execution Order

### Phase Dependencies

-   **Setup (Phase 1)**: No dependencies - can start immediately
-   **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
-   **User Stories (Phase 3+)**: All depend on Foundational phase completion
    -   User stories can then proceed in parallel (if staffed)
    -   Or sequentially in priority order (P1 → P2 → P3)
-   **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

-   **User Story 1 (P1 - Administrator Portal)**: Can start after Foundational (Phase 2) - No dependencies on other stories
-   **User Story 2 (P2 - Teacher's Dashboard)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
-   **User Story 3 (P3 - Student's Portal)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

-   Models before services
-   Services before API endpoints
-   API endpoints before UI development
-   Core implementation before integration
-   Story complete before moving to next priority

### Parallel Opportunities

-   All Setup tasks marked [P] can run in parallel
-   All Foundational tasks marked [P] can run in parallel (within Phase 2)
-   Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
-   All tests for a user story marked [P] can run in parallel
-   Models within a story marked [P] can run in parallel
-   Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Models can be created in parallel:
Task: "T010 [P] [US1] Define Mongoose schemas for Department and Course entities in `backend/src/models/Department.js`, `backend/src/models/Course.js`"

# Service logics can be implemented in parallel:
Task: "T012 [P] [US1] Implement service logic for User management (create, read, update, delete, role assignment) in `backend/src/services/UserService.js`"
Task: "T013 [P] [US1] Implement service logic for Department management in `backend/src/services/DepartmentService.js`"
Task: "T014 [P] [US1] Implement service logic for Course management (create, read, update, delete, assign to department/teacher) in `backend/src/services/CourseService.js`"

# UI development for different admin sections can happen in parallel:
Task: "T016 [P] [US1] Develop Administrator dashboard UI for User management in `frontend/src/pages/admin/users/`"
Task: "T017 [P] [US1] Develop Administrator dashboard UI for Department management in `frontend/src/pages/admin/departments/`"
Task: "T018 [P] [US1] Develop Administrator dashboard UI for Course management in `frontend/src/pages/admin/courses/`"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3.  Complete Phase 3: User Story 1
4.  **STOP and VALIDATE**: Test User Story 1 independently
5.  Deploy/demo if ready

### Incremental Delivery

1.  Complete Setup + Foundational → Foundation ready
2.  Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3.  Add User Story 2 → Test independently → Deploy/Demo
4.  Add User Story 3 → Test independently → Deploy/Demo
5.  Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1.  Team completes Setup + Foundational together
2.  Once Foundational is done:
    -   Developer A: User Story 1
    -   Developer B: User Story 2
    -   Developer C: User Story 3
3.  Stories complete and integrate independently

---

## Notes

-   [P] tasks = different files, no dependencies
-   [Story] label maps task to specific user story for traceability
-   Each user story should be independently completable and testable
-   Verify tests fail before implementing
-   Commit after each task or logical group
-   Stop at any checkpoint to validate story independently
-   Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence