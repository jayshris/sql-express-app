/**
Users Table: 
This table should store user information. 
Columns: id, name, email
**/
CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20) NOT NULL,
    email VARCHAR(20) NOT NULL
);

/**
Buses Table:
This table will store information about available buses.
Columns: id, busNumber, totalSeats, availableSeats
**/
CREATE TABLE Buses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(50) NOT NULL,
    totalSeats INT NOT NULL,
    availableSeats INT NOT NULL
);

/**
Bookings Table:
This table will store seat bookings.
Columns: id, seatNumber
**/
CREATE TABLE Bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber INT NOT NULL
);

/**
Payments Table:
This table will store payment information.
Columns: id, amountPaid, paymentStatus
**/
CREATE TABLE Payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid DECIMAL(10, 2) NOT NULL,
    paymentStatus VARCHAR(50) NOT NULL
);