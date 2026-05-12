# premuim rates
grossincome=float(input("MonthlyContribution :"))

if grossincome<0:
  print("invalid")
elif grossincome >0 and grossincome <=5999:
 print("150.00")
elif grossincome >=6000 and grossincome <=7999:
  print("300.00")
elif grossincome >=8000 and grossincome <=11999:
  print("400.00")
elif grossincome >=12000 and grossincome <=11999:
  print("500.00")
elif grossincome >=15000 and grossincome <=19999:
  print("600.00")
elif grossincome >=20000 and grossincome <=24999:
  print("750.00")
elif grossincome >=25000 and grossincome <=29999:
  print("850.00")
elif grossincome >=30000 and grossincome <=49999:
  print("1000.00")
elif grossincome >=50000 and grossincome <=99999:
  print("1500.00")
else:
  print("2000.00")

