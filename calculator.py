# Good use of functions! Do you know why we typically define a main() function instead of putting all the code at the top level? 
# Is main a special keyword in Python or just a convention? Purely naming
def main():
    # what happens if user enters  a letter or non integer, what can we add to keep it from crashing? 
    # Errors out completely because it calls integer. Use except to catch the error and print something different. Adding now
    try:
        x = int(input('What is X? ')) 
        print('X squared is', square(x)) 
    except ValueError: 
        print('This is a invalid integer')

def square(n):
   return n * n # why return instead of print (think reusability, and testability) , not saying return is wrong just to think through this. 
# Return allows for the data to basically be held and not just shown up on screen like how print works. 

# what happens if we removed this main? what happens if another Python file imported it, what can we add to this line so it exports and imports
# more cleanly? 
#It would define all the variables but it wouldn't actually run. When it get's imported it would immediatly run. Upon research a cleaner import/export is calling via __name__
main()
