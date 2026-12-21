from flask import Flask, render_template,redirect,request,jsonify
from database import leaderboard
app = Flask(__name__)

db = leaderboard()

@app.route('/')
def home():
    return render_template('index.html')

#api za slanje podataka na server
@app.route('/api/save_score', methods=['POST'])
def saveScore():
    if request.method == 'POST':
        pass
        #db.addscore()
    else:
        pass

@app.route('/leaderboard')
def leaderboard():
    return render_template('leaderboard.html')


if __name__ == '__main__':
    app.run(debug=True)