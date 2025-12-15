# Water Tank Problem

This project solves the classic **Water Tank (Trapping Rain Water)** algorithm problem.

## Problem
Given an array of block heights, calculate how many units of water can be stored between the blocks after rainfall.

## Approach
For each index:
water[i] = min(max height on left, max height on right) - height[i]

If water[i] < 0 → 0

Total water is the sum of all water[i].

## Technologies Used
- HTML
- CSS
- Vanilla JavaScript

## How to Run
1. Open `index.html` in a browser
2. Enter heights (comma separated)
3. Click **Calculate**

## Example
Input:
