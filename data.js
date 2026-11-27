const domains = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry"
];
const questions = [
  {
    "id": 1,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "If 7x − 9 = 33, what is the value of x?",
    "answer": "6",
    "options": [
      "3",
      "4",
      "8",
      "6"
    ],
    "explanation": "Add 9 to get 7x = 42, then divide by 7."
  },
  {
    "id": 2,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "A bike shop charges a fixed fee of $9 plus $4 per hour. The total charge was $33. For how many hours was the bike rented?",
    "answer": "6",
    "options": [
      "4",
      "8",
      "6",
      "11"
    ],
    "explanation": "Solve 9 + 4h = 33. The hourly charges total $24, so h = 6."
  },
  {
    "id": 3,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "What value of x satisfies 3(2x − 5) = 4x + 7?",
    "answer": "11",
    "options": [],
    "explanation": "Distribute to get 6x − 15 = 4x + 7. Then 2x = 22."
  },
  {
    "id": 4,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "If (x + 2)/3 − (x − 1)/2 = 4, what is the value of x?",
    "answer": "−17",
    "options": [
      "−23",
      "−17",
      "−13",
      "17"
    ],
    "explanation": "Multiply by 6: 2(x + 2) − 3(x − 1) = 24. This gives −x + 7 = 24."
  },
  {
    "id": 5,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "For what value of k does 5(x + 2) = 5x + k have infinitely many solutions?",
    "answer": "10",
    "options": [
      "10",
      "2",
      "5",
      "25"
    ],
    "explanation": "The left side expands to 5x + 10. The equation is true for every x only when k = 10."
  },
  {
    "id": 6,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "If 4a − 3b = 20, which expression is equal to 12a − 9b + 2?",
    "answer": "62",
    "options": [
      "22",
      "42",
      "60",
      "62"
    ],
    "explanation": "The first two terms are three times 4a − 3b. The expression equals 3(20) + 2."
  },
  {
    "id": 7,
    "domain": "Algebra",
    "skill": "Linear equations in one variable",
    "prompt": "Mira has read 42 pages of a book. After reading the same number of pages each day for 5 more days, she has read 117 pages. How many pages did she read each of those days?",
    "answer": "15",
    "options": [
      "5",
      "23.4",
      "15",
      "75"
    ],
    "explanation": "The increase was 117 − 42 = 75 pages. Divide by 5."
  },
  {
    "id": 8,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "A linear function f satisfies f(2) = 11 and f(6) = 23. What is f(0)?",
    "answer": "5",
    "options": [
      "3",
      "7",
      "5",
      "11"
    ],
    "explanation": "Its slope is (23 − 11)/(6 − 2) = 3. Substituting (2, 11) into y = 3x + b gives b = 5."
  },
  {
    "id": 9,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "The function C(n) = 18n + 45 gives the total cost in dollars of printing n posters. What does 45 represent?",
    "answer": "The fixed charge in dollars",
    "options": [
      "The cost of printing one poster including the fixed charge",
      "The fixed charge in dollars",
      "The cost per additional poster",
      "The number of posters printed at no cost"
    ],
    "explanation": "At n = 0 the model gives $45, so this is the fixed charge."
  },
  {
    "id": 10,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "The table gives values of a linear function g. What is g(9)?",
    "answer": "31",
    "options": [],
    "explanation": "The output rises by 8 for a 2-unit input increase, so the slope is 4. From g(5) = 15, g(9) = 15 + 4(4).",
    "table": [
      [
        "x",
        "g(x)"
      ],
      [
        "1",
        "−1"
      ],
      [
        "3",
        "7"
      ],
      [
        "5",
        "15"
      ]
    ]
  },
  {
    "id": 11,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "At noon a reservoir contains 520 liters of water. It drains at a constant rate of 16 liters per minute. Which equation gives the amount W after t minutes of draining?",
    "answer": "W = 520 − 16t",
    "options": [
      "W = 16t − 520",
      "W = 520 + 16t",
      "W = 16 − 520t",
      "W = 520 − 16t"
    ],
    "explanation": "The initial amount is 520 and the amount decreases by 16 for each minute."
  },
  {
    "id": 12,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "A linear function h has h(−3) = 14 and h(5) = −2. For what value of x does h(x) = 0?",
    "answer": "4",
    "options": [],
    "explanation": "The slope is (−2 − 14)/8 = −2. Since h(5) = −2, moving one unit left increases the output to 0."
  },
  {
    "id": 13,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "The function p(t) = 36 + 2.5t gives a plant’s height in centimeters t weeks after planting. By how many centimeters does the model predict the height will increase from week 3 to week 11?",
    "answer": "20",
    "options": [
      "8",
      "27.5",
      "20",
      "56"
    ],
    "explanation": "Eight weeks pass. At 2.5 centimeters per week, the increase is 8(2.5) = 20."
  },
  {
    "id": 14,
    "domain": "Algebra",
    "skill": "Linear functions in one variable",
    "prompt": "For the linear function f, f(x + 4) − f(x) = −10 for every x. Which could be the equation of f?",
    "answer": "f(x) = −2.5x + 7",
    "options": [
      "f(x) = −10x + 4",
      "f(x) = −2.5x + 7",
      "f(x) = 2.5x − 7",
      "f(x) = −4x + 10"
    ],
    "explanation": "An input increase of 4 gives an output change of −10, so the slope is −10/4 = −2.5."
  },
  {
    "id": 15,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "What is the slope of the line containing (−2, 7) and (4, −5)?",
    "answer": "−2",
    "options": [
      "−2",
      "−1/2",
      "1/2",
      "2"
    ],
    "explanation": "Divide the change in y, −12, by the change in x, 6."
  },
  {
    "id": 16,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "What is the x-intercept of the line 3x + 5y = 30? Give its x-coordinate.",
    "answer": "10",
    "options": [],
    "explanation": "At an x-intercept, y = 0. Solve 3x = 30."
  },
  {
    "id": 17,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "Which equation represents a line parallel to 4x − 2y = 8 and passing through (3, 1)?",
    "answer": "y = 2x − 5",
    "options": [
      "y = −2x + 7",
      "y = x/2 − 1/2",
      "y = 2x + 5",
      "y = 2x − 5"
    ],
    "explanation": "The original line has slope 2. Use 1 = 2(3) + b to find b = −5."
  },
  {
    "id": 18,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "Line ℓ has slope 3/5. A line perpendicular to ℓ passes through (0, 4). Which is its equation?",
    "answer": "y = −(5/3)x + 4",
    "options": [
      "y = −(3/5)x + 4",
      "y = (5/3)x + 4",
      "y = −(5/3)x + 4",
      "y = (3/5)x − 4"
    ],
    "explanation": "The perpendicular slope is the negative reciprocal, −5/3. The y-intercept is 4."
  },
  {
    "id": 19,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "Line ℓ has x-intercept (6, 0) and y-intercept (0, −9). Which equation represents ℓ?",
    "answer": "3x − 2y = 18",
    "options": [
      "3x + 2y = 18",
      "3x − 2y = 18",
      "2x − 3y = 18",
      "2x + 3y = 12"
    ],
    "explanation": "The slope is 9/6 = 3/2. Rearranging y = (3/2)x − 9 gives 3x − 2y = 18."
  },
  {
    "id": 20,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "The line ax + 4y = 20 passes through (2, 1). What is its slope?",
    "answer": "−2",
    "options": [
      "−8",
      "−2",
      "−1/2",
      "2"
    ],
    "explanation": "Substituting the point gives 2a + 4 = 20, so a = 8. Solving for y gives y = −2x + 5."
  },
  {
    "id": 21,
    "domain": "Algebra",
    "skill": "Linear equations in two variables",
    "prompt": "A line passes through (−4, 6) and has a y-intercept of −2. What value of y corresponds to x = 5 on the line?",
    "answer": "−12",
    "options": [],
    "explanation": "The slope from (0, −2) to (−4, 6) is −2. Use y = −2x − 2 at x = 5."
  },
  {
    "id": 22,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "The graph shows two lines. Which ordered pair is the solution to the system represented by the lines?",
    "answer": "(3, 2.5)",
    "options": [
      "(2.5, 3)",
      "(0, 4)",
      "(6, 1)",
      "(3, 2.5)"
    ],
    "explanation": "The solution is the intersection of the lines. They meet at x = 3, halfway between y = 2 and y = 3.",
    "figure": {
      "kind": "lines",
      "alt": "Coordinate grid with axes x and y. One line runs from (0, 1) to (6, 4). The other runs from (0, 4) to (6, 1)."
    }
  },
  {
    "id": 23,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "A venue sold 34 tickets. Adult tickets were $9 and student tickets were $5. If receipts totaled $234, how many adult tickets were sold?",
    "answer": "16",
    "options": [],
    "explanation": "Let a be the adult count. Then 9a + 5(34 − a) = 234, so 4a = 64."
  },
  {
    "id": 24,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "For which condition on k does the system 2x + 3y = 12 and 4x + 6y = k have no solution?",
    "answer": "k ≠ 24",
    "options": [
      "k = 24",
      "k > 24 only",
      "k ≠ 24",
      "k < 24 only"
    ],
    "explanation": "The second left side is twice the first. The lines coincide for k = 24 and are distinct parallel lines for every other k."
  },
  {
    "id": 25,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "If 3x + 2y = 17 and 5x − 2y = 7, what is the value of x + y?",
    "answer": "7",
    "options": [
      "3",
      "7",
      "4",
      "10"
    ],
    "explanation": "Add to find 8x = 24. Then x = 3, y = 4, and x + y = 7."
  },
  {
    "id": 26,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "The graphs of y = kx + 1 and y = 2x − 5 intersect at x = 4. What is the value of k?",
    "answer": "0.5",
    "options": [],
    "explanation": "At x = 4 the second line gives y = 3. Then 4k + 1 = 3, so k = 1/2."
  },
  {
    "id": 27,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "A jar contains nickels and quarters with a combined value of $3.00. The jar contains 6 more nickels than quarters. How many quarters are in the jar? A nickel is worth 5 cents and a quarter 25 cents.",
    "answer": "9",
    "options": [
      "8",
      "10",
      "11",
      "9"
    ],
    "explanation": "If q is the number of quarters, the total is 25q + 5(q + 6) = 30q + 30 cents. Set 30q + 30 = 300, so q = 9."
  },
  {
    "id": 28,
    "domain": "Algebra",
    "skill": "Systems of two linear equations",
    "prompt": "For which value of k do the equations 6x − 9y = 12 and 2x − ky = 4 represent the same line?",
    "answer": "3",
    "options": [
      "2",
      "4",
      "6",
      "3"
    ],
    "explanation": "Divide the first equation by 3 to obtain 2x − 3y = 4."
  },
  {
    "id": 29,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "Which inequality is equivalent to −3x + 8 > 20?",
    "answer": "x < −4",
    "options": [
      "x > −4",
      "x < 4",
      "x < −4",
      "x > 4"
    ],
    "explanation": "Subtract 8 and divide by −3. Dividing by a negative reverses the inequality."
  },
  {
    "id": 30,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "A club has at most $160 for supplies. It spends $28 on delivery and buys identical kits for $11 each. What is the greatest number of kits it can buy?",
    "answer": "12",
    "options": [],
    "explanation": "Solve 28 + 11k ≤ 160. The maximum is (160 − 28)/11 = 12."
  },
  {
    "id": 31,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "Which point satisfies both y > 2x − 1 and y ≤ x + 2?",
    "answer": "(1, 2)",
    "options": [
      "(1, 2)",
      "(2, 3)",
      "(0, 3)",
      "(3, 5)"
    ],
    "explanation": "At (1, 2), the two comparisons are 2 > 1 and 2 ≤ 3."
  },
  {
    "id": 32,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "A delivery van can carry at most 900 kilograms. Its load includes x boxes weighing 14 kilograms each and y crates weighing 35 kilograms each. Which inequality represents this condition?",
    "answer": "14x + 35y ≤ 900",
    "options": [
      "14x + 35y ≤ 900",
      "35x + 14y ≤ 900",
      "14x + 35y ≥ 900",
      "49(x + y) ≤ 900"
    ],
    "explanation": "The combined weight is 14x + 35y and cannot exceed 900."
  },
  {
    "id": 33,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "How many integers satisfy both −2 < x and 3x + 1 ≤ 13?",
    "answer": "6",
    "options": [],
    "explanation": "The second condition is x ≤ 4. The allowed integers are −1, 0, 1, 2, 3, and 4."
  },
  {
    "id": 34,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "The solution to 5 − 2x ≥ 3x − 10 is represented on a number line. Which description is correct?",
    "answer": "A closed point at 3 with shading to the left",
    "options": [
      "An open point at 3 with shading to the left",
      "A closed point at 3 with shading to the right",
      "A closed point at 3 with shading to the left",
      "An open point at −3 with shading to the right"
    ],
    "explanation": "Rearrange to 15 ≥ 5x, or x ≤ 3. Equality includes the boundary."
  },
  {
    "id": 35,
    "domain": "Algebra",
    "skill": "Linear inequalities in one or two variables",
    "prompt": "The inequality y ≤ mx + 6 has a boundary line passing through (4, 0). Which point is a solution?",
    "answer": "(2, 2)",
    "options": [
      "(2, 4)",
      "(2, 2)",
      "(4, 1)",
      "(6, −2)"
    ],
    "explanation": "The slope is (0 − 6)/4 = −3/2. At x = 2 the upper bound is 3, and 2 ≤ 3."
  },
  {
    "id": 36,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "Which expression is equivalent to (x − 4)(x + 7)?",
    "answer": "x² + 3x − 28",
    "options": [
      "x² − 3x − 28",
      "x² + 3x − 28",
      "x² + 11x − 28",
      "x² + 3x + 28"
    ],
    "explanation": "Distribute. The middle terms 7x and −4x combine to 3x."
  },
  {
    "id": 37,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "Which expression is equivalent to 18x³y² / (6xy), for nonzero x and y?",
    "answer": "3x²y",
    "options": [
      "3x²y",
      "3x³y²",
      "12x²y",
      "3xy"
    ],
    "explanation": "Divide coefficients and subtract exponents for the matching bases."
  },
  {
    "id": 38,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "For positive x, which expression is equivalent to x^(5/3)?",
    "answer": "∛(x⁵)",
    "options": [
      "∜(x⁵)",
      "√(x³)",
      "∛(x³)",
      "∛(x⁵)"
    ],
    "explanation": "The denominator is the root index and the numerator is the power."
  },
  {
    "id": 39,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "For what value of a is (x + 3)(x − a) = x² − 4x − 21 true for every x?",
    "answer": "7",
    "options": [],
    "explanation": "The constant term is −3a, so −3a = −21 and a = 7. The x-coefficient is then 3 − 7 = −4."
  },
  {
    "id": 40,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "For x ≠ 4, which expression is equivalent to (x² − 16)/(x − 4)?",
    "answer": "x + 4",
    "options": [
      "x − 4",
      "x + 16",
      "x + 4",
      "x² + 4"
    ],
    "explanation": "Factor the numerator as (x − 4)(x + 4) and cancel the nonzero common factor."
  },
  {
    "id": 41,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "Which is a factor of 6x² − x − 2?",
    "answer": "3x − 2",
    "options": [
      "3x + 2",
      "3x − 2",
      "2x − 1",
      "6x + 1"
    ],
    "explanation": "The polynomial factors as (3x − 2)(2x + 1). The cross terms combine to −x."
  },
  {
    "id": 42,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "If (2x + 5)² − (2x − 5)² = cx for every real x, what is c?",
    "answer": "40",
    "options": [],
    "explanation": "Use A² − B² = (A − B)(A + B). Here the two factors are 10 and 4x."
  },
  {
    "id": 43,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "Which expression is equivalent to 4x² + 24x + 19?",
    "answer": "4(x + 3)² − 17",
    "options": [
      "4(x + 3)² + 19",
      "4(x + 6)² − 17",
      "4(x − 3)² − 17",
      "4(x + 3)² − 17"
    ],
    "explanation": "Expand 4(x + 3)² to get 4x² + 24x + 36. Subtract 17 to restore the constant."
  },
  {
    "id": 44,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "For x > 0, which expression is equivalent to √(72x⁵)?",
    "answer": "6x²√(2x)",
    "options": [
      "6x√(2x)",
      "12x²√x",
      "36x²√(2x)",
      "6x²√(2x)"
    ],
    "explanation": "Write 72x⁵ as (36x⁴)(2x) and take the square root of each factor."
  },
  {
    "id": 45,
    "domain": "Advanced Math",
    "skill": "Equivalent expressions",
    "prompt": "If (x − 2)(x² + ax + 9) = x³ + 5x² − 5x − 18 for all x, what is a?",
    "answer": "7",
    "options": [
      "−7",
      "3",
      "7",
      "5"
    ],
    "explanation": "The x²-coefficient on the left is a − 2. Set a − 2 = 5, giving a = 7."
  },
  {
    "id": 46,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "What is the greater solution to x² − 11x + 24 = 0?",
    "answer": "8",
    "options": [
      "3",
      "8",
      "11",
      "24"
    ],
    "explanation": "Factor as (x − 3)(x − 8). The solutions are 3 and 8."
  },
  {
    "id": 47,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "What is the smaller solution to ∣2x − 7∣ = 9?",
    "answer": "−1",
    "options": [],
    "explanation": "Solve 2x − 7 = 9 or 2x − 7 = −9. The solutions are 8 and −1."
  },
  {
    "id": 48,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "For which value of k does x² − 8x + k = 0 have exactly one real solution?",
    "answer": "16",
    "options": [
      "16",
      "4",
      "8",
      "64"
    ],
    "explanation": "A repeated real solution occurs when the discriminant is zero. Set 64 − 4k = 0."
  },
  {
    "id": 49,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "If √(x + 10) = x − 2, what is the value of x?",
    "answer": "6",
    "options": [
      "−1",
      "2",
      "10",
      "6"
    ],
    "explanation": "Squaring gives x² − 5x − 6 = 0, with candidates 6 and −1. Only 6 satisfies the original equation."
  },
  {
    "id": 50,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "What value of x satisfies 3/(x − 1) = 2/(x + 4)?",
    "answer": "−14",
    "options": [],
    "explanation": "Cross-multiply to get 3x + 12 = 2x − 2. The resulting x = −14 is allowed."
  },
  {
    "id": 51,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "The graphs of y = x² − 4 and y = 3x intersect at two points. What is the greater x-coordinate of the intersections?",
    "answer": "4",
    "options": [
      "−1",
      "4",
      "1",
      "3"
    ],
    "explanation": "Set x² − 4 = 3x. Then (x − 4)(x + 1) = 0, so the greater root is 4."
  },
  {
    "id": 52,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "If 3^(2x − 1) = 81, what is x?",
    "answer": "2.5",
    "options": [],
    "explanation": "Since 81 = 3⁴, set 2x − 1 = 4. This gives x = 5/2."
  },
  {
    "id": 53,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "How many distinct real solutions does x⁴ − 13x² + 36 = 0 have?",
    "answer": "4",
    "options": [
      "4",
      "1",
      "2",
      "3"
    ],
    "explanation": "Factor (x² − 4)(x² − 9) = 0. The roots are −3, −2, 2, and 3."
  },
  {
    "id": 54,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "The system y = (x − 2)² + 1 and y = 2x + k has exactly one real solution. What is k?",
    "answer": "−4",
    "options": [],
    "explanation": "Equating gives x² − 6x + 5 − k = 0. Its discriminant is 36 − 4(5 − k), which is zero at k = −4."
  },
  {
    "id": 55,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "One solution to 2x² + bx − 15 = 0 is 3. What is the other solution?",
    "answer": "−2.5",
    "options": [
      "−5",
      "−1/2",
      "−2.5",
      "2.5"
    ],
    "explanation": "The product of the two roots is −15/2. Dividing by 3 gives −5/2."
  },
  {
    "id": 56,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "What is the sum of all real solutions to ∣x² − 4∣ = 5?",
    "answer": "0",
    "options": [
      "2",
      "3",
      "0",
      "9"
    ],
    "explanation": "The cases are x² = 9 and x² = −1. Only the first has real solutions, 3 and −3, summing to 0."
  },
  {
    "id": 57,
    "domain": "Advanced Math",
    "skill": "Nonlinear equations and systems",
    "prompt": "For which value of a does (x − 3)/(x + 2) = a have no real solution?",
    "answer": "1",
    "options": [
      "−2",
      "1",
      "0",
      "3"
    ],
    "explanation": "If a = 1, then x − 3 = x + 2, a contradiction. For every other a the resulting linear solution is different from −2."
  },
  {
    "id": 58,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The function P(t) = 240(1.15)^t gives a population after t months. By what percent does the population increase each month?",
    "answer": "15",
    "options": [],
    "explanation": "The factor 1.15 equals 1 + 0.15. The question asks for the percent number, 15."
  },
  {
    "id": 59,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The function h(t) = −5(t − 3)² + 46 gives the height of a model rocket in meters t seconds after launch. What is the maximum height in meters?",
    "answer": "46",
    "options": [
      "3",
      "41",
      "51",
      "46"
    ],
    "explanation": "The squared term is nonnegative, and its coefficient is negative. At t = 3 it is zero, giving the maximum 46."
  },
  {
    "id": 60,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The table gives values of an exponential function f(x) = ab^x. What is f(4)?",
    "answer": "648",
    "options": [],
    "explanation": "Each step multiplies the value by 3. From f(2) = 72, f(4) = 72(3²) = 648.",
    "table": [
      [
        "x",
        "f(x)"
      ],
      [
        "0",
        "8"
      ],
      [
        "1",
        "24"
      ],
      [
        "2",
        "72"
      ]
    ]
  },
  {
    "id": 61,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "Which expression gives an exponential model for a machine worth $8,000 initially that loses 12% of its value each year?",
    "answer": "8,000(0.88)^t",
    "options": [
      "8,000(0.12)^t",
      "8,000(1.12)^t",
      "8,000(0.88)^t",
      "8,000 − 0.12t"
    ],
    "explanation": "Each year it keeps 100% − 12% = 88% of the previous year’s value."
  },
  {
    "id": 62,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The graph of y = f(x) is shifted 5 units to the right and 2 units down. Which equation represents the new graph?",
    "answer": "y = f(x − 5) − 2",
    "options": [
      "y = f(x + 5) − 2",
      "y = f(x − 5) − 2",
      "y = f(x − 5) + 2",
      "y = f(x + 2) − 5"
    ],
    "explanation": "Replacing x with x − 5 moves points right by 5. Subtracting 2 lowers every output."
  },
  {
    "id": 63,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The graph of y = a(x − 1)(x − 9) contains the point (0, 18). What is the y-coordinate of its vertex?",
    "answer": "−32",
    "options": [],
    "explanation": "At x = 0, 9a = 18 so a = 2. The vertex is midway between the roots at x = 5. Its output is 2(4)(−4) = −32."
  },
  {
    "id": 64,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "For g(x) = (x + 1)/(x − 6), which real value is excluded from the domain?",
    "answer": "6",
    "options": [
      "6",
      "−6",
      "−1",
      "1"
    ],
    "explanation": "The denominator is zero at x = 6, where the expression is undefined."
  },
  {
    "id": 65,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The function f(x) = 80(1/2)^(x/6) models the mass in grams of a substance x hours after measurement began. Which describes the model?",
    "answer": "The mass is halved every 6 hours.",
    "options": [
      "The mass decreases by 6 grams every hour.",
      "The mass is halved every hour.",
      "The mass decreases by 50 grams every 6 hours.",
      "The mass is halved every 6 hours."
    ],
    "explanation": "An increase of 6 in x increases the exponent by 1 and multiplies the mass by 1/2."
  },
  {
    "id": 66,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "A quadratic function has a minimum at (−2, −9) and a zero at x = 1. What is its other zero?",
    "answer": "−5",
    "options": [
      "−9",
      "−3",
      "−5",
      "4"
    ],
    "explanation": "The roots are equally far from the axis x = −2. Since 1 is 3 units to the right, the other root is 3 units to the left."
  },
  {
    "id": 67,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "Which expression defines a function whose graph has a horizontal asymptote at y = 7?",
    "answer": "f(x) = 4(0.8)^x + 7",
    "options": [
      "f(x) = 7(0.8)^x + 4",
      "f(x) = 4(0.8)^x + 7",
      "f(x) = 4x + 7",
      "f(x) = (x − 7)² + 4"
    ],
    "explanation": "As x increases, (0.8)^x approaches 0, so the first function approaches 7."
  },
  {
    "id": 68,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "A polynomial function p has p(x) = (x − 4)²(x + 1). At which x-intercept does the graph touch the x-axis and turn around?",
    "answer": "x = 4",
    "options": [
      "x = −4",
      "x = 4",
      "x = −1",
      "x = 1"
    ],
    "explanation": "The factor (x − 4) has even multiplicity, so the function has the same sign on both sides near x = 4."
  },
  {
    "id": 69,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The function f is defined by f(x) = x² − 3x. What is f(x + 2) − f(x)?",
    "answer": "4x − 2",
    "options": [
      "4x − 2",
      "2x − 2",
      "4x + 2",
      "4x + 4"
    ],
    "explanation": "Expand (x + 2)² − 3(x + 2) to get x² + x − 2. Subtract x² − 3x."
  },
  {
    "id": 70,
    "domain": "Advanced Math",
    "skill": "Nonlinear functions",
    "prompt": "The function H(t) = 12 + 3(t − 4)² gives a sensor reading in units, t seconds after startup. What is the average rate of change from t = 2 to t = 6, in units per second?",
    "answer": "0",
    "options": [
      "−6",
      "3",
      "6",
      "0"
    ],
    "explanation": "Both times are 2 seconds from the vertex time and both readings are 24. The change in reading is zero."
  },
  {
    "id": 71,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Ratios, rates, proportional relationships, and units",
    "prompt": "A scale drawing uses 3 centimeters to represent 8 meters. How many meters does a length of 10.5 centimeters represent?",
    "answer": "28",
    "options": [],
    "explanation": "The scale factor from 3 to 10.5 is 3.5. The represented length is 8(3.5) = 28 meters."
  },
  {
    "id": 72,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Ratios, rates, proportional relationships, and units",
    "prompt": "A pump moves water at a constant rate of 7.5 gallons per minute. At this rate, how many gallons does it move in 48 seconds?",
    "answer": "6",
    "options": [
      "3.6",
      "9.375",
      "6",
      "360"
    ],
    "explanation": "Convert 48 seconds to 0.8 minute, then multiply 7.5 by 0.8."
  },
  {
    "id": 73,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Percentages",
    "prompt": "A theater raised a ticket price by 25%, then lowered the new price by 20%. What was the net change from the original price?",
    "answer": "0%",
    "options": [
      "5% increase",
      "0%",
      "5% decrease",
      "10% decrease"
    ],
    "explanation": "Multiply the original price by 1.25(0.80) = 1. The original and final prices are equal."
  },
  {
    "id": 74,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Percentages",
    "prompt": "In a group of 240 students, 35% take art. Of those who take art, 25% also take music. How many students take both?",
    "answer": "21",
    "options": [],
    "explanation": "There are 0.35(240) = 84 art students, and 0.25(84) = 21 take both."
  },
  {
    "id": 75,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "One-variable data",
    "prompt": "The table shows the number of books read by 10 students. What is the mean number of books read?",
    "answer": "2.1",
    "options": [
      "2",
      "2.5",
      "3",
      "2.1"
    ],
    "explanation": "The weighted total is 0(1) + 1(2) + 2(3) + 3(3) + 4(1) = 21. Divide by 10.",
    "table": [
      [
        "Books",
        "Frequency"
      ],
      [
        "0",
        "1"
      ],
      [
        "1",
        "2"
      ],
      [
        "2",
        "3"
      ],
      [
        "3",
        "3"
      ],
      [
        "4",
        "1"
      ]
    ]
  },
  {
    "id": 76,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "One-variable data",
    "prompt": "Data set A is 8, 10, 12, 14, 16. Data set B is made by adding 5 to each value in A. How do their standard deviations compare?",
    "answer": "They are equal.",
    "options": [
      "B's is 5 greater.",
      "B's is 5 times A's.",
      "B's is 5 less.",
      "They are equal."
    ],
    "explanation": "Adding 5 shifts the mean and all values by the same amount. The distances from the mean stay the same."
  },
  {
    "id": 77,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "One-variable data",
    "prompt": "The median of 3, 8, 12, 15, and n is 10. What is n?",
    "answer": "10",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "explanation": "The third number in the ordered set of five must be 10. The four given numbers exclude 10, so n = 10."
  },
  {
    "id": 78,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Two-variable data and models",
    "prompt": "A line of best fit for a scatterplot is y = 4.8x + 13. At x = 5, the observed y-value is 41. What is the residual, defined as observed minus predicted?",
    "answer": "4",
    "options": [],
    "explanation": "The predicted value is 4.8(5) + 13 = 37. The residual is 41 − 37 = 4."
  },
  {
    "id": 79,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Two-variable data and models",
    "prompt": "The table shows a model’s predicted output at equal intervals of x. Which description fits the data?",
    "answer": "Exponential growth",
    "options": [
      "Exponential growth",
      "Linear growth",
      "Exponential decay",
      "Linear decay"
    ],
    "explanation": "As x increases by 1, y is multiplied by 1.5 each time. A constant multiplier greater than 1 indicates exponential growth.",
    "table": [
      [
        "x",
        "y"
      ],
      [
        "0",
        "16"
      ],
      [
        "1",
        "24"
      ],
      [
        "2",
        "36"
      ],
      [
        "3",
        "54"
      ]
    ]
  },
  {
    "id": 80,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Probability and conditional probability",
    "prompt": "The table shows how students get to school. If one of the bus riders is selected at random, what is the probability that the student is in grade 11?",
    "answer": "3/5",
    "options": [
      "3/5",
      "3/10",
      "2/5",
      "2/3"
    ],
    "explanation": "Among bus riders, 18 of 12 + 18 = 30 are in grade 11. The conditional probability is 18/30 = 3/5.",
    "table": [
      [
        "Grade",
        "Bus",
        "Other"
      ],
      [
        "10",
        "12",
        "16"
      ],
      [
        "11",
        "18",
        "14"
      ]
    ]
  },
  {
    "id": 81,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Probability and conditional probability",
    "prompt": "A box contains 5 red counters and 3 blue counters. Two counters are selected at random without replacement. What is the probability that both are blue?",
    "answer": "3/28",
    "options": [
      "9/64",
      "3/8",
      "1/7",
      "3/28"
    ],
    "explanation": "The first blue has probability 3/8. Given that result, the second has probability 2/7. Multiply to get 6/56."
  },
  {
    "id": 82,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Inference and margin of error",
    "prompt": "A random sample estimates that 58% of a town’s voters favor a proposal, with a margin of error of 4 percentage points. Which interval corresponds to the estimate plus or minus the margin of error?",
    "answer": "54% to 62%",
    "options": [
      "56% to 60%",
      "50% to 66%",
      "54% to 62%",
      "58% to 62%"
    ],
    "explanation": "Subtract and add 4 percentage points to 58%."
  },
  {
    "id": 83,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Inference and margin of error",
    "prompt": "Of 150 randomly selected members of a club, 42 prefer a morning meeting. There are 1,250 members in the club. Based on the sample, what is the estimated number who prefer a morning meeting?",
    "answer": "350",
    "options": [],
    "explanation": "The sample proportion is 42/150 = 0.28. Multiply by 1,250 to estimate 350 members."
  },
  {
    "id": 84,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Observational studies and experiments",
    "prompt": "Researchers randomly assigned 80 volunteers to use either a new study method or their usual method. Both groups took the same quiz. Which feature of the study supports a causal interpretation of a difference in scores?",
    "answer": "The researchers randomly assigned volunteers to the two groups.",
    "options": [
      "All participants volunteered.",
      "The researchers randomly assigned volunteers to the two groups.",
      "The sample contained exactly 80 people.",
      "The researchers measured a quiz score."
    ],
    "explanation": "Random assignment tends to balance confounding factors between groups and supports comparing the effect of the assigned methods."
  },
  {
    "id": 85,
    "domain": "Problem-Solving and Data Analysis",
    "skill": "Observational studies and experiments",
    "prompt": "A researcher randomly selected 100 ninth graders from one school and asked how long they exercise each week. To which group is it most appropriate to generalize the results?",
    "answer": "All ninth graders at that school",
    "options": [
      "All ninth graders at that school",
      "All pupils at that school",
      "All ninth graders in the district",
      "Only the 100 students who answered"
    ],
    "explanation": "The random sample came from the ninth-grade population at that school."
  },
  {
    "id": 86,
    "domain": "Geometry and Trigonometry",
    "skill": "Area and volume",
    "prompt": "A right circular cylinder has radius 4 centimeters and height 9 centimeters. What is its volume in cubic centimeters?",
    "answer": "144π",
    "options": [
      "36π",
      "72π",
      "288π",
      "144π"
    ],
    "explanation": "The volume is πr²h = π(16)(9) = 144π."
  },
  {
    "id": 87,
    "domain": "Geometry and Trigonometry",
    "skill": "Area and volume",
    "prompt": "Two similar solids have corresponding edge lengths of 4 centimeters and 10 centimeters. If the smaller solid has volume 32 cubic centimeters, what is the larger volume in cubic centimeters?",
    "answer": "500",
    "options": [
      "80",
      "200",
      "500",
      "1,250"
    ],
    "explanation": "The length factor is 10/4 = 2.5. Multiply volume by 2.5³ to get 500."
  },
  {
    "id": 88,
    "domain": "Geometry and Trigonometry",
    "skill": "Area and volume",
    "prompt": "An open-top rectangular box is 8 inches long, 5 inches wide, and 3 inches tall. What is the outside surface area, in square inches, including the bottom?",
    "answer": "118",
    "options": [
      "78",
      "148",
      "118",
      "158"
    ],
    "explanation": "Add the bottom area 8(5) and four side areas 2(8)(3) + 2(5)(3). The sum is 118."
  },
  {
    "id": 89,
    "domain": "Geometry and Trigonometry",
    "skill": "Area and volume",
    "prompt": "A right circular cone and a right circular cylinder have the same positive radius and equal volumes. The cylinder is 7 inches tall. How tall is the cone, in inches?",
    "answer": "21",
    "options": [
      "7/3",
      "21",
      "7",
      "14"
    ],
    "explanation": "The cone formula has a factor of 1/3. With equal base areas, the cone’s height must be three times the cylinder’s."
  },
  {
    "id": 90,
    "domain": "Geometry and Trigonometry",
    "skill": "Lines, angles, and triangles",
    "prompt": "In triangle ABC the angle measures at A and B are 48° and 67°. What is the angle measure at C, in degrees?",
    "answer": "65",
    "options": [],
    "explanation": "The angles sum to 180°. Subtract 48° and 67°."
  },
  {
    "id": 91,
    "domain": "Geometry and Trigonometry",
    "skill": "Lines, angles, and triangles",
    "prompt": "Two parallel lines are cut by a transversal. A pair of same-side interior angles measures (3x + 11)° and (5x − 7)°. What is x?",
    "answer": "22",
    "options": [
      "20",
      "23",
      "44",
      "22"
    ],
    "explanation": "Same-side interior angles are supplementary. Then 8x + 4 = 180, so x = 22."
  },
  {
    "id": 92,
    "domain": "Geometry and Trigonometry",
    "skill": "Lines, angles, and triangles",
    "prompt": "Triangles ABC and DEF are similar, with vertices in corresponding order. If AB = 12, BC = 18, and DE = 20, what is EF?",
    "answer": "30",
    "options": [
      "26",
      "28",
      "36",
      "30"
    ],
    "explanation": "AB corresponds to DE and BC corresponds to EF. Multiply 18 by 20/12 to get 30."
  },
  {
    "id": 93,
    "domain": "Geometry and Trigonometry",
    "skill": "Lines, angles, and triangles",
    "prompt": "In triangle ABC, AB = AC. Side BC is extended beyond C to D, and angle ACD measures 114°. What is the measure of angle BAC, in degrees?",
    "answer": "48",
    "options": [
      "54",
      "57",
      "48",
      "66"
    ],
    "explanation": "Angle ACB is 180° − 114° = 66°. The other base angle is also 66°, so the vertex angle is 48°."
  },
  {
    "id": 94,
    "domain": "Geometry and Trigonometry",
    "skill": "Right triangles and trigonometry",
    "prompt": "A 13-foot ladder rests against a vertical wall with its base 5 feet from the wall. How many feet above the ground is the top of the ladder?",
    "answer": "12",
    "options": [],
    "explanation": "The height is √(13² − 5²) = √144 = 12.",
    "figure": {
      "kind": "triangle",
      "alt": "Right triangle diagram. The sloping side is a 13-foot ladder and the horizontal base is 5 feet. The vertical wall forms a right angle with the ground. Figure not drawn to scale."
    }
  },
  {
    "id": 95,
    "domain": "Geometry and Trigonometry",
    "skill": "Right triangles and trigonometry",
    "prompt": "The hypotenuse of a 30°–60°–90° triangle has length 18. What is the length of the side opposite the 60° angle?",
    "answer": "9√3",
    "options": [
      "9√3",
      "9",
      "18√3",
      "6√3"
    ],
    "explanation": "The short leg is half the hypotenuse, or 9. The longer leg is 9√3."
  },
  {
    "id": 96,
    "domain": "Geometry and Trigonometry",
    "skill": "Right triangles and trigonometry",
    "prompt": "In a right triangle, θ is acute and sin θ = 5/13. What is tan θ?",
    "answer": "5/12",
    "options": [
      "5/12",
      "5/13",
      "12/13",
      "12/5"
    ],
    "explanation": "Using a 5-unit opposite side and 13-unit hypotenuse gives an adjacent side of √(169 − 25) = 12. Divide 5 by 12."
  },
  {
    "id": 97,
    "domain": "Geometry and Trigonometry",
    "skill": "Right triangles and trigonometry",
    "prompt": "In a right triangle, α and β are the two acute angles. If cos α = 7/25, what is sin β?",
    "answer": "7/25",
    "options": [
      "24/25",
      "7/24",
      "25/7",
      "7/25"
    ],
    "explanation": "The angles are complementary, so the side adjacent to α is opposite β and the ratios match."
  },
  {
    "id": 98,
    "domain": "Geometry and Trigonometry",
    "skill": "Circles",
    "prompt": "A circle has radius 12 and a sector with central angle 75°. What is the arc length of that sector?",
    "answer": "5π",
    "options": [
      "2.5π",
      "10π",
      "5π",
      "30π"
    ],
    "explanation": "The arc is 75/360 of the circumference. Multiply 24π by 75/360 to obtain 5π."
  },
  {
    "id": 99,
    "domain": "Geometry and Trigonometry",
    "skill": "Circles",
    "prompt": "The equation x² + y² − 6x + 8y = 11 represents a circle. What is its radius?",
    "answer": "6",
    "options": [],
    "explanation": "Complete the squares: (x − 3)² + (y + 4)² = 11 + 9 + 16 = 36. The radius is 6."
  },
  {
    "id": 100,
    "domain": "Geometry and Trigonometry",
    "skill": "Circles",
    "prompt": "A sector of a circle of radius 10 has a central angle of 3π/5 radians. What is its area?",
    "answer": "30π",
    "options": [
      "12π",
      "30π",
      "60π",
      "100π"
    ],
    "explanation": "The sector covers (3π/5)/(2π) = 3/10 of the circle. Multiply by 100π."
  }
];
const formulas = [
  {
    "domain": "Algebra",
    "title": "Linear equations",
    "equation": "ax + b = c → x = (c − b)/a, a ≠ 0",
    "notes": "Distribute, combine like terms, and do the same operation to each side. Cancellation can leave a true identity or a contradiction.",
    "provided": false
  },
  {
    "domain": "Algebra",
    "title": "Slope",
    "equation": "m = (y₂ − y₁)/(x₂ − x₁)",
    "notes": "Horizontal lines have slope 0. Vertical lines have undefined slope.",
    "provided": false
  },
  {
    "domain": "Algebra",
    "title": "Line forms",
    "equation": "y = mx + b · y − y₁ = m(x − x₁) · Ax + By = C",
    "notes": "The slope is −A/B when B ≠ 0. Set y = 0 for an x-intercept and x = 0 for a y-intercept.",
    "provided": false
  },
  {
    "domain": "Algebra",
    "title": "Parallel and perpendicular lines",
    "equation": "m₁ = m₂ · m₁m₂ = −1",
    "notes": "Distinct parallel nonvertical lines have the same slope. Nonvertical perpendicular lines have negative reciprocal slopes. Horizontal and vertical lines are perpendicular.",
    "provided": false
  },
  {
    "domain": "Algebra",
    "title": "Linear functions and models",
    "equation": "f(x) = mx + b · Δy = mΔx",
    "notes": "The intercept is the initial value at x = 0. The slope is the rate of change with units of output per unit of input.",
    "provided": false
  },
  {
    "domain": "Algebra",
    "title": "Systems",
    "equation": "Substitute one equation or eliminate a variable.",
    "notes": "Intersecting lines give one solution. Distinct parallel lines give none. Coincident lines give infinitely many solutions.",
    "provided": false
  },
  {
    "domain": "Algebra",
    "title": "Inequalities",
    "equation": "a < b → −a > −b",
    "notes": "Reverse the sign when multiplying or dividing by a negative. Use a solid boundary for ≤ or ≥ and a dashed boundary for < or >. Test a point to find the correct side.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Exponent properties",
    "equation": "aᵐaⁿ = aᵐ⁺ⁿ · aᵐ/aⁿ = aᵐ⁻ⁿ · (aᵐ)ⁿ = a^(mn)",
    "notes": "For nonzero a, a⁰ = 1 and a⁻ⁿ = 1/aⁿ. For positive a, a^(m/n) equals the nth root of aᵐ.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Radicals and absolute value",
    "equation": "√(x²) = ∣x∣ · ∣u∣ = k → u = ±k for k ≥ 0",
    "notes": "The principal square root is nonnegative. Check for extraneous candidates after squaring. An absolute value cannot equal a negative number.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Factoring identities",
    "equation": "a² − b² = (a − b)(a + b) · (a ± b)² = a² ± 2ab + b²",
    "notes": "Factor out a greatest common factor first. If a product equals zero, at least one factor equals zero.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Polynomial zeros",
    "equation": "p(r) = 0 ⇔ (x − r) is a factor",
    "notes": "At a real root of odd multiplicity the graph crosses the axis. At a root of even multiplicity it touches and turns.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Quadratic formula",
    "equation": "x = (−b ± √(b² − 4ac))/(2a)",
    "notes": "For ax² + bx + c = 0 with a ≠ 0. The discriminant is positive for two distinct real roots, zero for one, and negative for none.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Quadratic forms",
    "equation": "ax² + bx + c · a(x − h)² + k · a(x − r)(x − s)",
    "notes": "The vertex is (h, k) and the axis is x = −b/(2a). When real roots exist, r and s are zeros.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Root sum and product",
    "equation": "r + s = −b/a · rs = c/a",
    "notes": "These follow by expanding a(x − r)(x − s). For missing coefficients, compare like powers of x.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Completing the square",
    "equation": "x² + bx = (x + b/2)² − (b/2)²",
    "notes": "If the leading coefficient is not 1, factor it out of the x² and x terms first.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Rational expressions and domains",
    "equation": "Denominators ≠ 0 · even-root radicands ≥ 0",
    "notes": "Keep the original exclusions after canceling factors. A denominator containing an even root must be nonzero as well.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Nonlinear systems",
    "equation": "For y = f(x) and y = g(x), solve f(x) = g(x).",
    "notes": "Use each valid x to find y, and verify it in both equations. Each solution is a graph intersection.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Exponential models",
    "equation": "f(t) = A(1 ± r)^(t/k)",
    "notes": "A is the initial value. r is the decimal rate of change per k units of time. Linear change adds a constant. Exponential change multiplies by a constant.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Function notation and graph shifts",
    "equation": "g(x) = f(x − h) + k",
    "notes": "For positive h and k, shift right h and up k. Negative inputs reverse the shift directions. A negative outside the function reflects across the x-axis.",
    "provided": false
  },
  {
    "domain": "Advanced Math",
    "title": "Average rate of change",
    "equation": "(f(b) − f(a))/(b − a)",
    "notes": "This is the slope of the line through two points on the graph. A quadratic’s average rate of change between inputs equally spaced around its axis is 0.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Rates, proportions, and units",
    "equation": "a/b = c/d → ad = bc · distance = rate × time",
    "notes": "Choose equivalent ratios and multiply by conversion factors so unwanted units cancel.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Percentages",
    "equation": "part = decimal rate × whole · % change = (new − old)/old × 100%",
    "notes": "Use 1 + r for an increase and 1 − r for a decrease. Multiply successive change factors.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Interest",
    "equation": "Simple: A = P(1 + rt) · Compound: A = P(1 + r/n)^(nt)",
    "notes": "P is principal, r is annual rate as a decimal, t is years, and n is the number of compounding periods per year.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Center and spread",
    "equation": "Mean = sum/count · range = max − min · IQR = Q₃ − Q₁",
    "notes": "The median is the middle ordered value or mean of the middle two. Standard deviation measures spread. Adding a constant leaves it unchanged, while scaling by k multiplies it by ∣k∣.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Weighted mean",
    "equation": "Mean = Σ(value × frequency)/Σ(frequency)",
    "notes": "Multiply each value by its count before adding. In a histogram read interval counts. A box plot shows quartiles but generally does not provide an exact mean.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Scatterplots and residuals",
    "equation": "Residual = observed − predicted",
    "notes": "Look for direction, form, and strength. The slope is predicted change per input unit. Predictions beyond observed inputs are extrapolations.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Probability",
    "equation": "P(A ∣ B) = P(A and B)/P(B), P(B) > 0",
    "notes": "For equally likely outcomes use favorable/total. For conditional probability, count within the given group.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Combined events",
    "equation": "P(A or B) = P(A) + P(B) − P(A and B)",
    "notes": "The complement has probability 1 − P(A). For independent events, multiply the two probabilities for “and.” Without replacement, update the remaining counts.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Inference and margin of error",
    "equation": "Interval = estimate ± margin of error",
    "notes": "Sample means and proportions estimate population values. With comparable methods and confidence levels, larger random samples tend to yield smaller margins of error.",
    "provided": false
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "title": "Sampling and experiments",
    "equation": "Random sampling supports generalization. Random assignment supports causal inference.",
    "notes": "Generalize to the population sampled. Observational studies can show associations. A well-designed randomized experiment can support a causal conclusion.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Circle area and circumference",
    "equation": "A = πr² · C = 2πr",
    "notes": "The radius is half the diameter.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Rectangle and triangle areas",
    "equation": "A = ℓw · A = bh/2",
    "notes": "In a triangle the height is perpendicular to the chosen base.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Pythagorean theorem",
    "equation": "a² + b² = c²",
    "notes": "The hypotenuse c is opposite the right angle.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Special right triangles",
    "equation": "45°–45°–90°: x, x, x√2 · 30°–60°–90°: x, x√3, 2x",
    "notes": "The sides are listed shortest to longest.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Prism and cylinder volumes",
    "equation": "V = ℓwh · V = πr²h",
    "notes": "Each volume is base area times perpendicular height.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Sphere, cone, and pyramid volumes",
    "equation": "Sphere: 4πr³/3 · cone: πr²h/3 · rectangular pyramid: ℓwh/3",
    "notes": "The cone or pyramid volume is one third of base area times height.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Angle totals",
    "equation": "Triangle: 180° · full circle: 360° = 2π radians",
    "notes": "One radian is 180°/π. Multiply degrees by π/180 to convert to radians.",
    "provided": true
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Area, perimeter, and surface area",
    "equation": "Parallelogram: bh · trapezoid: (b₁ + b₂)h/2 · rectangle perimeter: 2(ℓ + w)",
    "notes": "Add exterior face areas for surface area. A closed cylinder has surface area 2πr² + 2πrh.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Similarity and congruence",
    "equation": "Lengths scale by k, areas by k², and volumes by k³.",
    "notes": "Similar triangles have equal corresponding angles and proportional sides. AA proves similarity. SSS, SAS, ASA, AAS, and hypotenuse–leg can prove congruence under their respective conditions.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Lines and angles",
    "equation": "Complementary: 90° · supplementary: 180°",
    "notes": "Vertical angles are equal. For parallel lines, corresponding and alternate interior angles are equal, and same-side interior angles are supplementary.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Right-triangle trigonometry",
    "equation": "sin θ = opp/hyp · cos θ = adj/hyp · tan θ = opp/adj",
    "notes": "For acute θ, sin θ = cos(90° − θ).",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Coordinate geometry",
    "equation": "d = √((x₂ − x₁)² + (y₂ − y₁)²) · midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2)",
    "notes": "The distance formula is the Pythagorean theorem on the coordinate grid.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Circle in the coordinate plane",
    "equation": "(x − h)² + (y − k)² = r²",
    "notes": "The center is (h, k). Complete both squares to read the center and radius from expanded form.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Arcs, sectors, and tangents",
    "equation": "Arc: rθ · sector area: r²θ/2 (θ in radians)",
    "notes": "With degrees, multiply circumference or area by θ/360. The radius to a point of tangency is perpendicular to the tangent. An inscribed angle is half its intercepted arc measure.",
    "provided": false
  },
  {
    "domain": "Geometry and Trigonometry",
    "title": "Unit circle",
    "equation": "(x, y) = (cos θ, sin θ)",
    "notes": "Measure θ from the positive x-axis. Tangent is sin θ/cos θ when cos θ ≠ 0.",
    "provided": false
  }
];
