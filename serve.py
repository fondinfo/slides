#!/usr/bin/env python3
import os, sys, webbrowser, http.server as hs, socketserver as ss

class SimpleHTTPRequestHandler(hs.SimpleHTTPRequestHandler):

    def translate_path(self, path):
        local = super().translate_path(path)
        clean = path.split("?", 1)[0]
        if not os.path.exists(local) and clean.startswith("/images/"):
            alt = os.path.abspath(os.path.join("..", clean.lstrip("/")))
            if os.path.exists(alt):
                return alt
        return local

    def do_GET(self):
        clean = self.path.split("?", 1)[0]
        if not os.path.exists(self.translate_path(clean)):
            self.path = "/404.html"
        super().do_GET()
            
# open tmp.html in the default browser
path = sys.argv[1] if len(sys.argv) > 1 else ""
path = path[4:] if path.startswith("mdp/") else path
webbrowser.open("http://127.0.0.1:8000/" + path)

# minimal web server, for files in current dir
ss.TCPServer.allow_reuse_address = True
httpd = ss.TCPServer(("", 8000), SimpleHTTPRequestHandler)
print("serving at port", 8000)
httpd.serve_forever()

