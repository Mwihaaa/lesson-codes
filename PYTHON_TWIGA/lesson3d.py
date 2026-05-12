# marks grading system.
# ask the user to enter the marks
marks = float(input("enter students marks:"))
if marks  <= 0 or marks > 100:
    print("invalid marks")
elif marks > 0 and marks<= 30:
    print("You can do better")
elif marks >30 and marks <=50:
     print("pull up your socks")
elif marks >50 and marks <=80:
    print("work smart")
else:
    print("excellent")

