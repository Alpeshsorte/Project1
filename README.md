1. Stack (Data Structure)
What is a Stack?

A Stack is a linear data structure that follows the LIFO (Last In, First Out) principle.

This means:

The last element added is the first element removed.

Real-life Example

Imagine a stack of plates.

      Plate 4  ← Top
      Plate 3
      Plate 2
      Plate 1
You always place a new plate on the top.
You always remove the top plate first.

This is exactly how a stack works.

Stack Operations
1. Push

Adds an element to the top.

Before

Top
↓

10
20

Push(30)

After

Top
↓

30
10
20

Python

stack = []

stack.append(10)
stack.append(20)
stack.append(30)

print(stack)

Output

[10, 20, 30]
2. Pop

Removes the top element.

stack = [10,20,30]

stack.pop()

print(stack)

Output

[10,20]

Removed element

30
3. Peek (Top)

See the top element without removing it.

stack = [10,20,30]

print(stack[-1])

Output

30
4. isEmpty
stack=[]

if not stack:
    print("Empty")

Output

Empty
Complete Stack Example
stack = []

# Push
stack.append(10)
stack.append(20)
stack.append(30)

print("Stack:", stack)

# Peek
print("Top:", stack[-1])

# Pop
removed = stack.pop()

print("Removed:", removed)
print("Stack:", stack)

Output

Stack: [10, 20, 30]
Top: 30
Removed: 30
Stack: [10, 20]
Time Complexity
Operation	Time
Push	O(1)
Pop	O(1)
Peek	O(1)
Search	O(n)
Applications of Stack
Function calls (Call Stack)
Undo/Redo feature
Browser Back button
Expression evaluation
Parentheses matching
DFS (Depth First Search)
Interview Questions on Stack
Q1. What is a Stack?

Answer:
A stack is a linear data structure that follows the LIFO (Last In, First Out) principle, where the last inserted element is removed first.

Q2. Which Python data type is commonly used as a stack?

Answer:

list

using

append()

pop()
Q3. Why is push O(1)?

Because adding an element to the end of a list is generally a constant-time operation.

2. Binary Search
What is Binary Search?

Binary Search is a searching algorithm used to find an element in a sorted array or list.

Instead of checking every element one by one, it repeatedly divides the search space into half.

Important Rule

Binary Search works only on sorted data.

Example

[10,20,30,40,50,60,70]

Not

[40,10,60,20]
Linear Search vs Binary Search

Suppose we want to find 60.

Linear Search

10 → 20 → 30 → 40 → 50 → 60

Checks one by one.

Binary Search

10 20 30 40 50 60 70
         ↑
      Middle = 40

Since

60 > 40

Ignore the left half.

Now search

50 60 70

Middle

60

Found.

Only 2 comparisons.

Binary Search Steps

Array

[10,20,30,40,50,60,70]

Find

60

Step 1

Low = 0

High = 6

Middle = (0+6)//2 = 3

40

Since

60 > 40

Search right.

Step 2

Low = 4

High = 6

Middle = (4+6)//2 = 5

60

Found.

Binary Search Code
def binary_search(arr, target):

    low = 0
    high = len(arr)-1

    while low <= high:

        mid = (low+high)//2

        if arr[mid] == target:
            return mid

        elif arr[mid] < target:
            low = mid+1

        else:
            high = mid-1

    return -1


numbers = [10,20,30,40,50,60,70]

print(binary_search(numbers,60))

Output

5

Because

60

is at index

5
Dry Run

Find

70

Initial

Low=0

High=6

Mid=3

40

70 > 40

Move right

Low=4

High=6

Mid

5

60

70 > 60

Move right

Low=6

High=6

Mid

6

70

Found.

Time Complexity
Algorithm	Best	Worst
Linear Search	O(1)	O(n)
Binary Search	O(1)	O(log n)

Binary Search is much faster for large sorted datasets.

Applications of Binary Search
Searching in sorted arrays
Database indexing
Finding values in large datasets
Search suggestions
Competitive programming
Common Interview Questions
Q1. What is Binary Search?

Answer: Binary Search is an algorithm that searches for an element in a sorted array by repeatedly dividing the search space into half until the element is found or the search space becomes empty.

Q2. What is the condition for using Binary Search?

Answer: The array or list must be sorted.

Q3. Why is Binary Search faster than Linear Search?

Answer: Binary Search eliminates half of the remaining elements in each step, giving it a time complexity of O(log n), while Linear Search checks elements one by one with a worst-case time complexity of O(n).

Q4. What does mid = (low + high) // 2 do?

Answer: It calculates the index of the middle element between the low and high indices.

Quick Revision
Stack
LIFO (Last In, First Out)

Push  → append()

Pop   → pop()

Peek  → stack[-1]

Time:
Push → O(1)
Pop → O(1)
Peek → O(1)
Binary Search
Works only on sorted data

Low = 0
High = n-1

Mid = (Low + High)//2

Target > Mid → Search right

Target < Mid → Search left

Target == Mid → Found

Time Complexity: O(log n)
