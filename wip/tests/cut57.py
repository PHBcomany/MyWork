# cut57.py <папка кадров> <папка подписей> <итог.mp4> [ширина] : собрать ролик для площадки. Сцены, переходы, подписи, заставка с названием в конце. 30 кадров в секунду, до 28 секунд
import sys, os, glob, subprocess, math
from PIL import Image
D, CAP, OUT = sys.argv[1:4]; W = int(sys.argv[4]) if len(sys.argv) > 4 else 1920; H = W * 9 // 16
# сцена, с какого кадра, сколько кадров
ORD = [('fire', 0, 104), ('ice', 2, 98), ('necro', 0, 104), ('town', 0, 80), ('home', 0, 84), ('arena', 0, 108), ('boss', 0, 140)]
END = 84; X = 8  # заставка и длина перехода в кадрах
tmp = os.path.join(os.path.dirname(OUT), 'end'); os.makedirs(tmp, exist_ok=True)
bg = Image.open('/tmp/qa/w57/art/pv2.png').convert('RGB'); ti = Image.open('/tmp/qa/w57/art/title.png').convert('RGBA'); BW, BH = bg.size
def ease(t): t = max(0., min(1., t)); return t * t * (3 - 2 * t)
for i in range(END):
    k = 1 + .075 * ease(i / (END - 1)); w, h = BW / k, BH / k; x0, y0 = (BW - w) / 2, (BH - h) * .42
    im = bg.transform((W, H), Image.AFFINE, (w / W, 0, x0, 0, h / H, y0), Image.BICUBIC)
    # тёмная подложка снизу и название
    a = ease((i - 10) / 16)
    if a > 0:
        sh = Image.new('L', (1, H)); 
        for y in range(H): sh.putpixel((0, y), int(255 * .72 * a * ease((y / H - .60) / .22)))
        im.paste((11, 6, 26), (0, 0), sh.resize((W, H)))
        s = (W * .60 / ti.width) * (1.10 - .10 * ease((i - 10) / 20)); t = ti.resize((int(ti.width * s), int(ti.height * s)), Image.LANCZOS); al = t.getchannel('A').point(lambda v: int(v * a)); t.putalpha(al)
        im.paste(t, ((W - t.width) // 2, int(H * .83 - t.height / 2)), t)
    im.save(f'{tmp}/end_{i:04d}.jpg', quality=95)
inp, flt, n = [], [], 0
for s, f0, c in ORD:
    have = len(glob.glob(f'{D}/{s}_*.jpg')); c = min(c, have - f0); assert c > 40, (s, have)
    inp += ['-framerate', '30', '-start_number', str(f0), '-i', f'{D}/{s}_%04d.jpg']; inp += ['-loop', '1', '-framerate', '30', '-t', f'{c / 30:.3f}', '-i', f'{CAP}/cap_{s}.png']
    L = c / 30; cs = W / 1920
    flt.append(f'[{2 * n}:v]trim=end_frame={c},setpts=PTS-STARTPTS,scale={W}:{H}:flags=lanczos,format=yuv420p,fps=30[v{n}]')
    flt.append(f'[{2 * n + 1}:v]scale=iw*{cs}:-1,format=rgba,fade=in:st=0.30:d=0.25:alpha=1,fade=out:st={L - .55:.3f}:d=0.25:alpha=1[c{n}]')
    flt.append(f"[v{n}][c{n}]overlay=x='{int(44 * cs)}-{int(60 * cs)}*pow(1-min(1,max(0,(t-0.30)/0.35)),3)':y={int(800 * cs)}:shortest=1,setsar=1[s{n}]"); n += 1
inp += ['-framerate', '30', '-i', f'{tmp}/end_%04d.jpg']; flt.append(f'[{2 * n}:v]format=yuv420p,setsar=1,fps=30[s{n}]')
lens = [min(c, len(glob.glob(f'{D}/{s}_*.jpg')) - f0) for s, f0, c in ORD] + [END]; cur, t = 's0', lens[0]
for i in range(1, len(lens)):
    off = (t - X) / 30; flt.append(f'[{cur}][s{i}]xfade=transition=fade:duration={X / 30:.4f}:offset={off:.4f}[x{i}]'); cur = f'x{i}'; t += lens[i] - X
flt.append(f'[{cur}]fade=in:st=0:d=0.25,fade=out:st={t / 30 - .4:.3f}:d=0.4,format=yuv420p[out]'); print('длина', round(t / 30, 2), 'с')
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', *inp, '-filter_complex', ';'.join(flt), '-map', '[out]', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '19', '-movflags', '+faststart', '-an', OUT], check=True); print(OUT, round(os.path.getsize(OUT) / 1e6, 1), 'МБ')
