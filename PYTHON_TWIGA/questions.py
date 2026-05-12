# allows user to log in on 3 attempts.
username='admin'
password=1234

for attempts in range(1,4):
    username=input("Enter username: ")
    password=input("Enter password")
    if username==username and password:
        print("log in successful")
        break
    else:
        print("invalid details")
else:
    print("account locked")

    
        



