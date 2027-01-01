# p_more.py <игра> <итог> : мелкие правки версии 57 по итогам проверок
import sys
sys.path.insert(0, '/tmp/qa/town/src57b')
from lib import Doc
d = Doc(sys.argv[1], 'p_more')
# карточка «открывает комнату» ждёт, пока на телефоне открыто меню кнопок: иначе она закрывала верхний ряд меню, а «Позже» закрывало и само меню
d.rep("&&!MP.card&&!document.body.classList.contains('dmode')&&!document.querySelector('#modal.on,",
      "&&!MP.card&&!/\\b(dmode|mopen)\\b/.test(document.body.className)&&!document.querySelector('#modal.on,")
d.save(sys.argv[2])
print('карточка комнаты: готово')
