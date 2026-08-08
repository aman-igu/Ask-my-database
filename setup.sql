-- Run this once to set up the database. Adjust table/column names if your
-- real JEE Counselling schema differs — just keep schemaContext.js in sync.

CREATE DATABASE IF NOT EXISTS jee_counselling;
USE jee_counselling;

CREATE TABLE IF NOT EXISTS institutes (
  institute_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50),
  city VARCHAR(100),
  state VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS cutoffs (
  cutoff_id INT AUTO_INCREMENT PRIMARY KEY,
  institute_id INT,
  branch VARCHAR(255),
  category VARCHAR(50),
  gender VARCHAR(50),
  quota VARCHAR(20),
  opening_rank INT,
  closing_rank INT,
  round INT,
  year INT,
  FOREIGN KEY (institute_id) REFERENCES institutes(institute_id)
);

-- A little sample data so you can test immediately without your full dataset
INSERT INTO institutes (name, type, city, state) VALUES
  ('IIT Jammu', 'IIT', 'Jammu', 'Jammu and Kashmir'),
  ('IIT Delhi', 'IIT', 'New Delhi', 'Delhi'),
  ('NIT Trichy', 'NIT', 'Tiruchirappalli', 'Tamil Nadu');

INSERT INTO cutoffs (institute_id, branch, category, gender, quota, opening_rank, closing_rank, round, year) VALUES
  (1, 'Electrical Engineering', 'OPEN', 'Gender-Neutral', 'AI', 8000, 12000, 6, 2025),
  (1, 'Computer Science and Engineering', 'OPEN', 'Gender-Neutral', 'AI', 2000, 3500, 6, 2025),
  (2, 'Computer Science and Engineering', 'OPEN', 'Gender-Neutral', 'AI', 50, 150, 6, 2025),
  (3, 'Computer Science and Engineering', 'OBC-NCL', 'Gender-Neutral', 'AI', 3000, 5200, 6, 2025);

-- IMPORTANT: create a read-only user so the agent physically cannot
-- run destructive SQL even if the safety guard in code is somehow bypassed.
CREATE USER IF NOT EXISTS 'readonly_user'@'localhost' IDENTIFIED BY 'Gauravi@143';
GRANT SELECT ON jee_counselling.* TO 'readonly_user'@'localhost';
FLUSH PRIVILEGES;
