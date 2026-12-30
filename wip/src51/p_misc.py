# Мелкие исправления версии 51: значки кнопок боя на телефоне, полоска чтения свитка на узком экране
import sys
s = open(sys.argv[1], encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit('мелочи: ожидалось %d, найдено %d: %s' % (n, c, a[:140]))
    s = s.replace(a, b)


# класс .sk у кнопок боя достался и списку способностей при создании героя: значок стоял в узкой колонке и был сдвинут
rep(".mb.sk{border-color:#ffffff55}", ".mb.sk{border-color:#ffffff55;display:block;overflow:hidden}.mb.sk .ic.sk2 svg.ski{width:124%;height:124%;margin:-12%}")
rep("body.touch #rcast{bottom:14px;width:36%;padding:6px 12px}body.touch #rcast h3{font-size:14px}",
    "body.touch #rcast{bottom:10px;width:30%;min-width:196px;padding:5px 10px 6px}body.touch #rcast h3{font-size:13px;line-height:17px}body.touch #rcast span{display:block;font-size:11.5px;line-height:14px}body.touch #rcb{height:8px;margin:4px 0 3px}")
# у каждого значка способности свои названия заливок: на телефоне первая копия лежала в скрытой панели, и фон значков пропадал
rep("id='k'+cid+i,ty=s[3]", "id='k'+cid+i+'_'+(skIcon.n=(skIcon.n|0)+1),ty=s[3]")
# таблички построек говорят о новых рецептах
rep("'Варит зелья лечения из добычи подземелий. Стоит в доме у камина.'", "'Варит зелья лечения и эликсиры из добычи подземелий. Стоит в доме у камина.'")
rep("'Свитки возврата и руны силы.','Пюпитр писца','insc'", "'Свитки возврата, карты этажей и шесть рун для боя.','Пюпитр писца','insc'")
rep("'Кольца и чары на оружие, нагрудник и сапоги.','Стол чар','ench'", "'Кольца и чары на любую вещь героя.','Стол чар','ench'")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('мелочи: готово', len(s))
