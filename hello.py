def hello(to ="world"):
    print("Hello,", to)
    

name = input("What is your name? ").strip().title()

first, last = name.split(" ")

print("Hello,",name)

name = input("What is your name? ").strip().title()
hello(name)