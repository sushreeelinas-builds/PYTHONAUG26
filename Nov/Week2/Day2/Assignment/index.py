## Operators

# 1. Write a program to add two numbers.
# x=16
# y=30
# print(x+y)

# 2. Write a program to calculate the remainder of two numbers.
# x=3
# y=20
# print(20%3)

# 3. Write a program to calculate the square of a number.
# print(3**2)

# 4. Write a program to compare two numbers.
# x=7
# y=10
# print(x>y)

# 5. Write a program to check whether a number is between 10 and 50 using logical operators.
# x=38
# print(x>10 and x<50 )


## Conditional Statements

# 1. Write a program to check whether a number is positive or negative.
# num=35
# if num>=0:
#     print("Posivite")
# else:
#     print("Negative")

# 2. Write a program to check whether a number is even or odd.
# num=27
# if num % 2 == 0:
#     print("even")
# else:
#     print("odd")

# 3. Write a program to check voting eligibility.
# age=30
# if age>=18:
#     print("Eligibile to vote")

    
# 4. Write a program to find the largest of two numbers.
# x=55
# y=30
# if x>y:
#     print("x is larger")
# else:
#     print("y is larger")

# 5. Write a program to calculate grades based on marks.
# mark=66
# if mark >= 80:
#     print("Grade A")
# elif mark >= 70:
#     print("Grade B")
# elif mark >= 50:
#     print("Grade C")
# else:
#     print("Fail")

# 6. Write a program to check whether a number is positive, negative, or zero.
# num=-25
# if num >=0:
#     print("Positive")
# elif num <0:
#     print("Negative")
# else:
#     print("Zero")

# 7. Write a program to create a simple calculator using `if-elif-else`.
# x = 20
# y = 30

# operator = input("Enter operator (+, -, *, /): ")

# if operator == "+":
#     print("Addition =", x + y)

# elif operator == "-":
#     print("Subtraction =", x - y)

# elif operator == "*":
#     print("Multiplication =", x * y)

# elif operator == "/":
#         print("Division =", x / y)

# else:
#     print("Invalid")


# 8. ake a password as input. If the password is "python123", print "Login Successful"; otherwise, print "Invalid Password".
# password = input("Enter your password :")

# if password == "python123":
#     print("Login Successful")
# else :
#     print("Invalid Password")

# 9.Leap Year
# Write a program to check whether a given year is a leap year.

year = int(input("Enter the year: "))

if year % 400 == 0:
    print("Leap year")
elif year % 100 == 0:
    print("Not a leap year")
elif year % 4 == 0:
    print("Leap year")
else:
    print("Not a leap year")



    




## Loops

# 1. Print numbers from 1 to 10 using a `for` loop.
# for i in range(1,11):
#     print(i)

# 2. Print numbers from 10 to 1 using a `while` loop.
# i=10
# while i >= 1:
#     print(i)
#     i -= 1

# 3. Print even numbers from 2 to 20.
# for i in range(2,21,2):
#     print(i)

# 4. Print odd numbers from 1 to 20.
# for i in range(1,21,2):
#     print(i)

# 5. Print the multiplication table of any number.
# num=2
# for i in range(1,11):
#     print(i*num)
    

# 6. Print numbers from 5 to 25 with a step of 5.
# for i in range(5,26,5):
#     print(i)

# 7. Print numbers in reverse order from 5 to 1.
# for i in range(5,0,-1):
#     print(i)

# 8. Calculate the sum of numbers from 1 to 10.



# 9. Print the following pattern:
# 1
# 2
# 3
# 4
# 5
# for i in range(1,6):
#     print(i)

# 10. Print the following pattern:
# *
# **
# ***
# ****
# *****
# for i in range(1, 6):
#     for j in range(i):
#         print("*", end="")
#     print()
