// некромант: коса, черепной жезл, костяной посох, гримуар
Object.assign(PXI,{
scythe:DIA((t,d,x,y)=>{const X=x+.5,Y=y+.5,a=Math.hypot(X-7.2,Y-8.4),b=Math.hypot(X-8.3,Y-10.9),s=Math.round(10.6-(y-2)*.66);if(x>=9&&x<=11&&y>=1&&y<=3)return x===9||y===1?'d':'c';if(a<=7.9&&b>=7.4&&Y<9.6&&X<10.6)return b<8.4?'w':a>7?'b':'a';if(y>=3&&(x===s||x===s+1))return x===s?'n':'N';if((x===12&&y===1)||(x===12&&y===2)||(x===13&&y===2))return'l';return 0}),
skullwand:'......dd......|.....dccd.....|....llllll....|...llllllll...|...llllllllT..|...lcdllcdlT..|...lccllcclT..|...llllklllT..|....lklkllT...|....llklklT...|...nN.yyy.....|..nN..........|.nN...........|yN............',
bonestaff:DIA((t,d,x,y)=>{const X=x-9.4,Y=y-3.6,r=Math.hypot(X,Y),g=Math.atan2(Y,X);if(r<=2)return X+Y<-1?'w':X+Y<1?'d':'c';if(r>3&&r<=4.8&&!(g>-1.25&&g<-.32))return(Math.floor(g*2.6+20)%2)?'l':'T';if(t<=-1&&t>=-13){if(d===0||d===1)return((t%3)+3)%3===0?'T':d?'t':'l';if(((t%6)+6)%6===1&&(d===-2||d===3))return'l'}return 0}),
grimoire:'..............|..vvvvvvvvvV..|.vlvvvvvvvlVw.|.vvvvvvvvvvVw.|.vvvlllllvvVw.|.vvlllllllvVw.|.vvlccldclvVw.|.vvlcclcclvVw.|.vvvllkllvvVw.|.vvvlklklvvVw.|.vvvvvvvvvvVw.|.vlvvvvvvvlVw.|.VVVVVVVVVVVw.|..wwwwwwwwwww.'
});
