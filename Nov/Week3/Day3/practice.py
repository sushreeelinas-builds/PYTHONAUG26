# 1. Create a class called Employee and print employee name and salary.
# class Employee:
#     name ="Elina"
#     salary = 30000
    
# emp1 = Employee()
# emp2 = Employee()

# print(emp1.name)
# print(emp2.salary)    
    


# 2. Create a class called Student with a method display() that prints your name and course. 
# class student:
#     name = "Sushree"
#     course = "MCA"
    
#     def display(self):
#         print(self.name , self.course)
        
# stu1 = student()
# stu2 = student()

# print("name :",stu1.name)
# print("Course :",stu2.course)
    
    

# 3. Create a class called Car with a method start() that prints 'Car is starting'.
# class car:
#     name = "Thar"
#     price = 2000000
    
#     def start(self):
#         print("Car is starting")
        
# car1 = car()
        
# print(car1.name)
# print(car1.price)

# car1.start()


 
# 4. Create a class called Employee using a constructor that accepts name and salary.
# class Employee:
    
#     def __init__(self,name,salary):
#         self.name = name
#         self.salary = salary
#     def display(self):
#         print("Employee name :",self.name)
#         print("Employee salary :",self.salary)
        
# emp1 = Employee("Ravi",20000)
# emp2 = Employee("Rahul",45000)

# emp1.display()
# emp2.display()

 
# 5. Create two employee objects with different names and salaries using a constructor.

class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary


employee1 = Employee("Elina", 30000)
employee2 = Employee("Rahul", 45000)

print("Employee 1:")
print("Name:", employee1.name)
print("Salary:", employee1.salary)

print("\nEmployee 2:")
print("Name:", employee2.name)
print("Salary:", employee2.salary)



# 6. Create a class called Calculator with add(), sub(), multiply() and divide() methods.

# 7. Create a Bank class with a constructor and deposit(), withdraw() and check_balance() methods. 
# 8. Create a class called Rectangle with a constructor that accepts length and width.