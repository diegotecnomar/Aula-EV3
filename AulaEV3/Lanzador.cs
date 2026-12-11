using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;

internal static class AulaLauncher
{
    private static readonly Dictionary<string, string> ContentTypes =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
            {".html", "text/html; charset=utf-8"}, {".js", "text/javascript; charset=utf-8"},
            {".css", "text/css; charset=utf-8"}, {".json", "application/json"},
            {".svg", "image/svg+xml"}, {".png", "image/png"}, {".gif", "image/gif"},
            {".pdf", "application/pdf"}, {".mp3", "audio/mpeg"}, {".txt", "text/plain; charset=utf-8"}
        };

    private static void Main(string[] args)
    {
        string root = Path.GetFullPath(Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "dist")) + Path.DirectorySeparatorChar;
        var listener = new TcpListener(IPAddress.Loopback, 8765);
        try {
            listener.Start();
            const string address = "http://localhost:8765/";
            Console.WriteLine("Aula EV3: " + address);
            Console.WriteLine("Pulsa Ctrl+C para cerrar Aula EV3.");
            if (Array.IndexOf(args, "--sin-abrir") < 0) {
                try { Process.Start(address); } catch (Exception) { Console.WriteLine("Abre la direccion en Chrome o Chromium."); }
            }
            while (true) {
                TcpClient client = listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(delegate { Serve(client, root); });
            }
        } catch (SocketException e) {
            Console.Error.WriteLine("No se pudo iniciar Aula EV3 en el puerto 8765: " + e.Message);
            Environment.ExitCode = 1;
        } finally { listener.Stop(); }
    }

    private static void Serve(TcpClient client, string root)
    {
        using (client) {
            try {
                client.ReceiveTimeout = 4000;
                client.SendTimeout = 5000;
                NetworkStream stream = client.GetStream();
                var reader = new StreamReader(stream, Encoding.ASCII);
                string request = reader.ReadLine();
                if (request == null) { return; }
                string[] fields = request.Split(' ');
                if (fields.Length != 3 || (fields[0] != "GET" && fields[0] != "HEAD")) { return; }
                string target = Uri.UnescapeDataString(fields[1].Split('?')[0]).TrimStart('/');
                if (target.Length == 0) { target = "index.html"; }
                string file = Path.GetFullPath(Path.Combine(root, target));
                bool found = file.StartsWith(root, StringComparison.OrdinalIgnoreCase) && File.Exists(file);
                string type;
                if (!ContentTypes.TryGetValue(Path.GetExtension(file), out type)) { type = "application/octet-stream"; }
                byte[] body = found ? File.ReadAllBytes(file) : new byte[0];
                string status = found ? "200 OK" : "404 Not Found";
                string header = "HTTP/1.1 " + status + "\r\nContent-Type: " + type
                    + "\r\nContent-Length: " + body.Length
                    + "\r\nPermissions-Policy: hid=(self), serial=(self)\r\nConnection: close\r\n\r\n";
                byte[] bytes = Encoding.ASCII.GetBytes(header);
                stream.Write(bytes, 0, bytes.Length);
                if (fields[0] == "GET") { stream.Write(body, 0, body.Length); }
            } catch (IOException) {
            } catch (ArgumentException) {
            } catch (SocketException) {}
        }
    }
}
