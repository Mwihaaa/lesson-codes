import pandas as pd
df=pd.read_csv("health_data.csv")
# print(df)
print("HealthBot: Hi! i am a simple bot aske me about anything or type quit to exit")
while True:
    # get the user input..

    user_text=input("\nYou").lower()#convert user input to small letters

    # chec k if the user wants to exit

    if user_text=="quit":
     print("HealthBot: Goodbye stay healthy")
     break

    # the liblarian loop

    found_answer=False
    # use a for loop to find keyword

    for index ,row in df.iterrows():
       
       #access the keywords column
       keyword_list=str(row['Keyword']).split(",")

       #    check for the keyword in that row
       for word in keyword_list:
           clean_word=word.strip().lower()# remove extra spaces and convert it to lowercase

          #    check if the keywod is in the users stattement
           if clean_word in user_text:
                print("HealthBot: ",row['Response'])
                found_answer=True
                break# after finding a matching keyword print the response and exit the loop 
           
       if found_answer:
            break #stop looking in other rows if we find a matching keyword
    # if we find nothing in whole csv
    if not found_answer:
       print("HealthBot: I dont have information on that topic. Try asking about something else")

       