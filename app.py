from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql

app = Flask(__name__)
CORS(app)

# === 数据库配置 ===
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': '921269481',
    'database': 'menu_db',
    'charset': 'utf8mb4'
}


# === 建立数据库连接函数 ===
def get_db_connection():
    return pymysql.connect(**db_config)


# === 图表数据接口 ===
@app.route('/api/chart-data')
def chart_data():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT name, value FROM chart_data")
    rows = cursor.fetchall()
    cursor.close()
    conn.close()

    x_data = [row[0] for row in rows]
    y_data = [row[1] for row in rows]

    return jsonify({
        'xAxis': x_data,
        'series': y_data
    })


# === 登录接口 ===
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE username=%s AND password=%s", (username, password))
    result = cursor.fetchone() # 查询是否存在这个用户名和密码
    cursor.close()
    conn.close()

    if result:
        return jsonify({'success': True})
    else:
        return jsonify({'success': False})


# === 注册接口 ===
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = get_db_connection()
    cursor = conn.cursor()


    cursor.execute("SELECT * FROM users WHERE username=%s", (username,))
    if cursor.fetchone(): # 检查用户名是否存在
        cursor.close()
        conn.close()
        return jsonify({'success': False, 'message': '用户名已存在'})


    cursor.execute("INSERT INTO users (username, password) VALUES (%s, %s)", (username, password))  # 插入新用户
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True})


if __name__ == '__main__':
    app.run(debug=True)
