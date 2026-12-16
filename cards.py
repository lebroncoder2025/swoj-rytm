from pathlib import Path
from io import BytesIO
from math import sin,cos,pi
from fontTools.ttLib import TTFont as Font
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFont,stringWidth
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from PIL import Image
import qrcode,fitz,zxingcpp
from qrcode.image.svg import SvgPathImage
url='https://lebroncoder2025.github.io/swoj-rytm/'
out=Path('output/pdf')
out.mkdir(parents=True,exist_ok=True)
Path('qr').mkdir(exist_ok=True)
qr=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q,box_size=40,border=4)
qr.add_data(url)
qr.make()
qr.make_image().save('qr/prezent.png')
qr.make_image(image_factory=SvgPathImage).save('qr/prezent.svg')
matrix=qr.get_matrix()
for f in ['serif','italic','sans']:
 t=Font('assets/'+f+'.woff2')
 t.flavor=None
 buf=BytesIO()
 t.save(buf)
 buf.seek(0)
 registerFont(TTFont(f,buf))
W,H=111*mm,154*mm
white=(0,0,0,0)
ink=(0,0,0,1)
green=(.88,.43,.69,.52)
gold=(.14,.28,.66,.05)
milk=(0,.025,.07,0)
wine=(.23,.96,.6,.35)
pink=(0,.29,.26,0)
red=(.04,.83,.8,.02)
def color(v):
 c.setFillColorCMYK(*v)
 c.setStrokeColorCMYK(*v)
def page(bg):
 color(bg)
 c.rect(0,0,W,H,fill=1,stroke=0)
 c.setLineWidth(.65)
def text(y,s,f='sans',size=10,x=W/2,left=False):
 c.setFont(f,size)
 assert stringWidth(s,f,size)<W-50,s
 (c.drawString if left else c.drawCentredString)(x,y,s)
def star(x,y,r,n=4):
 p=c.beginPath()
 for i in range(2*n):
  a=i*pi/n
  k=r*(.22 if i%2 else 1)
  (p.lineTo if i else p.moveTo)(x+cos(a)*k,y+sin(a)*k)
 p.close()
 c.drawPath(p,fill=1,stroke=0)
def rosette(x,y,r):
 c.saveState()
 c.translate(x,y)
 for i in range(12):
  c.ellipse(-r*.21,0,r*.21,r)
  c.rotate(30)
 star(0,0,r*.46,8)
 c.restoreState()
def bow(x,y,k):
 c.saveState()
 c.translate(x,y)
 c.scale(k,k)
 for side in [1,-1]:
  c.saveState()
  c.scale(side,1)
  p=c.beginPath()
  p.moveTo(0,0)
  p.curveTo(34,58,77,26,38,7)
  p.curveTo(72,36,30,39,0,0)
  p.moveTo(0,0)
  p.curveTo(10,-6,32,1,44,12)
  p.curveTo(42,0,22,-9,0,0)
  p.moveTo(0,0)
  p.curveTo(25,-5,7,-46,55,-39)
  p.lineTo(42,-48)
  p.lineTo(46,-55)
  p.curveTo(6,-53,18,-15,0,0)
  c.drawPath(p,fill=1,stroke=0)
  c.restoreState()
 c.restoreState()
if __name__ == '__main__':
 sheet=Image.new('RGB',(1260,874),'white')
 for j,(name,bg,fg,accent) in enumerate([('01-zloto',green,milk,gold),('02-ruch',wine,milk,pink),('03-pauza',milk,ink,red),('04-wstazka',pink,wine,red)]):
  path=str(out/name)+'.pdf'
  c=Canvas(path,pagesize=(W,H),trimBox=(3*mm,3*mm,W-3*mm,H-3*mm),bleedBox=(0,0,W,H),enforceColorSpace='CMYK',initialFontName='sans')
  c.setTitle('Swój rytm / '+name)
  page(bg)
  color(accent)
  if j==0:
   c.rect(22,22,W-44,H-44)
   c.line(W/2,H-22,W/2,360)
   rosette(W/2,306,54)
   for a,b,r in [(79,316,7),(237,278,6),(211,355,4),(113,244,4)]:star(a,b,r)
   color(fg)
   text(184,'Twój prezent','serif',39)
   text(139,'to własne logo.','italic',40)
   color(gold)
   text(60,'N A   Ś W I Ę T A   I   U R O D Z I N Y',size=8)
  elif j==1:
   for i in range(16):
    c.bezier(-10,256+i*5,130,135+i*4,206,425-i*9,350,380-i*6)
   color(fg)
   c.circle(150,346,10,fill=1,stroke=0)
   p=c.beginPath()
   p.moveTo(51,361)
   p.curveTo(148,284,198,350,243,412)
   p.curveTo(213,341,123,314,211,274)
   p.curveTo(232,264,267,255,305,284)
   p.curveTo(200,191,197,355,34,170)
   p.curveTo(121,311,202,282,51,361)
   c.drawPath(p,fill=1,stroke=0)
   text(130,'Twój prezent','italic',43)
   text(85,'to własne logo.','serif',38)
   text(41,'W   T W O I M   R Y T M I E',size=8)
  elif j==2:
   text(384,'D L A   C I E B I E',size=8,x=34,left=True)
   c.circle(263,388,10,stroke=0,fill=1)
   for i in range(8):
    c.saveState()
    c.translate(209,279)
    c.rotate(13*i)
    c.ellipse(-82,-21,82,21)
    c.restoreState()
   color(fg)
   for i,s in enumerate(['Twój prezent','to własne','logo.']):
    text(155-49*i,s,'sans' if i<2 else 'italic',37 if i<2 else 54,x=32,left=True)
  else:
   c.setLineWidth(4)
   for i in range(6):
    c.bezier(-20,404-i*6,85,333-i*5,209,452-i*5,347,380-i*5)
    c.bezier(-20,32+i*6,86,-6+i*5,246,95+i*5,347,33+i*5)
   bow(W/2,300,1.12)
   for x,y,r in [(60,301,11),(251,268,9),(226,331,5),(88,256,5)]:star(x,y,r)
   color(fg)
   text(196,'Twój prezent','serif',40)
   text(150,'to własne logo.','italic',40)
   text(100,'Podwójna okazja do świętowania!',size=11)
  c.showPage()
  page(milk if j!=3 else pink)
  color([green,wine,ink,wine][j])
  if j==0:rosette(W/2,385,20)
  if j==1:
   for i in range(6):c.bezier(94,380+i*3,149,344+i*4,158,418-i*3,220,387-i*2)
  if j==2:star(W/2,386,16,8)
  if j==3:bow(W/2,389,.48)
  text(329,'Na Święta i urodziny','italic',26)
  text(304,['życzę Ci blasku na każdy dzień.','niech każdy dzień ma swój rytm!','znajdź chwilę tylko dla siebie.','niech radość porwie Cię do tańca!'][j],size=11)
  for i,s in enumerate(['Każda pasja zasługuje na swój wyjątkowy','znak. Stwórzmy wspólnie coś, co będzie','odzwierciedleniem Ciebie, Twojej energii','i miłości do tańca.']):
   text(256-17*i,s,size=11)
  text(48,'Zeskanuj kod QR i odkryj swój prezent.',size=10)
  size=30*mm
  x=(W-size)/2
  color(white)
  c.rect(x,80,size,size,stroke=0,fill=1)
  color(ink)
  d=size/len(matrix)
  for row,values in enumerate(matrix):
   for col,on in enumerate(values):
    if on:c.rect(x+col*d,80+size-(row+1)*d,d+.012,d+.012,fill=1,stroke=0)
  c.showPage()
  c.save()
  doc=fitz.open(path)
  assert len(doc)==2
  for i,pagepdf in enumerate(doc):
   assert abs(pagepdf.trimbox.width/mm-105)<.01 and abs(pagepdf.trimbox.height/mm-148)<.01
   assert abs(pagepdf.bleedbox.width/mm-111)<.01
   pix=pagepdf.get_pixmap(dpi=300)
   im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
   im.save('output/'+name+['-front','-tyl'][i]+'.png',dpi=(300,300))
   sheet.paste(im.resize((315,437)),(315*j,437*i))
   if i:
    for dpi in [150,300]:
     pix=pagepdf.get_pixmap(dpi=dpi,clip=pagepdf.trimbox)
     assert zxingcpp.read_barcode(Image.frombytes('RGB',(pix.width,pix.height),pix.samples)).text==url
  print(name,'OK')
 sheet.save('output/kartki.jpg',quality=95)
 assert zxingcpp.read_barcode(Image.open('qr/prezent.png').convert('RGB')).text==url