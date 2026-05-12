# dictionary- is a data type thet store data in key and value pattern
person={
    'name': 'Mary',
    'age' :20,
    'complextion' :'chocolate',
    'height':'1.7',
    'career' :'doctor'
}
print(person)
print(person['name'])
print(person['complextion'])
print(person['height'])

# append
person['weight'] = 50.0
print(person)

# update
person['age'] = 50
print(person)

# remove
del person['complextion']
print(person)








