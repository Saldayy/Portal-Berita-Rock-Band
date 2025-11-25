-- Migration: Add profile_picture column to users table
-- Run this SQL in your MySQL database

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS profile_picture TEXT;

