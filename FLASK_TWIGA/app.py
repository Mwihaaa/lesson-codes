# flask application
from flask import * 

# create a flask application
app=Flask(__name__)
# DEFINE A ROUTE OR AN ENDPOINT
# the end point in a web application corresponds with to the specific function

                        # home route
@app.route('/api/home')     
def home():
    return jsonify({'message':'welocome to home api'})
# run the app if its exceuted directly
# RESTful API-THEY USE HTTP METHOD

                        # PRODUCT ROUTE
@app.route('/api/product')
def product():
    return jsonify({'message': 'welcome to product endpoint'})

                        # ADD TWO NUMBERS
@app.route('/api/calc',methods=['POST'])
def calc():
    num1=request.form['num1']
    num2=request.form['num2']
    sum=int(num1) + int(num2)
    # retun dictionary
    return jsonify({'answer': sum})

                    #   contact route
@app.route('/api/contact')
def contact():
    return jsonify({'message':'this is my contact'})

if __name__=='__main__':
    app.run(debug=True)

 









