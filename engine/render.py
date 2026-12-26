import sys,base64,subprocess,time,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
mode=sys.argv[1]  # s <seconds...> = preview stills in st/ ; r <from-to frames...> = segments in seg/
os.makedirs("st",exist_ok=True);os.makedirs("seg",exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=os.path.dirname(os.path.abspath(__file__))));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page()
    pg.on('console',lambda m:None if 'GL Driver' in m.text else print(m.text[:300]));pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'+os.environ.get('QS',''));pg.wait_for_function('window.ready',timeout=25000)
    J=lambda n:base64.b64decode(pg.evaluate(f'(frame({n}),grab())').split(',')[1])
    if mode=='s':
        t=time.time()
        for x in sys.argv[2:]:
            open(f'st/{float(x):05.2f}.jpg','wb').write(J(int(float(x)*30)))
        print('per frame',(time.time()-t)/len(sys.argv[2:]))
    else:
        for seg in sys.argv[2:]:
            a,z=map(int,seg.split('-'));out=f'seg/{a:04d}.mp4'
            if os.path.exists(out):continue
            f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',f'seg/tmp{a}.mp4'],stdin=subprocess.PIPE)
            for n in range(a,z):f.stdin.write(J(n))
            f.stdin.close()
            if f.wait()==0:os.rename(f'seg/tmp{a}.mp4',out);print('done',seg,flush=True)
    b.close()
