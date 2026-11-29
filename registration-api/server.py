from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse
import json, re, sqlite3, os, datetime
from pathlib import Path
DB = Path(__file__).resolve().parent / 'registrations.sqlite3'
PORT = int(os.getenv('REGISTRATION_PORT', '8765'))
class Handler(BaseHTTPRequestHandler):
    def respond(self, status, data):
        body = json.dumps(data).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin', os.getenv('ALLOWED_ORIGIN', 'http://127.0.0.1:5173'))
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers(); self.wfile.write(body)
    def do_OPTIONS(self): self.respond(204, {})
    def do_GET(self):
        if urlparse(self.path).path == '/health': self.respond(200, {'status':'ok','service':'vortex-school-registration'})
        else: self.respond(404, {'error':'Not found'})
    def do_POST(self):
        if urlparse(self.path).path != '/api/register': return self.respond(404, {'error':'Not found'})
        try:
            length=int(self.headers.get('Content-Length','0'))
            if not 1 <= length <= 8192: return self.respond(413, {'error':'Invalid request size'})
            payload=json.loads(self.rfile.read(length))
            if not isinstance(payload, dict): raise ValueError('JSON object required')
        except (ValueError, json.JSONDecodeError): return self.respond(400, {'error':'Malformed JSON'})
        name=str(payload.get('name','')).strip()
        email=str(payload.get('email','')).strip().lower()
        organisation=str(payload.get('organisation','')).strip()
        consent=payload.get('consent')
        errors={}
        if not 2 <= len(name) <= 90: errors['name']='Name must contain 2 to 90 characters'
        if len(email)>254 or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',email): errors['email']='Enter a valid email address'
        if len(organisation)>120: errors['organisation']='Organisation is too long'
        if consent is not True: errors['consent']='Consent is required'
        if errors: return self.respond(422, {'errors':errors})
        with sqlite3.connect(DB) as db:
            cur=db.execute('INSERT INTO registrations(name,email,organisation,consent,created_at) VALUES(?,?,?,?,?)', (name,email,organisation,1,datetime.datetime.now(datetime.timezone.utc).isoformat()))
        self.respond(201, {'status':'recorded','registration_id':cur.lastrowid})
if __name__=='__main__':
    with sqlite3.connect(DB) as db: db.execute('CREATE TABLE IF NOT EXISTS registrations (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, organisation TEXT, consent INTEGER NOT NULL, created_at TEXT NOT NULL)')
    print(f'Listening at http://127.0.0.1:{PORT}',flush=True)
    ThreadingHTTPServer(('127.0.0.1',PORT),Handler).serve_forever()
