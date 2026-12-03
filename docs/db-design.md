Database Schema Design for Shuk Tours India
This document outlines the database schema for the Shuk Tours India website, designed to be scalable and efficient using PostgreSQL in Supabase. The goal is to create a clear and logical structure that supports the current features and allows for easy expansion in the future.
Core Principles
Normalization: We'll structure the tables to reduce data redundancy, ensuring data integrity and making it easier to manage as the website grows.
Foreign Keys: Relationships between tables will be enforced using foreign keys, which helps maintain referential integrity.
Image Handling: Following best practices, we will store image URLs in the database and the actual image files in a separate service (Supabase Storage or Cloudinary), which is more performant and cost-effective.
Schema Overview
The database will consist of the following tables:
cities: A lookup table for all the cities where tours are offered.
places: Individual points of interest or attractions.
packages: The main tour packages offered to customers.
package_places: A junction table to link packages and places (many-to-many relationship).
bookings: Stores customer booking information.
images: A dedicated table for all image URLs, linked to specific packages or places.
Table Definitions
cities
A simple table to list all the cities.

| Column Name | Data Type    | Constraints | Description                                              |
| ----------- | ------------ | ----------- | -------------------------------------------------------- |
| id          | UUID         | PRIMARY KEY | Unique identifier for the city.                          |
| name        | VARCHAR(255) | NOT NULL    | The name of the city (e.g., "Jaipur").                   |
| state       | VARCHAR(255) | NULL        | The state where the city is located (e.g., "Rajasthan"). |
| country     | VARCHAR(255) | NOT NULL    | The country (e.g., "India").                             |

places
Stores details about specific attractions or landmarks.

| Column Name | Data Type    | Constraints                       | Description                                 |
| ----------- | ------------ | --------------------------------- | ------------------------------------------- |
| id          | UUID         | PRIMARY KEY                       | Unique identifier for the place.            |
| city_id     | UUID         | FOREIGN KEY REFERENCES cities(id) | The city where this place is located.       |
| name        | VARCHAR(255) | NOT NULL                          | The name of the place (e.g., "Amber Fort"). |
| description | TEXT         | NULL                              | A detailed description of the place.        |

packages
The core table for your tour packages.

| Column Name   | Data Type      | Constraints                       | Description                                                  |
| ------------- | -------------- | --------------------------------- | ------------------------------------------------------------ |
| id            | UUID           | PRIMARY KEY                       | Unique identifier for the package.                           |
| city_id       | UUID           | FOREIGN KEY REFERENCES cities(id) | The primary city for this tour package.                      |
| name          | VARCHAR(255)   | NOT NULL                          | The name of the tour package (e.g., "Golden Triangle Tour"). |
| description   | TEXT           | NOT NULL                          | A full description of the package.                           |
| duration_days | INT            | NOT NULL                          | The length of the tour in days.                              |
| price         | NUMERIC(10, 2) | NOT NULL                          | The price of the package.                                    |

package_places (Junction Table)
This table handles the many-to-many relationship between packages and places. It's essential because a package can include multiple places, and a single place can be featured in multiple packages.

| Column Name            | Data Type | Constraints                         | Description                                            |
| ---------------------- | --------- | ----------------------------------- | ------------------------------------------------------ |
| package_id             | UUID      | FOREIGN KEY REFERENCES packages(id) | Reference to the tour package.                         |
| place_id               | UUID      | FOREIGN KEY REFERENCES places(id)   | Reference to the place.                                |
| sequence               | INT       | NOT NULL                            | The order in which the place appears in the tour.      |
| PRIMARY KEY            |           |                                     |                                                        |
| (package_id, place_id) |           |                                     | A composite primary key to ensure unique combinations. |

bookings
This table stores all customer bookings. It is designed to be ready for a future payment integration.

| Column Name      | Data Type      | Constraints                           | Description                                                     |
| ---------------- | -------------- | ------------------------------------- | --------------------------------------------------------------- |
| id               | UUID           | PRIMARY KEY                           | Unique identifier for the booking.                              |
| package_id       | UUID           | FOREIGN KEY REFERENCES packages(id)   | The package that was booked.                                    |
| user_id          | UUID           | FOREIGN KEY REFERENCES auth.users(id) | The user who made the booking.                                  |
| start_date       | DATE           | NOT NULL                              | The starting date of the tour.                                  |
| number_of_guests | INT            | NOT NULL                              | The number of people in the booking.                            |
| total_price      | NUMERIC(10, 2) | NOT NULL                              | The final price, including discounts/taxes.                     |
| status           | VARCHAR(50)    | NOT NULL                              | The booking status (e.g., 'pending', 'confirmed', 'cancelled'). |
| payment_id       | VARCHAR(255)   | NULL                                  | The transaction ID from Razorpay.                               |
| created_at       | TIMESTAMPTZ    | DEFAULT now()                         | The timestamp when the booking was created.                     |

images
This table centralizes all image URLs, which is crucial for scalability. Each image can be linked to either a package or a place.

| Column Name | Data Type    | Constraints                         | Description                                                    |
| ----------- | ------------ | ----------------------------------- | -------------------------------------------------------------- |
| id          | UUID         | PRIMARY KEY                         | Unique identifier for the image.                               |
| package_id  | UUID         | FOREIGN KEY REFERENCES packages(id) | Links to a tour package. (Can be NULL).                        |
| place_id    | UUID         | FOREIGN KEY REFERENCES places(id)   | Links to a specific place. (Can be NULL).                      |
| url         | TEXT         | NOT NULL                            | The URL of the image stored in Supabase Storage or Cloudinary. |
| alt_text    | VARCHAR(255) | NULL                                | Alternative text for SEO and accessibility.                    |
| is_hero     | BOOLEAN      | DEFAULT FALSE                       | A flag to indicate if this is the main image for the entity.   |

Diagram of Relationships
+------------+
| cities |
+------------+
| ^
| |
| |
+---------+---------+-----------+
| | |
v v v
+------------+ +------------+ +------------+
| packages | | places | | bookings |
+------------+ +------------+ +------------+
| | |
| +--+ |
| | |
+------------------+------------------+
+---------+ |
| images | |
+---------+ |
| |
+------------+
| package_places |
+----------------+

Next Steps
This schema provides a solid foundation for your project. As you move forward with development, you can use these table definitions to create your Prisma schema file and a SQL script to set up the tables in your Supabase database.
Let me know if you would like me to help you draft the SQL script to create these tables, or if you want to explore the Prisma schema for this design!
