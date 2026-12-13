import sys, socket, select, json, base64

def send(value):
    print(json.dumps(value), flush=True)

sock = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_STREAM, socket.BTPROTO_RFCOMM)
sock.settimeout(15)
try:
    sock.connect((sys.argv[1], 1))
    sock.settimeout(None)
    send({"event": "connected"})
    while True:
        ready, _, _ = select.select([sock, sys.stdin], [], [])
        if sock in ready:
            data = sock.recv(4096)
            if not data: break
            send({"event": "data", "data": base64.b64encode(data).decode()})
        if sys.stdin in ready:
            line = sys.stdin.readline()
            if not line: break
            command = json.loads(line)
            if command.get("close"): break
            sock.sendall(base64.b64decode(command["data"], validate=True))
except Exception as exc:
    send({"event": "error", "message": str(exc)})
finally:
    sock.close()
    send({"event": "closed"})
