import sqlite3

class leaderboard():

    def __init__(self):
        conn = sqlite3.connect('leaderboard.db')
        c = conn.cursor()
        c.execute("""
            CREATE TABLE IF NOT EXISTS scores(
                username TEXT   NOT NULL PRIMARY KEY,
                score INTEGER
            );

        """)
        conn.commit()
        conn.close()

    def addscore(self,username,score):
        conn = sqlite3.connect('leaderboard.db')
        c = conn.cursor()
        c.execute('INSERT OR REPLACE INTO scores (username,score) VALUES (?,?) ',(username,score))
        conn.commit() 
        conn.close()

    def getScores(self):
        conn = sqlite3.connect('leaderboard.db')
        c = conn.cursor()
        c.execute("SELECT * FROM scores;")
        scores = c.fetchall()
        conn.commit()
        conn.close()
        return scores