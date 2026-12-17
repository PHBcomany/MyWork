using System;
using System.Collections.Generic;
using UnityEngine;

namespace Dungeons
{
    public enum SkillKind { Arc, Dash, Nova, Bolt, Heal }

    public class SkillDef
    {
        public string Name, Desc;
        public float Cd, Mult, Mana;
        public SkillKind Kind;
        public SkillDef(string n, string d, float cd, SkillKind k, float mult, float mana)
        { Name = n; Desc = d; Cd = cd; Kind = k; Mult = mult; Mana = mana; }
    }

    public class ClassDef
    {
        public string Id, Name, Role, Desc, WeaponName;
        public bool Melee;
        public int Body, Trim, Cape, Pants, Boots, Hair;
        public bool Robe;
        public string Weapon; // blade, hammer, staff, wand, bow
        public float Hp, Mp, Atk, Def, Spd;
        public SkillDef[] Skills;
    }

    public class BiomeDef
    {
        public string Name, Tip;
        public int[] Wall, Floor;
        public int Fog, Hemi, Torch;
        public string[] Mobs;
        public string Deco;
    }

    public enum MobShape { Biped, Beast, Blob, Flyer, Bug }

    public class MobDef
    {
        public string Id, Name;
        public float Hp, Dmg, Spd, Range, Cd, H, Armor;
        public int Col;
        public bool Ranged, Fly;
        public MobShape Shape;
    }

    public class BossDef
    {
        public string Key, Name;
        public int Stone, Stone2, Vein, Core;
        public string Add;
    }

    public static class Data
    {
        public static readonly ClassDef[] Classes =
        {
            new ClassDef
            {
                Id = "warrior", Name = "Воин", Role = "Танк, ближний бой", Melee = true, Weapon = "blade", WeaponName = "Клинок",
                Desc = "Стоит в первом ряду, держит удар и рубит группы врагов. Лучше всех прощает ошибки.",
                Body = 0xa23a2a, Trim = 0x9aa0aa, Cape = 0x5a1e1a, Pants = 0x3a2e28, Boots = 0x2a2220, Hair = 0x4a2e1e,
                Hp = 140, Mp = 50, Atk = 14, Def = 0.8f, Spd = 5.2f,
                Skills = new[]
                {
                    new SkillDef("Рассекающий удар", "Широкая дуга перед собой", 3, SkillKind.Arc, 1.6f, 8),
                    new SkillDef("Рывок", "Бросок вперёд с уроном", 6, SkillKind.Dash, 1.2f, 10),
                    new SkillDef("Вихрь клинков", "Урон всем вокруг", 7, SkillKind.Nova, 1.6f, 16),
                }
            },
            new ClassDef
            {
                Id = "paladin", Name = "Паладин", Role = "Танк и поддержка", Melee = true, Weapon = "hammer", WeaponName = "Молот",
                Desc = "Латник света. Бьёт тяжело, лечит себя и защищает группу.",
                Body = 0xb7bfcc, Trim = 0xdba640, Cape = 0x2c4a8c, Pants = 0x4a4e5a, Boots = 0x3a3a44, Hair = 0xc89a50,
                Hp = 150, Mp = 70, Atk = 12, Def = 0.8f, Spd = 5.0f,
                Skills = new[]
                {
                    new SkillDef("Карающий молот", "Удар по дуге", 3, SkillKind.Arc, 1.7f, 8),
                    new SkillDef("Щит рассвета", "Лечит 30% здоровья", 8, SkillKind.Heal, 0.3f, 20),
                    new SkillDef("Земля света", "Свет бьёт всех вокруг", 8, SkillKind.Nova, 1.5f, 18),
                }
            },
            new ClassDef
            {
                Id = "mage", Name = "Маг", Role = "Урон по площади", Melee = false, Weapon = "staff", WeaponName = "Посох",
                Desc = "Хрупкий, но разрушительный. Держит дистанцию и сжигает толпы огнём и льдом.",
                Body = 0x3550b8, Trim = 0x9a72e0, Cape = 0x23306a, Pants = 0x2a2850, Boots = 0x22203a, Hair = 0xd8d8e0, Robe = true,
                Hp = 90, Mp = 120, Atk = 16, Def = 1f, Spd = 5.0f,
                Skills = new[]
                {
                    new SkillDef("Ледяная стрела", "Ледяное копьё летит в цель", 1.5f, SkillKind.Bolt, 1.8f, 8),
                    new SkillDef("Ледяная нова", "Взрыв холода вокруг", 6, SkillKind.Nova, 1.4f, 18),
                    new SkillDef("Скачок", "Телепорт вперёд", 7, SkillKind.Dash, 0.6f, 12),
                }
            },
            new ClassDef
            {
                Id = "priest", Name = "Жрец", Role = "Лекарь", Melee = false, Weapon = "wand", WeaponName = "Жезл",
                Desc = "Сердце группы. Держит союзников на ногах, а в соло выживает за счёт исцеления.",
                Body = 0xe6def0, Trim = 0xe6c35c, Cape = 0xb8a8d0, Pants = 0xcfc6dc, Boots = 0x8a7a5a, Hair = 0xe8c870, Robe = true,
                Hp = 110, Mp = 110, Atk = 12, Def = 0.9f, Spd = 5.0f,
                Skills = new[]
                {
                    new SkillDef("Копьё света", "Копьё света летит в цель", 1.5f, SkillKind.Bolt, 1.6f, 8),
                    new SkillDef("Исцеление", "Лечит 30% здоровья", 3, SkillKind.Heal, 0.3f, 16),
                    new SkillDef("Круг света", "Свет бьёт всех вокруг", 8, SkillKind.Nova, 1.4f, 18),
                }
            },
            new ClassDef
            {
                Id = "hunter", Name = "Охотник", Role = "Урон издалека", Melee = false, Weapon = "bow", WeaponName = "Лук",
                Desc = "Стреляет издалека, уходит от ударов прыжком и засыпает врагов стрелами.",
                Body = 0x4c6a36, Trim = 0x8a6436, Cape = 0x3a5028, Pants = 0x5a4030, Boots = 0x3a2a1e, Hair = 0x6a4024,
                Hp = 105, Mp = 80, Atk = 14, Def = 0.95f, Spd = 5.8f,
                Skills = new[]
                {
                    new SkillDef("Прицельный выстрел", "Сильная стрела", 1.5f, SkillKind.Bolt, 1.8f, 6),
                    new SkillDef("Залп", "Стрелы во все стороны", 6, SkillKind.Nova, 1.3f, 16),
                    new SkillDef("Отскок", "Прыжок вперёд", 5, SkillKind.Dash, 0.6f, 8),
                }
            },
        };

        public static ClassDef Cls(string id)
        {
            foreach (var c in Classes) if (c.Id == id) return c;
            return Classes[0];
        }

        public static readonly BiomeDef[] Biomes =
        {
            new BiomeDef { Name = "Сумрачные пещеры", Wall = new[] { 0x4a4258, 0x3e3850, 0x564e66 }, Floor = new[] { 0x2a2534, 0x302a3a, 0x262230 }, Fog = 0x07060b, Hemi = 0x6a5a8a, Torch = 0xff8a3a, Deco = "cave", Mobs = new[] { "slime", "bat", "goblin", "goblin", "wolf" }, Tip = "гоблины ходят стаями" },
            new BiomeDef { Name = "Грибной грот", Wall = new[] { 0x2c4a4a, 0x325656, 0x284040 }, Floor = new[] { 0x1e3030, 0x223838, 0x1a2c2c }, Fog = 0x041012, Hemi = 0x4a9a9a, Torch = 0x5affd0, Deco = "shroom", Mobs = new[] { "shroom", "shroom", "shaman", "bomb", "toad", "toad" }, Tip = "грибники травят спорами вокруг себя" },
            new BiomeDef { Name = "Ледяные копи", Wall = new[] { 0x8ab0d0, 0x7aa0c4, 0xa0c4e0 }, Floor = new[] { 0x6a8aaa, 0x7a9aba, 0x5f80a0 }, Fog = 0x0c1824, Hemi = 0xa8c8ff, Torch = 0x9ad8ff, Deco = "ice", Mobs = new[] { "yeti", "wraith", "wraith", "beetle", "beetle" }, Tip = "лёд скользкий" },
            new BiomeDef { Name = "Огненные недра", Wall = new[] { 0x3a2420, 0x2e1c1a, 0x4a2a22 }, Floor = new[] { 0x241614, 0x2c1a16, 0x201210 }, Fog = 0x160604, Hemi = 0xff7a4a, Torch = 0xff5a2a, Deco = "fire", Mobs = new[] { "imp", "imp", "hound", "hound", "spider" }, Tip = "огненные бесы бьют издалека" },
            new BiomeDef { Name = "Затопленный склеп", Wall = new[] { 0x4a4a44, 0x3e3e3a, 0x56564e }, Floor = new[] { 0x262a26, 0x2c302c, 0x222622 }, Fog = 0x060a08, Hemi = 0x7a9a7a, Torch = 0x7aff9a, Deco = "cave", Mobs = new[] { "skel", "skel", "mummy", "ghoul", "ghoul" }, Tip = "нежить не знает усталости" },
            new BiomeDef { Name = "Бездна теней", Wall = new[] { 0x2a2238, 0x221c30, 0x342a46 }, Floor = new[] { 0x16121e, 0x1a1624, 0x120e18 }, Fog = 0x05030a, Hemi = 0x8a5aff, Torch = 0xb05aff, Deco = "cave", Mobs = new[] { "shade", "shade", "eye", "eye" }, Tip = "тени исчезают и бьют в спину" },
            new BiomeDef { Name = "Чаща корней", Wall = new[] { 0x4a3a26, 0x3e3220, 0x56442c }, Floor = new[] { 0x2a3a1e, 0x304222, 0x26341a }, Fog = 0x060a04, Hemi = 0x8ac06a, Torch = 0xffc060, Deco = "forest", Mobs = new[] { "treant", "wasp", "wasp", "thorn", "thorn" }, Tip = "колючники стреляют шипами издалека" },
            new BiomeDef { Name = "Кристальные глубины", Wall = new[] { 0x3a4a6a, 0x324060, 0x46587a }, Floor = new[] { 0x1e2638, 0x222c40, 0x1a2232 }, Fog = 0x04060c, Hemi = 0x7ad0ff, Torch = 0x7af0ff, Deco = "crystal", Mobs = new[] { "crysg", "crawler", "crawler", "prism", "prism" }, Tip = "призмы бьют лучами издалека" },
        };

        public static BiomeDef Biome(int floor) => Biomes[((floor - 1) / 10) % Biomes.Length];

        public static readonly BossDef[] Bosses =
        {
            new BossDef { Key = "stone", Name = "Каменный Хранитель", Stone = 0x4a4652, Stone2 = 0x5a5662, Vein = 0x9ad06a, Core = 0x7aff6a, Add = "goblin" },
            new BossDef { Key = "spore", Name = "Грибной Великан", Stone = 0x5a4a3a, Stone2 = 0x6a5a48, Vein = 0x8aff6a, Core = 0x6aff9a, Add = "shroom" },
            new BossDef { Key = "ice", Name = "Ледяной Колосс", Stone = 0x8ab0d0, Stone2 = 0xa8c8e0, Vein = 0xbfe8ff, Core = 0x9ad8ff, Add = "wraith" },
            new BossDef { Key = "fire", Name = "Владыка Пепла", Stone = 0x3a2420, Stone2 = 0x4a2a22, Vein = 0xff7a2a, Core = 0xffb04a, Add = "imp" },
            new BossDef { Key = "bone", Name = "Костяной Король", Stone = 0xd8d0b8, Stone2 = 0xbab29a, Vein = 0x7aff9a, Core = 0x9affb0, Add = "skel" },
            new BossDef { Key = "shadow", Name = "Теневой Страж", Stone = 0x2a2238, Stone2 = 0x3a2e4e, Vein = 0xb05aff, Core = 0xd0a0ff, Add = "shade" },
            new BossDef { Key = "root", Name = "Древний Корнелом", Stone = 0x4a3a26, Stone2 = 0x5a4630, Vein = 0x8aff5a, Core = 0xb0ff6a, Add = "wasp" },
            new BossDef { Key = "crystal", Name = "Сердце Глубин", Stone = 0x3a4a6a, Stone2 = 0x4a5e84, Vein = 0x7af0ff, Core = 0xbff8ff, Add = "crawler" },
        };

        public static BossDef Boss(int floor) => Bosses[(Mathf.Max(1, floor / 10) - 1) % Bosses.Length];

        static MobDef M(string id, string n, float hp, float dmg, float sp, float rng, float cd, float h, int col, MobShape shape, bool ranged = false, bool fly = false, float armor = 0)
            => new MobDef { Id = id, Name = n, Hp = hp, Dmg = dmg, Spd = sp, Range = rng, Cd = cd, H = h, Col = col, Shape = shape, Ranged = ranged, Fly = fly, Armor = armor };

        public static readonly Dictionary<string, MobDef> Mobs = new Dictionary<string, MobDef>();

        static Data()
        {
            var list = new[]
            {
                M("slime", "Слизень", 30, 6, 2, 1.6f, 1.2f, 1.3f, 0x5ad06a, MobShape.Blob),
                M("bat", "Летучая мышь", 18, 5, 3.8f, 1.5f, 1, 2, 0x54466a, MobShape.Flyer, fly: true),
                M("goblin", "Гоблин-разбойник", 32, 7, 3.4f, 1.5f, 0.9f, 1.5f, 0x6a9a3a, MobShape.Biped),
                M("wolf", "Пещерный волк", 34, 8, 4.2f, 1.6f, 1, 1.2f, 0x5a5660, MobShape.Beast),
                M("shroom", "Грибник", 60, 9, 1.4f, 2.2f, 2, 1.9f, 0x8b006a, MobShape.Blob),
                M("shaman", "Кобольд-шаман", 40, 7, 2.2f, 7.5f, 2.2f, 1.7f, 0x7a5aa0, MobShape.Biped, ranged: true),
                M("bomb", "Взрывной слизень", 22, 20, 2.7f, 1.8f, 9, 1.2f, 0xff5a2a, MobShape.Blob),
                M("toad", "Болотная жаба", 55, 8, 2.2f, 7, 2, 1.1f, 0x5a7a3a, MobShape.Beast, ranged: true),
                M("yeti", "Снежный тролль", 150, 15, 2, 2.1f, 1.7f, 3, 0xe8eef4, MobShape.Biped, armor: 0.2f),
                M("wraith", "Призрак", 45, 9, 2.6f, 1.7f, 1.3f, 2.1f, 0x9ab0ff, MobShape.Flyer, fly: true),
                M("beetle", "Каменный жук", 110, 12, 1.5f, 1.8f, 1.6f, 1.3f, 0x6a6a7a, MobShape.Bug, armor: 0.35f),
                M("imp", "Огненный бес", 34, 8, 2.4f, 8, 1.8f, 1.8f, 0xff6a2a, MobShape.Biped, ranged: true),
                M("hound", "Лавовая гончая", 42, 9, 4.5f, 1.6f, 1, 1.2f, 0x6a3a24, MobShape.Beast),
                M("spider", "Пещерный паук", 26, 7, 3.3f, 1.7f, 1, 1.1f, 0x3a3040, MobShape.Bug),
                M("skel", "Скелет", 50, 9, 2.6f, 1.6f, 1.2f, 2.3f, 0xe6dccc, MobShape.Biped),
                M("mummy", "Мумия", 80, 11, 1.8f, 1.8f, 1.5f, 2.3f, 0xd8cca8, MobShape.Biped, armor: 0.15f),
                M("ghoul", "Упырь", 46, 9, 3.7f, 1.6f, 0.9f, 1.8f, 0x7a8a7a, MobShape.Biped),
                M("shade", "Тень-убийца", 52, 13, 3.4f, 1.7f, 1.1f, 2.3f, 0x6a4a9a, MobShape.Biped),
                M("eye", "Парящее око", 40, 8, 2, 8, 2, 2, 0x6a3a7a, MobShape.Flyer, ranged: true, fly: true),
                M("treant", "Древень", 125, 13, 1.8f, 2.1f, 1.7f, 2.8f, 0x6a5034, MobShape.Biped, armor: 0.25f),
                M("wasp", "Лесная оса", 22, 7, 4, 1.5f, 0.9f, 2, 0xd8b030, MobShape.Flyer, fly: true),
                M("thorn", "Колючник", 50, 9, 1.6f, 7.5f, 2, 1.6f, 0x4a8a3a, MobShape.Blob, ranged: true),
                M("crysg", "Кристальный страж", 135, 14, 1.9f, 2, 1.6f, 2.6f, 0x6ab0d8, MobShape.Biped, armor: 0.3f),
                M("crawler", "Кристальный краулер", 40, 9, 3.8f, 1.6f, 1, 1.1f, 0x4ac0e0, MobShape.Bug),
                M("prism", "Призма", 44, 9, 2, 8, 2, 2, 0x7af0ff, MobShape.Flyer, ranged: true, fly: true),
            };
            foreach (var m in list) Mobs[m.Id] = m;
        }

        public static int XpToNext(int lv) => 40 + lv * lv * 12;
    }

    [Serializable]
    public class Hero
    {
        public string name = "Герой";
        public string cls = "warrior";
        public int lv = 1, xp, gold = 30, potions = 3, weaponLv, armorLv;
        public int floorMax = 1;
        public int kills, bossKills, deaths;
        public float hp = -1, mp = -1;

        public ClassDef Def => Data.Cls(cls);
        public float MaxHp => Def.Hp * (1 + 0.12f * (lv - 1)) + armorLv * 12;
        public float MaxMp => Def.Mp * (1 + 0.06f * (lv - 1));
        public float Atk => Def.Atk * (1 + 0.1f * (lv - 1)) + weaponLv * 3;
        public float DefMul => Def.Def * Mathf.Pow(0.96f, armorLv);
    }

    [Serializable]
    public class SaveData
    {
        public List<Hero> heroes = new List<Hero>();
        public int cur = -1;
        public bool shadows = true;
        public float volume = 0.7f;
    }
}
