# Data Model: Jamia University Management System

This document describes the data models for the entities in the Jamia University Management System.

## 1. User

Represents a person interacting with the system.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`name`**: `String` (Required)
-   **`email`**: `String` (Required, Unique)
-   **`password`**: `String` (Required, Hashed)
-   **`role`**: `ObjectId` (Ref: `Role`)

## 2. Role

Represents the user's role in the system.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`name`**: `String` (Required, Enum: `Admin`, `Teacher`, `Student`)

## 3. Department

Represents an academic department.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`name`**: `String` (Required, Unique)

## 4. Course

Represents a course offered by the university.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`name`**: `String` (Required)
-   **`description`**: `String`
-   **`department`**: `ObjectId` (Ref: `Department`)
-   **`teacher`**: `ObjectId` (Ref: `User`)

## 5. Enrollment

Represents a student's enrollment in a course.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`student`**: `ObjectId` (Ref: `User`)
-   **`course`**: `ObjectId` (Ref: `Course`)
-   **`enrollmentDate`**: `Date` (Default: `Date.now`)

## 6. Grade

Represents a student's grade in a course.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`enrollment`**: `ObjectId` (Ref: `Enrollment`)
-   **`grade`**: `String` (e.g., "A", "B+", "C-")
-   **`updatedAt`**: `Date` (Default: `Date.now`)

## 7. CourseMaterial

Represents a piece of educational material for a course.

-   **`_id`**: `ObjectId` (Primary Key)
-   **`course`**: `ObjectId` (Ref: `Course`)
-   **`title`**: `String` (Required)
-   **`fileUrl`**: `String` (URL to the material)
-   **`uploadedAt`**: `Date` (Default: `Date.now`)
