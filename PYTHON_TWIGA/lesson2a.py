# list-a collection of  mutable items(can be changed or updated)
items=["Mazda","BMW","Porshe","Toyota","Surf"]
print(items)
                                 # accessing items in a list
print(items[1])
print(items[2])
print(items[3])
print(items[4])

                                           # slicing
# print from index 0-3
#there  is a minus 1
print(items[0:4])

# prit index 2-4
print(items[2:5])

# print from 0-3
print(items[0:4])

# print index 2 and above
print(items[2:])

# print index 1 and above
print(items[1:])

# print index 4 and below
print(items[:5])

# print index 3 and below
print(items[:4 ])
#  list are mutable, chnangable

# lets try to update list by appending bmw
items.append("BMW")

# print tp see the updated list.
print(items)

# adding to a specific position
items.insert(2,"Honda")
print(items)

# deleting an item
items.pop(3) #deleting by index
print(items)
# deleting by the name of the item

items.remove("Mazda")
print(items)
















