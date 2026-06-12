CREATE TABLE employees (
emp_id INT PRIMARY KEY,
name VARCHAR(50) NOT NULL,
department VARCHAR(50),
salary INT,
citycity VARCHAR(50),
age INT
);

INSERT INTO employees VALUES
(1,'Arhan','IT',40000,'Mumbai',22),
(2,'Aiman','HR',35000,'Pune',24),
(3,'Rahul','Finance',45000,'Delhi',26),
(4,'Sara','IT',50000,'Bangalore',25),
(5,'Ayaan','Marketing',30000,'Hyderabad',23);

SELECT * FROM employees;
