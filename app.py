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
    try:
        data = request.get_json()
        username = data.get('name')
        score = data.get('score')
        db.addscore(username,score)
        return "uspjeh"
    except:
        return "greska"


@app.route('/api/get_score',methods=['GET'])
def getScore():
    try:
        scoreList = db.getScores()
        return jsonify(scoreList)
    except:
        return "greska"
    
@app.route('/leaderboard')
def leaderboard():
    return render_template('leaderboard.html')


if __name__ == '__main__':
    app.run(debug=True)