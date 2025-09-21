from flask import Flask, render_template, request,redirect,url_for,flash
import pymysql

app = Flask(__name__)
app.secret_key = '12'

def connect_to_db():
    return pymysql.connect(
      host='localhost',
      user='root',
      password='',
      database='',
      cursorclass=pymysql.cursors.DictCursor,
      ssl_disabled=True    
    )

@app.route("/")
def inicio():
     return render_template("index.html")


@app.route("/productos")
def productos():
     return render_template("productos.html")

@app.route("/ofertas")
def ofertas():
     return render_template("ofertas.html")

@app.route("/contacto")
def contacto():
     return render_template("contacto.html")

if __name__ ==  '__main__':
     app.run(debug=True,port=5001)
