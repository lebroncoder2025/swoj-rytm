"""Six A6 cards. Run from the repository root with python winter.py."""
import re
from math import sin,cos,pi
from random import Random
from xml.etree import ElementTree as ET
from fontTools.svgLib.path import parse_path
from fontTools.pens.basePen import BasePen
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from PIL import Image
import fitz,zxingcpp
import cards
from cards import W,H,out,milk,white,ink,gold,wine,red,green,pink,color,page,text,star,bow,matrix,url

X=W/2
fir=(.91,.46,.68,.49)
pine=(.7,.28,.59,.22)
sage=(.41,.10,.38,.04)
navy=(.98,.78,.40,.45)
blue=(.76,.46,.27,.12)
ice=(.14,.025,.02,0)
berry=(.12,.99,.78,.18)
plum=(.53,.81,.41,.42)
orchid=(.35,.47,.13,.06)
peach=(0,.32,.34,0)
blush=(0,.11,.08,0)
honey=(.025,.18,.52,0)
cream=(0,.045,.12,0)

class Pen(BasePen):
 def __init__(self,p):
  super().__init__(None)
  self.p=p
 def _moveTo(self,p):self.p.moveTo(*p)
 def _lineTo(self,p):self.p.lineTo(*p)
 def _curveToOne(self,a,b,d):self.p.curveTo(*a,*b,*d)
 def _closePath(self):self.p.close()

def dancer(n,y,h,tone,x=X):
 root=ET.parse(f'output/svg/{n:02}.svg').getroot()
 group=root.find('{*}g')
 c.saveState()
 color(tone)
 c.translate(x,y)
 c.scale(h/141,-h/141)
 c.translate(-160,-90)
 for name,nums in re.findall(r'(translate|scale)\(([^)]+)\)',group.get('transform')):
  if name=="scale":c.scale(float(nums),float(nums))
  else:c.translate(*map(float,nums.split()))
 for element in group:
  p=c.beginPath()
  parse_path(element.get('d'),Pen(p))
  c.drawPath(p,stroke=0,fill=1,fillMode=0)
 c.restoreState()

def disk(x,y,r,t):
 color(t)
 c.circle(x,y,r,stroke=0,fill=1)
def ring(x,y,r,t,w=.7):
 color(t)
 c.setLineWidth(w)
 c.circle(x,y,r)
def poly(t,*pts):
 color(t)
 p=c.beginPath()
 p.moveTo(*pts[0])
 for pt in pts[1:]:p.lineTo(*pt)
 p.close()
 c.drawPath(p,fill=1,stroke=0)
def flake(x,y,r,t):
 c.saveState()
 color(t)
 c.translate(x,y)
 c.setLineWidth(max(.52,r*.067))
 for i in range(6):
  c.line(0,0,0,r)
  for s in (-1,1):
   for j in (.47,.72):c.line(0,j*r,s*.17*r,(j+.18)*r)
  c.rotate(60)
 c.restoreState()
def snow(t,seed=5,ymin=182,avoid=0):
 rng=Random(seed)
 for i in range(155):
  x=rng.uniform(0,W)
  y=rng.uniform(ymin,H)
  if (x-X)**2+(y-290)**2<avoid**2:continue
  disk(x,y,rng.uniform(.36,1.22),t)
def twig(x,y,angle,l,t,leaf=False):
 c.saveState()
 c.translate(x,y)
 c.rotate(angle)
 color(t)
 c.setLineWidth(.9)
 c.line(0,0,l,0)
 count=6 if leaf else 21
 for k in range(count):
  for s in (-1,1):
   a=l*k/count
   c.saveState()
   c.translate(a,0)
   c.rotate(s*(42-18*k/count))
   h=l*(.27-.13*k/count)
   w=h*(.41 if leaf else .07)
   p=c.beginPath()
   p.moveTo(0,0)
   p.curveTo(h*.37,w,h*.7,w,h,0)
   p.curveTo(h*.7,-w,h*.37,-w,0,0)
   c.drawPath(p,fill=1,stroke=0)
   c.restoreState()
 c.restoreState()
def rim(t):
 color(t)
 c.setLineWidth(.7)
 c.rect(23,23,W-46,H-46)
def headline(y,t,t2,sz=38):
 color(t)
 text(y,'Twój prezent','serif',sz)
 color(t2)
 text(y-43,'to własne logo.','italic',sz+1)
def label(y,s,t):
 color(t)
 text(y,' '.join(s.upper()),'sans',8)
def sparkles(t,points):
 color(t)
 for x,y,r in points:star(x,y,r)
def ornament():
 page(fir)
 snow(gold,8,194,99)
 for side in (0,1):
  c.saveState()
  if side:c.translate(W,0);c.scale(-1,1)
  for x,y,a,l,t in [(-8,444,-22,122,pine),(-15,416,-57,113,pine),(2,450,-46,103,sage),(40,445,-19,76,gold),(-8,400,-54,86,sage),(-8,353,-56,70,pine)]:
   twig(x,y,a,l,t)
  for x,y in [(51,392),(22,363)]:
   for u,v in [(0,0),(6,2),(4,-5)]:disk(x+u,y+v,3.8,berry)
  c.restoreState()
 color(gold)
 c.line(X,H,X,386)
 c.roundRect(X-9,370,18,12,2,fill=1,stroke=0)
 ring(X,286,88,honey,1.3)
 ring(X,286,83,gold)
 bow(X,389,.52)
 dancer(23,286,135,honey)
 sparkles(honey,[(39,287,8),(267,324,9),(83,199,5),(245,227,6)])
 headline(139,milk,honey,40)
 label(47,'Kizomba pod choinką',milk)
def spruce(x,y,h,t):
 poly(t,(x-.03*h,y),(x+.03*h,y),(x,y+h))
 for i in range(4):
  b=y+h*(.07+.18*i)
  r=h*(.25-i*.047)
  poly(t,(x-r,b),(x,b+.4*h),(x+r,b))
def globe():
 page(ice)
 snow(white,31,0,103)
 for x,y,r in [(39,371,12),(67,415,8),(267,399,11),(278,219,10),(43,205,8),(32,44,9),(276,64,7)]:flake(x,y,r,blue)
 disk(X,294,102,white)
 disk(X,294,97,navy)
 c.saveState()
 p=c.beginPath()
 p.circle(X,294,97)
 c.clipPath(p,stroke=0)
 snow(white,17,200,67)
 disk(200,350,18,honey)
 disk(194,356,16,navy)
 for x,y,h in [(69,238,78),(83,237,59),(98,228,92),(211,220,68),(227,234,79),(244,235,88)]:spruce(x,y,h,blue)
 for x,y,h in [(81,222,70),(105,224,53),(219,216,62),(244,227,47)]:spruce(x,y,h,ice)
 color(white)
 c.ellipse(20,168,295,239,fill=1,stroke=0)
 color(ice)
 c.ellipse(60,163,239,226,fill=1,stroke=0)
 dancer(1,299,124,white)
 sparkles(honey,[(111,339,5),(182,367,4),(211,310,5),(142,375,3)])
 c.restoreState()
 ring(X,294,101,blue)
 poly(navy,(X-61,189),(X+61,189),(X+47,211),(X-47,211))
 color(gold)
 c.roundRect(X-65,185,130,6,3,fill=1,stroke=0)
 sparkles(honey,[(X,201,4),(X-13,201,2),(X+13,201,2)])
 headline(134,navy,blue,39)
 label(45,'Zatańczmy tej zimy',navy)
def wreath():
 page(milk)
 for r,t in [(106,gold),(103,sage)]:ring(X,288,r,t)
 for k in range(28):
  a=k*pi/14
  x,y=X+96*cos(a),288+96*sin(a)
  twig(x,y,90+k*180/14+(-5 if k%2 else 14),43,[pine,green,sage][k%3],True)
  if k%2==0:
   for u,v in [(0,0),(6,3),(6,-4)]:disk(x+u,y+v,3.5,berry)
  else:disk(x,y,2.4,gold)
 dancer(20,287,138,green)
 sparkles(gold,[(90,284,7),(212,337,5),(220,258,8),(109,337,4)])
 color(berry)
 bow(X,193,.52)
 headline(120,green,berry,37)
 label(42,'Na Święta i urodziny',green)
def guitar():
 page(berry)
 color(cream)
 text(371,'Twój prezent','serif',37)
 text(330,'to własne logo.','italic',39)
 for side in (0,1):
  c.saveState()
  if side:c.translate(W,0);c.scale(-1,1)
  for x,y,a,h in [(34,303,-90,82),(70,290,-90,107),(95,286,-90,78)]:
   color(honey)
   c.setLineWidth(.7)
   c.line(x,y,x,y-h)
   flake(x,y-h-10,10,honey)
  for i in range(5):
   color(honey)
   c.bezier(-9,344-i*7,19,290-i*7,65,283-i*7,122,285-i*7)
  for x,y in [(41,134),(62,104),(80,148),(29,88),(101,257)]:
   color(honey)
   star(x,y,5)
  c.restoreState()
 dancer(31,177,198,cream)
 color(honey)
 star(X,296,14,8)
 label(43,'Bachata na Gwiazdkę',cream)
def winter():
 page(plum)
 color(orchid)
 p=c.beginPath()
 p.moveTo(47,187)
 p.lineTo(47,282)
 p.curveTo(47,435,W-47,435,W-47,282)
 p.lineTo(W-47,187)
 p.close()
 c.saveState()
 c.clipPath(p,stroke=0)
 disk(X,285,164,orchid)
 snow(cream,42,199,78)
 disk(X,292,82,peach)
 for x,h in [(48,114),(63,136),(79,95),(94,60),(260,158),(246,125),(230,84),(213,70)]:spruce(x,185,h,plum)
 color(plum)
 c.ellipse(32,115,W-32,228,fill=1,stroke=0)
 dancer(30,300,123,plum)
 c.restoreState()
 color(honey)
 c.setLineWidth(1)
 c.drawPath(p,stroke=1)
 for x,y in [(31,273),(W-31,273),(62,387),(W-62,387)]:flake(x,y,10,honey)
 sparkles(cream,[(X,382,11),(118,375,3),(201,369,4),(104,357,3),(238,333,5)])
 for k in range(5):
  color(peach)
  c.bezier(64,207-k*2,117,193-k*3,181,222-k*2,256,209-k*3)
 headline(135,cream,peach,39)
 label(45,'Kizomba w śniegu',cream)
def record():
 page(blush)
 color(berry)
 for i in range(19):
  a=2*pi*i/19
  x,y=cos(a),sin(a)
  poly(cream,(X+104*x,283+104*y),(X+460*x,283+460*y),(X+460*cos(a+.15),283+460*sin(a+.15)))
 disk(X,283,117,blush)
 ring(X,283,111,berry,1.4)
 for i in range(16):
  a=2*pi*i/16
  x,y=X+98*cos(a),283+98*sin(a)
  if i==4:continue
  if i%4==0:flake(x,y,10,berry)
  elif i%2==0:disk(x,y,3,berry)
  else:sparkles(berry,[(x,y,6)])
 dancer(34,282,150,berry)
 color(wine)
 bow(X,396,.48)
 color(blush)
 c.rect(0,0,W,157,stroke=0,fill=1)
 headline(112,wine,berry,37)
 label(34,'Świąteczna bachata',wine)

designs=[
 ('05-bombka',ornament,fir,23,'Niech każda kizomba daje Ci tyle radości,','ile Ty dajesz ludziom na parkiecie.'),
 ('06-kula',globe,navy,1,'Życzę Ci ciepłych objęć, śniegu za oknem','i tańca do ostatniej piosenki.'),
 ('07-wianek',wreath,green,20,'Niech wśród świątecznych spotkań znajdzie','się też czas na Twoją ukochaną kizombę.'),
 ('08-gitara',guitar,berry,31,'Niech każda nowa lekcja bachaty przynosi','Ci tyle frajdy, co pierwszy udany obrót.'),
 ('09-zmierzch',winter,plum,30,'Życzę Ci chwil tak spokojnych jak cisza','tuż przed pierwszym krokiem we dwoje.'),
 ('10-winyl',record,wine,34,'Życzę Ci piosenek, które puszczasz od nowa,','bo jeden taniec to za mało.')]
def back(tone,n,line1,line2):
 page(milk)
 color(tone)
 for x in (38,W-38):flake(x,392,9,tone)
 dancer(n,379,53,tone)
 color(tone)
 text(319,'Na Święta i urodziny','italic',26)
 text(293,line1,size=10.4)
 text(278,line2,size=10.4)
 color(gold)
 c.line(88,258,145,258)
 c.line(W-145,258,W-88,258)
 star(X,258,4)
 color(tone)
 for i,s in enumerate(['Każda pasja zasługuje na swój wyjątkowy','znak. Stwórzmy wspólnie coś, co będzie','odzwierciedleniem Ciebie, Twojej energii','i miłości do tańca.']):
  text(230-15*i,s,size=10.6)
 text(42,'Zeskanuj kod QR i odkryj swój prezent.',size=10)
 size=30*mm
 x=(W-size)/2
 color(white)
 c.rect(x,72,size,size,stroke=0,fill=1)
 color(ink)
 d=size/len(matrix)
 for row,values in enumerate(matrix):
  for col,on in enumerate(values):
   if on:c.rect(x+col*d,72+size-(row+1)*d,d+.012,d+.012,fill=1,stroke=0)
 for side in (0,1):
  c.saveState()
  if side:c.translate(W,0);c.scale(-1,1)
  twig(-8,78,33,69,tone,True)
  twig(-7,116,14,53,sage,True)
  for u,v in [(0,0),(5,5),(7,-2)]:disk(43+u,111+v,3.5,berry)
  c.restoreState()

if __name__=='__main__':
 sheets=[Image.new('RGB',(3*337,2*459),'#e0dbd4') for i in range(2)]
 for j,(name,front,tone,n,l1,l2) in enumerate(designs):
  path=str(out/name)+'.pdf'
  c=cards.c=Canvas(path,pagesize=(W,H),trimBox=(3*mm,3*mm,W-3*mm,H-3*mm),bleedBox=(0,0,W,H),enforceColorSpace='CMYK',initialFontName='sans')
  c.setTitle('Swój rytm / '+name)
  front()
  c.showPage()
  back(tone,n,l1,l2)
  c.showPage()
  c.save()
  doc=fitz.open(path)
  assert len(doc)==2
  for i,p in enumerate(doc):
   for box,w,h in [(p.trimbox,105,148),(p.bleedbox,111,154)]:
    assert abs(box.width/mm-w)<.01 and abs(box.height/mm-h)<.01
   assert not p.get_images()
   for block in p.get_text('blocks'):
    assert min(block[0],block[1],W-block[2],H-block[3])>=8*mm,block
   pix=p.get_pixmap(dpi=300)
   im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
   im.save('output/'+name+['-front','-tyl'][i]+'.png',dpi=(300,300))
   pix=p.get_pixmap(dpi=216,clip=p.trimbox)
   sheets[i].paste(Image.frombytes('RGB',(pix.width,pix.height),pix.samples).resize((315,444)),(11+337*(j%3),8+459*(j//3)))
   if i:
    for dpi in [150,300]:
     pix=p.get_pixmap(dpi=dpi,clip=p.trimbox)
     code=zxingcpp.read_barcode(Image.frombytes('RGB',(pix.width,pix.height),pix.samples))
     assert code and code.text==url
  print(name,'OK')
 for i,s in enumerate(sheets):s.save('output/swieta'+['','-tyl'][i]+'.jpg',quality=96)
