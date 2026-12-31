// значки 56-й версии, 14x14: свойства вещей, разделы сумки, счётчики похода
Object.assign(PXI,{
 st_dmg:'............ww|...........wsS|..........wsS.|.........wsS..|........wsS...|.......wsS....|......wsS.....|.....wsS......|....wsS.......|....yS........|..nnyy........|.nNn..........|nNn...........|nn............',
 st_arm:'..............|.SSSSSSSSSSSS.|.SssssssssssS.|.ScccccccccCS.|.SccccccccCCS.|.SccccccccCCS.|.SccccccccCCS.|..ScccccccCS..|..ScccccCCCS..|...SccccCCS...|....ScCCCS....|.....SCCS.....|......SS......|..............',
 st_hp:'..............|..rrr....rrr..|.rrrrr..rrrrR.|rrwwrrrrrrrrRR|rwwrrrrrrrrrRR|rrrrrrrrrrrrRR|rrrrrrrrrrrRRR|.rrrrrrrrrrRR.|..rrrrrrrrRR..|...rrrrrrRR...|....rrrrRR....|.....rrRR.....|......RR......|..............',
 st_crit:'..............|...o....o....o|..oy...oy...oy|..oy...oy...oy|.oyy..oyy..oyy|.oy...oy...oy.|.oy...oy...oy.|oyy..oyy..oyy.|oy...oy...oy..|oy...oy...oy..|o....o....o...|..............|..............|..............',
 st_spd:'..............|.gg....gg.....|.ggg...ggg....|..ggg...ggg...|...ggg...ggg..|....ggg...ggg.|.....ggg...ggg|.....GGG...GGG|....GGG...GGG.|...GGG...GGG..|..GGG...GGG...|.GGG...GGG....|.GG....GG.....|..............',
 cat_all:'.....nnnn.....|....n....n....|...nnnnnnnn...|..ntttttttTn..|..nttttttTTn..|.nnttttttTTnn.|.ntttyyyytTTn.|.nttty..ytTTn.|.ntttyyyytTTn.|.ntttttttTTTn.|.nttttttTTTTn.|.nTTTTTTTTTTn.|..nnnnnnnnnn..|..............',
 hud_foe:'...lllllll....|..lllllllll...|.lllllllllll..|.lllllllllll..|.lkkkllkkkll..|.lkrkllkrkll..|.lkkkllkkkll..|.lllllkllllT..|..lllkkkllT...|...lllllllT...|...lkllklkT...|...lkllklkT...|....TTTTTT....|..............',
 hud_time:'.nnnnnnnnnnnn.|..NNNNNNNNNN..|...ccccccccc..|...cyyyyyyyc..|....cyyyyyc...|.....cyyyc....|......cyc.....|......cyc.....|.....c.y.c....|....c..y..c...|...c..yyy..c..|...cyyyyyyyc..|..NNNNNNNNNN..|.nnnnnnnnnnnn.',
 mi_home:'......rr......|.....rrrr.....|....rrrrrr....|...rrrrrrrr...|..rrrrrrrrrR..|.rrrrrrrrrrRR.|RRRRRRRRRRRRRR|..lllllllllT..|..lnnllccclT..|..lnnllccclT..|..lnnllccclT..|..lnnllllllT..|..lnnllllllT..|..............',
 mi_tal:'......vv......|.....vwwv.....|....vwwvvV....|....vwvvvV....|...vwwvvvVV...|...vwvvvvVV...|..vwwvvvvVVV..|..vwvvvvVVVV..|...vvvvvVVV...|...VvvvvVVV...|....VvvVVV....|.....VVVV.....|......VV......|..............',
 mi_prof:'..............|..sssssss.....|.swssssssSS...|.sssssssSSSS..|.sssssssSSSS..|..SSSSSSSSS...|......nN......|......nN......|......nN......|......nN......|......nN......|......nN......|......NN......|..............',
 mi_jour:'..............|..yyyyyyyyyY..|y.ywyyyyyyY.Y.|y.ywyyyyyyY.Y.|y.yyyyyyyyY.Y.|.yyyyyyyyyYYY.|...yyyyyyYY...|....yyyyYY....|.....yyYY.....|......yY......|......yY......|....nnnnnn....|...nnnnnnNN...|..............',
 mi_fr:'..............|...nnnn.......|..nnnnnn.yyyy.|..nttttnyyyyyy|..tkttktytttty|..tttttttktkty|...tttt.tttttt|..CCCCCC.tttt.|.CCCCCCCCgggg.|.CCCCCCCCggggg|.CCCCCCCCggggg|.CCCCCCCCggggg|.CCCCCCCC.....|..............',
 mi_set:'.....ssss.....|..ss.ssss.ss..|.ssssssssssSS.|.sssssssssSSS.|..sssSSSSsSS..|ssssS....SsSSS|ssssS....SsSSS|ssssS....SsSSS|ssssS....SsSSS|..sssSSSSsSS..|.sssssssssSSS.|.ssssssssSSSS.|..ss.SSSS.SS..|.....SSSS.....',
 mi_men:'....nnnnnn....|...nnnnnnnn...|..nnnnnnnnnn..|..nnttttttnn..|..nttttttttn..|..ntkkttkktn..|..ntkkttkktn..|..nttttttttn..|...ttttttTT...|....ttttTT....|..rrrrrrrrrr..|.rrrrryyrrrRR.|.rrrrryyrrrRR.|.rrrrrrrrrRRR.',
 mi_snd:'..............|.......ss.....|......sss..c..|.....ssss...c.|.sssssssS.c.c.|.sssssssS..c.c|.sssssssS..c.c|.sssssssS..c.c|.sssssssS..c.c|.SSSSSSSS.c.c.|.....SSSS...c.|......SSS..c..|.......SS.....|..............',
 mi_mut:'..............|.......SS.....|......SSS.....|.....SSSS...r.|.SSSSSSSi..rr.|.SSSSSSSi.rr..|.SSSSSSSirr...|.SSSSSSSrr....|.SSSSSSrri....|.iiiiirrii....|.....rrii.....|....rrSii.....|...rr...ii....|..............',
 mi_help:'..............|....yyyyyy....|...yyyyyyyY...|..yyyY..yyyY..|..yyY....yyY..|.........yyY..|........yyyY..|......yyyyY...|.....yyyYY....|.....yyY......|.....YYY......|..............|.....yyY......|.....YYY......'
});
// оружие и щит без гарды и без крестов: клинок сразу входит в рукоять, парное оружие лежит рядом
{const HD=(t,d,a)=>t>=a&&(d===0||d===1)?d?'N':'n':0,DK=(t,d)=>t>=-1&&t<=9&&Math.abs(d)<=(t>7?0:1)?EDGE(t,d):t>=-3&&t<-1&&Math.abs(d)<=1?d<0?'y':d?'Y':'c':t<-8&&t>=-10&&Math.abs(d)<=1?'Y':t<-2?HD(t,d,-8):0,ND=(t,d)=>t>=-3&&d===0?t>8?'w':t>2?'A':'a':t<-3&&t>=-5&&Math.abs(d)<=1?d<0?'y':'c':t<-5&&d===0&&t>=-10?'n':0;
Object.assign(PXI,{
 sword:DIA((t,d)=>t>=-4&&Math.abs(d)<=(t>11?0:t>9?1:2)?EDGE(t,d):t>=-6&&t<-4&&Math.abs(d)<=2?d<0?'y':d?'Y':'c':t<-11&&Math.abs(d)<=1?'y':t<-5?HD(t,d,-11):0),
 sabre:DIA((t,d)=>{const e=d+Math.round((t-3)*(t-3)/38)-1;return t>=-5&&t<13&&Math.abs(e)<=(t>9?0:t>-3?2:1)?EDGE(t,e):t>=-7&&t<-4&&Math.abs(d)<=1?d<0?'y':'Y':t<-11&&Math.abs(d)<=1?'c':t<-6?HD(t,d,-11):0}),
 dirk:DIA((t,d)=>t>=-2&&t<=10&&Math.abs(d)<=(t>8?0:t>6?1:2)?EDGE(t,d):t>=-4&&t<-2&&Math.abs(d)<=2?d<0?'y':d?'Y':'c':t<-9&&t>=-11&&Math.abs(d)<=1?'Y':t<-3?HD(t,d,-9):0),
 dagger:DIA((t,d)=>DK(t,d+4)||DK(t,d-4)),
 needles:DIA((t,d)=>ND(t,d+4)||ND(t,d-4)),
 shieldw:'.yyyyyyyyyyyy.|.yAAaaaaaabby.|.yAaaaaaaaaby.|.yAcaaaaaacby.|.yAccaaaaccby.|.yAaccaaccaby.|.yAaaccccaaby.|.yAaaaccaaaby.|.yAcaaaaaacby.|..yccaaaaccy..|..yAccaaccby..|...yAccccby...|....yyccyy....|......yy......',
 ess:'.......vv.....|..c...vvwv....|......vwvv....|.....vvwvvv...|.....vwwvvV...|....vvwvvvV.c.|....vwwvvvV...|....vwvvvvV...|....vvvvvVV...|.....vvvVV....|.....vvvVV....|..c...vVV.....|......vV......|..............'
})}
