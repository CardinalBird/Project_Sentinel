# Good use of functions! Do you know why we typically define a main() function instead of putting all the code at the top level? 
# Is main a special keyword in Python or just a convention?
def main():
    # what happens if user enters  a letter or non integer, what can we add to keep it from crashing? 
    x = int(input('What is X? ')) 
    print('X squared is', square(x)) 

def square(n):
   return n * n # why return instead of print (think reusability, and testability) , not saying return is wrong just to think through this. 

# what happens if we removed this main? what happens if another Python file imported it, what can we add to this line so it exports and imports
# more cleanly? 
main()
